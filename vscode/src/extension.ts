/**
 * SnapApp Markup for VS Code (Extension Host)
 *
 * Provides:
 * 1. Custom Editor (snapapp.markupEditor) for .png, .jpg, .jpeg, .webp files in any workspace.
 * 2. Command Palette / Markdown context action "SnapApp: Paste & Annotate Screenshot (Markdown)"
 *    that pastes clipboard images, applies arrows/numbered steps/Safe Redact locally, saves PNG
 *    into the repo, and inserts ![alt](./relative-path.png) at the active Markdown cursor.
 * 3. 100% offline local webview (zero CDN, strict CSP) with optional SnapApp Pro license sync.
 */
import * as vscode from "vscode";
import crypto from "node:crypto";
import path from "node:path";
import {
  DEFAULT_FREE_LIMIT,
  canExportFree,
  fetchAccountState,
  fingerprintBytes,
  formatPricesLine,
  normalizeState,
  recordMonthlyExport,
  type AccountState,
  type StoredState,
} from "./account";

const STATE_KEY = "snapapp.markup.state.v1";
const VIEW_TYPE = "snapapp.markupEditor";
const ALLOWED_EXTERNAL_HOSTS = new Set(["snapapp.im", "www.snapapp.im"]);

function mimeForFile(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  return "image/png";
}

function sanitizePrefix(raw: string): string {
  const clean = raw.trim().replace(/[^a-zA-Z0-9_-]/g, "-");
  return clean || "screenshot";
}

function decodeDataUrl(dataUrl: string): Uint8Array {
  const idx = dataUrl.indexOf(",");
  if (idx === -1) throw new Error("Invalid image payload.");
  return Uint8Array.from(Buffer.from(dataUrl.slice(idx + 1), "base64"));
}

function safeExternalUrl(raw: unknown): vscode.Uri | null {
  if (typeof raw !== "string") return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" || !ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname)) {
      return null;
    }
    return vscode.Uri.parse(parsed.toString());
  } catch {
    return null;
  }
}

function buildWebviewHtml(webview: vscode.Webview, extensionUri: vscode.Uri): string {
  const nonce = crypto.randomBytes(16).toString("hex");
  const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, "media", "webview.js"));
  const styleUri = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, "media", "webview.css"));
  const csp = [
    `default-src 'none'`,
    `img-src ${webview.cspSource} data: blob:`,
    `style-src ${webview.cspSource} 'unsafe-inline'`,
    `script-src 'nonce-${nonce}'`,
    `font-src ${webview.cspSource} data:`,
  ].join("; ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="Content-Security-Policy" content="${csp}" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SnapApp Markup</title>
  <link rel="stylesheet" href="${styleUri}" />
</head>
<body>
  <div id="app"></div>
  <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
}

class StateStore {
  private cached: StoredState;

  constructor(private readonly context: vscode.ExtensionContext) {
    this.cached = normalizeState(context.globalState.get(STATE_KEY));
    void this.persist();
  }

  get(): StoredState {
    return this.cached;
  }

  async persist(): Promise<void> {
    await this.context.globalState.update(STATE_KEY, this.cached);
  }

  async refreshAccount(saved = false): Promise<AccountState> {
    const account = await fetchAccountState(this.cached, saved);
    await this.persist();
    return account;
  }

  async checkAndRecordExport(
    sourceFingerprint: string,
    limit: number,
  ): Promise<{ allowed: boolean; account: AccountState }> {
    const allowed = canExportFree(this.cached, sourceFingerprint, limit);
    if (!allowed) {
      const account = await this.refreshAccount(false);
      if (!account.pro && !canExportFree(this.cached, sourceFingerprint, account.limit)) {
        return { allowed: false, account };
      }
    }
    recordMonthlyExport(this.cached, sourceFingerprint);
    await this.persist();
    const account = await this.refreshAccount(true);
    return { allowed: true, account };
  }
}

class ImageDocument implements vscode.CustomDocument {
  constructor(public readonly uri: vscode.Uri) {}
  dispose(): void {
    // Nothing to clean up
  }
}

class SnapAppCustomEditorProvider implements vscode.CustomReadonlyEditorProvider<ImageDocument> {
  constructor(
    private readonly context: vscode.ExtensionContext,
    private readonly store: StateStore,
  ) {}

  async openCustomDocument(uri: vscode.Uri): Promise<ImageDocument> {
    return new ImageDocument(uri);
  }

  async resolveCustomEditor(
    document: ImageDocument,
    webviewPanel: vscode.WebviewPanel,
  ): Promise<void> {
    webviewPanel.webview.options = {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(this.context.extensionUri, "media")],
    };
    webviewPanel.webview.html = buildWebviewHtml(webviewPanel.webview, this.context.extensionUri);

    let lastAccount: AccountState = {
      pro: this.store.get().proCached,
      used: 0,
      limit: DEFAULT_FREE_LIMIT,
      prices: { currency: "USD", month: 1.99, year: 9.99, once: 19.99 },
      buy: "https://snapapp.im/vscode#buy",
      code: "",
      offline: true,
    };

    const loadCurrentImage = async () => {
      const bytes = await vscode.workspace.fs.readFile(document.uri);
      const mime = mimeForFile(document.uri.fsPath);
      const dataUrl = `data:${mime};base64,${Buffer.from(bytes).toString("base64")}`;
      const fingerprint = fingerprintBytes(bytes);
      return { dataUrl, mime, fingerprint, fileName: path.basename(document.uri.fsPath) };
    };

    const config = () => vscode.workspace.getConfiguration("snapapp");

    webviewPanel.webview.onDidReceiveMessage(async (msg: Record<string, unknown>) => {
      try {
        if (msg.type === "ready") {
          const [img, account] = await Promise.all([
            loadCurrentImage(),
            this.store.refreshAccount(false),
          ]);
          lastAccount = account;
          await webviewPanel.webview.postMessage({
            type: "init",
            mode: "file",
            fileName: img.fileName,
            mime: img.mime,
            dataUrl: img.dataUrl,
            fingerprint: img.fingerprint,
            account,
            defaultRedactStyle: config().get<string>("defaultRedactStyle", "solid"),
          });
          return;
        }

        if (msg.type === "checkPro") {
          const account = await this.store.refreshAccount(false);
          lastAccount = account;
          await webviewPanel.webview.postMessage({ type: "account", account });
          if (account.pro) {
            void vscode.window.showInformationMessage("SnapApp Pro is active in VS Code.");
          }
          return;
        }

        if (msg.type === "openExternal") {
          const target = safeExternalUrl(msg.url);
          if (target) await vscode.env.openExternal(target);
          return;
        }

        if (msg.type === "saveOverwrite" || msg.type === "saveCopy") {
          const dataUrl = typeof msg.dataUrl === "string" ? msg.dataUrl : "";
          const fp = typeof msg.fingerprint === "string" ? msg.fingerprint : "image";
          if (!dataUrl) return;
          const gate = await this.store.checkAndRecordExport(fp, lastAccount.limit);
          lastAccount = gate.account;
          if (!gate.allowed) {
            await webviewPanel.webview.postMessage({
              type: "quotaReached",
              account: gate.account,
            });
            return;
          }

          const outBytes = decodeDataUrl(dataUrl);
          let targetUri = document.uri;
          if (msg.type === "saveCopy") {
            const parsed = path.parse(document.uri.fsPath);
            const defaultUri = vscode.Uri.file(
              path.join(parsed.dir, `${parsed.name}-annotated.png`),
            );
            const picked = await vscode.window.showSaveDialog({
              defaultUri,
              filters: { "PNG Image": ["png"] },
              saveLabel: "Save Annotated PNG",
            });
            if (!picked) {
              await webviewPanel.webview.postMessage({ type: "saved", cancelled: true, account: gate.account });
              return;
            }
            targetUri = picked;
          }

          await vscode.workspace.fs.writeFile(targetUri, outBytes);
          const rel = vscode.workspace.asRelativePath(targetUri, false);
          await webviewPanel.webview.postMessage({
            type: "saved",
            fileName: path.basename(targetUri.fsPath),
            relativePath: rel,
            account: gate.account,
          });
          void vscode.window.showInformationMessage(
            msg.type === "saveOverwrite"
              ? `Saved marked-up image in place: ${rel}`
              : `Saved annotated copy: ${rel}`,
          );
          return;
        }

        if (msg.type === "copiedClipboard") {
          const fp = typeof msg.fingerprint === "string" ? msg.fingerprint : "clipboard";
          const gate = await this.store.checkAndRecordExport(fp, lastAccount.limit);
          lastAccount = gate.account;
          await webviewPanel.webview.postMessage({ type: "account", account: gate.account });
          return;
        }

        if (msg.type === "copyMarkdownLink") {
          const rel = vscode.workspace.asRelativePath(document.uri, false);
          const alt = path.parse(document.uri.fsPath).name.replace(/[-_]+/g, " ");
          const md = `![${alt}](./${rel})`;
          await vscode.env.clipboard.writeText(md);
          void vscode.window.showInformationMessage(`Copied Markdown link: ${md}`);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        await webviewPanel.webview.postMessage({ type: "error", message });
        void vscode.window.showErrorMessage(`SnapApp Markup: ${message}`);
      }
    });
  }
}

function openPastePanel(
  context: vscode.ExtensionContext,
  store: StateStore,
  sourceMarkdownEditor: vscode.TextEditor | undefined,
): void {
  const panel = vscode.window.createWebviewPanel(
    "snapapp.pastePanel",
    "SnapApp Markup — Paste & Annotate",
    vscode.ViewColumn.Active,
    {
      enableScripts: true,
      retainContextWhenHidden: true,
      localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, "media")],
    },
  );
  panel.webview.html = buildWebviewHtml(panel.webview, context.extensionUri);

  let lastAccount: AccountState = {
    pro: store.get().proCached,
    used: 0,
    limit: DEFAULT_FREE_LIMIT,
    prices: { currency: "USD", month: 1.99, year: 9.99, once: 19.99 },
    buy: "https://snapapp.im/vscode#buy",
    code: "",
    offline: true,
  };

  const config = () => vscode.workspace.getConfiguration("snapapp");

  panel.webview.onDidReceiveMessage(async (msg: Record<string, unknown>) => {
    try {
      if (msg.type === "ready") {
        const account = await store.refreshAccount(false);
        lastAccount = account;
        await panel.webview.postMessage({
          type: "init",
          mode: "paste",
          hasMarkdownTarget: Boolean(
            sourceMarkdownEditor && !sourceMarkdownEditor.document.isClosed,
          ),
          markdownFileName: sourceMarkdownEditor
            ? path.basename(sourceMarkdownEditor.document.fileName)
            : "",
          account,
          defaultRedactStyle: config().get<string>("defaultRedactStyle", "solid"),
        });
        return;
      }

      if (msg.type === "checkPro") {
        const account = await store.refreshAccount(false);
        lastAccount = account;
        await panel.webview.postMessage({ type: "account", account });
        return;
      }

      if (msg.type === "openExternal") {
        const target = safeExternalUrl(msg.url);
        if (target) await vscode.env.openExternal(target);
        return;
      }

      if (msg.type === "saveAndInsertMarkdown" || msg.type === "saveCopy") {
        const dataUrl = typeof msg.dataUrl === "string" ? msg.dataUrl : "";
        const fp = typeof msg.fingerprint === "string" ? msg.fingerprint : "paste";
        if (!dataUrl) return;
        const gate = await store.checkAndRecordExport(fp, lastAccount.limit);
        lastAccount = gate.account;
        if (!gate.allowed) {
          await panel.webview.postMessage({ type: "quotaReached", account: gate.account });
          return;
        }

        const outBytes = decodeDataUrl(dataUrl);
        const prefix = sanitizePrefix(config().get<string>("filenamePrefix", "screenshot"));
        const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        const defaultName = `${prefix}-${stamp}.png`;
        const folderSetting = config().get<string>("screenshotsFolder", "").trim();

        let targetUri: vscode.Uri | undefined;
        const wsFolder = vscode.workspace.workspaceFolders?.[0];
        const mdDoc =
          sourceMarkdownEditor && !sourceMarkdownEditor.document.isClosed
            ? sourceMarkdownEditor.document
            : undefined;

        if (msg.type === "saveAndInsertMarkdown" && (mdDoc?.uri.scheme === "file" || wsFolder)) {
          let dirPath: string;
          if (folderSetting && wsFolder) {
            dirPath = path.join(wsFolder.uri.fsPath, folderSetting);
          } else if (mdDoc && mdDoc.uri.scheme === "file") {
            dirPath = path.dirname(mdDoc.uri.fsPath);
          } else {
            dirPath = wsFolder!.uri.fsPath;
          }
          await vscode.workspace.fs.createDirectory(vscode.Uri.file(dirPath));
          targetUri = vscode.Uri.file(path.join(dirPath, defaultName));
        } else {
          const baseDir =
            (mdDoc?.uri.scheme === "file" ? path.dirname(mdDoc.uri.fsPath) : undefined) ??
            wsFolder?.uri.fsPath ??
            "";
          targetUri = await vscode.window.showSaveDialog({
            defaultUri: baseDir ? vscode.Uri.file(path.join(baseDir, defaultName)) : undefined,
            filters: { "PNG Image": ["png"] },
            saveLabel: "Save Annotated PNG",
          });
        }

        if (!targetUri) {
          await panel.webview.postMessage({ type: "saved", cancelled: true, account: gate.account });
          return;
        }

        await vscode.workspace.fs.writeFile(targetUri, outBytes);

        let mdSnippet = `![Screenshot](${path.basename(targetUri.fsPath)})`;
        if (mdDoc && mdDoc.uri.scheme === "file") {
          const relFromMd = path
            .relative(path.dirname(mdDoc.uri.fsPath), targetUri.fsPath)
            .split(path.sep)
            .join("/");
          const prefixed = relFromMd.startsWith(".") ? relFromMd : `./${relFromMd}`;
          mdSnippet = `![Screenshot](${prefixed})`;
          if (msg.type === "saveAndInsertMarkdown") {
            const edit = new vscode.WorkspaceEdit();
            edit.insert(mdDoc.uri, sourceMarkdownEditor!.selection.active, `\n${mdSnippet}\n`);
            await vscode.workspace.applyEdit(edit);
          }
        }
        await vscode.env.clipboard.writeText(mdSnippet);
        await panel.webview.postMessage({
          type: "saved",
          fileName: path.basename(targetUri.fsPath),
          markdown: mdSnippet,
          account: gate.account,
        });
        void vscode.window.showInformationMessage(`Saved PNG & copied Markdown: ${mdSnippet}`);
        return;
      }

      if (msg.type === "copiedClipboard") {
        const fp = typeof msg.fingerprint === "string" ? msg.fingerprint : "clipboard";
        const gate = await store.checkAndRecordExport(fp, lastAccount.limit);
        lastAccount = gate.account;
        await panel.webview.postMessage({ type: "account", account: gate.account });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      await panel.webview.postMessage({ type: "error", message });
      void vscode.window.showErrorMessage(`SnapApp Markup: ${message}`);
    }
  });
}

export function activate(context: vscode.ExtensionContext): void {
  const store = new StateStore(context);
  const provider = new SnapAppCustomEditorProvider(context, store);

  context.subscriptions.push(
    vscode.window.registerCustomEditorProvider(VIEW_TYPE, provider, {
      webviewOptions: { retainContextWhenHidden: true },
      supportsMultipleEditorsPerDocument: false,
    }),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("snapapp.openImage", async (uri?: vscode.Uri) => {
      let target = uri;
      if (!target) {
        const tabInput = vscode.window.tabGroups.activeTabGroup.activeTab?.input as
          | { uri?: vscode.Uri }
          | undefined;
        target = tabInput?.uri ?? vscode.window.activeTextEditor?.document.uri;
      }
      if (!target) {
        const picked = await vscode.window.showOpenDialog({
          canSelectMany: false,
          filters: { Images: ["png", "jpg", "jpeg", "webp"] },
          openLabel: "Markup with SnapApp",
        });
        target = picked?.[0];
      }
      if (!target) return;
      await vscode.commands.executeCommand("vscode.openWith", target, VIEW_TYPE);
    }),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("snapapp.annotateClipboard", () => {
      const editor = vscode.window.activeTextEditor;
      const mdEditor =
        editor && (editor.document.languageId === "markdown" || editor.document.languageId === "mdx")
          ? editor
          : undefined;
      openPastePanel(context, store, mdEditor);
    }),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("snapapp.checkPro", async () => {
      const account = await store.refreshAccount(false);
      if (account.pro) {
        void vscode.window.showInformationMessage("SnapApp Pro is active in VS Code (unlimited images).");
      } else {
        const action = await vscode.window.showInformationMessage(
          `SnapApp Free: ${account.used}/${account.limit} images used this month (${formatPricesLine(account.prices)}).`,
          "Unlock Unlimited Pro",
        );
        if (action === "Unlock Unlimited Pro") {
          const url = safeExternalUrl(account.buy);
          if (url) await vscode.env.openExternal(url);
        }
      }
    }),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("snapapp.upgradePro", async () => {
      const account = await store.refreshAccount(false);
      const url = safeExternalUrl(account.buy);
      if (url) await vscode.env.openExternal(url);
    }),
  );
}

export function deactivate(): void {
  // No-op
}
