/**
 * SnapApp Markup for VS Code (Webview UI)
 *
 * Bundles SnapApp Annotate (apps/app/annotate/src/index.ts) locally with zero CDN calls.
 * Supports:
 * - Opening workspace PNG/JPEG/WebP files directly via Custom Editor
 * - Pasting clipboard screenshots (Cmd+V / Ctrl+V), drag-drop, file picker, or sample image
 * - Arrows, numbered 1-2-3 steps, boxes, text, spotlight, crop, and pixel-destroying Safe Redact
 * - Save in place (Cmd+S / Ctrl+S), Save Copy, Save & Insert Markdown, and Copy PNG to Clipboard
 */
import { createAnnotator, type Annotator } from "../../annotate/src/index";
import { createSampleScreenshot } from "../../webflow/src/sample";

interface VsCodeApi {
  postMessage(message: unknown): void;
  getState(): unknown;
  setState(state: unknown): void;
}

declare function acquireVsCodeApi(): VsCodeApi;

interface AccountPayload {
  pro: boolean;
  used: number;
  limit: number;
  prices: {
    currency: string;
    month: number;
    year: number;
    once: number;
    dealCode?: string | null;
    dealEnds?: string | null;
  };
  buy: string;
  code: string;
  offline: boolean;
}

const vscode = acquireVsCodeApi();

function detectTheme(): "dark" | "light" {
  if (document.body.classList.contains("vscode-light")) return "light";
  if (document.body.classList.contains("vscode-dark") || document.body.classList.contains("vscode-high-contrast")) {
    return "dark";
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function formatPrices(prices: AccountPayload["prices"]): string {
  const deal = prices.dealCode ? ` (${prices.dealCode})` : "";
  return `$${prices.month.toFixed(2)}/mo · $${prices.year.toFixed(2)}/yr · $${prices.once.toFixed(2)} once${deal}`;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("Failed to read image."));
    reader.readAsDataURL(blob);
  });
}

function simpleFingerprint(dataUrl: string): string {
  let hash = 2166136261;
  const step = Math.max(1, Math.floor(dataUrl.length / 2048));
  for (let i = 0; i < dataUrl.length; i += step) {
    hash ^= dataUrl.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${dataUrl.length}:${(hash >>> 0).toString(16)}`;
}

function boot(): void {
  const root = document.getElementById("app");
  if (!root) return;

  root.innerHTML = `
    <div class="snap-shell">
      <header class="snap-header">
        <div class="snap-title-group">
          <span class="snap-title">SnapApp Markup</span>
          <span id="fileLabel" class="snap-file"></span>
          <span id="planPill" class="snap-pill">Loading...</span>
        </div>
        <div class="snap-actions">
          <button id="btnChoose" class="snap-btn" type="button">Choose image</button>
          <button id="btnSample" class="snap-btn" type="button">Try sample</button>
          <button id="btnProToggle" class="snap-btn" type="button">Pro</button>
          <input id="fileInput" class="snap-hidden" type="file" accept="image/png,image/jpeg,image/webp" />
        </div>
      </header>

      <div id="statusBar" class="snap-status snap-hidden" role="status"></div>

      <section id="dropZone" class="snap-dropzone">
        <p class="snap-drop-title">Paste a screenshot (Cmd+V / Ctrl+V), drop a PNG/JPEG/WebP, or click to choose a file.</p>
        <p class="snap-drop-sub">100% offline inside VS Code. Safe Redact destroys underlying pixels before git commit or AI chat paste.</p>
      </section>

      <section id="editorWrap" class="snap-editor-wrap snap-hidden">
        <div id="editorHost" class="snap-editor-host"></div>
        <footer class="snap-footer">
          <div class="snap-footer-left">
            <button id="btnPrimary" class="snap-btn snap-btn-primary" type="button">Save (Overwrite)</button>
            <button id="btnSecondary" class="snap-btn" type="button">Save Copy...</button>
            <button id="btnCopyPng" class="snap-btn" type="button">Copy PNG (AI Chat / PR)</button>
            <button id="btnCopyMd" class="snap-btn snap-hidden" type="button">Copy Markdown Link</button>
          </div>
          <div class="snap-footer-right">
            <span class="snap-hint">Cmd/Ctrl+S saves · Zero uploads</span>
            <button id="btnSdk" class="snap-link" type="button">Embed in your React/Next.js app →</button>
          </div>
        </footer>
      </section>

      <section id="upgradeCard" class="snap-upgrade snap-hidden">
        <div class="snap-upgrade-head">
          <h2 id="upgradeTitle" class="snap-upgrade-title">Unlock unlimited SnapApp Pro</h2>
          <button id="btnUpgradeClose" class="snap-btn" type="button">Close</button>
        </div>
        <p id="upgradeCopy" class="snap-upgrade-copy">10 marked-up images a month are free with every tool and zero watermark. Upgrade once for unlimited images across VS Code, Mac, Windows, Obsidian, Webflow, Framer, and browser extensions.</p>
        <p id="upgradePrice" class="snap-upgrade-price"></p>
        <p id="codeRow" class="snap-code-row snap-hidden">Match this code in your browser: <code id="codeValue"></code></p>
        <div class="snap-actions">
          <button id="btnBuyPro" class="snap-btn snap-btn-primary" type="button">Upgrade in browser</button>
          <button id="btnTeamPack" class="snap-btn" type="button">5-Seat Team ($149 once)</button>
          <button id="btnRefreshPro" class="snap-btn" type="button">Check Pro status</button>
        </div>
      </section>
    </div>
  `;

  const fileLabel = document.getElementById("fileLabel")!;
  const planPill = document.getElementById("planPill")!;
  const statusBar = document.getElementById("statusBar")!;
  const dropZone = document.getElementById("dropZone")!;
  const editorWrap = document.getElementById("editorWrap")!;
  const editorHost = document.getElementById("editorHost")!;
  const upgradeCard = document.getElementById("upgradeCard")!;
  const upgradeTitle = document.getElementById("upgradeTitle")!;
  const upgradePrice = document.getElementById("upgradePrice")!;
  const codeRow = document.getElementById("codeRow")!;
  const codeValue = document.getElementById("codeValue")!;
  const btnChoose = document.getElementById("btnChoose") as HTMLButtonElement;
  const btnSample = document.getElementById("btnSample") as HTMLButtonElement;
  const btnProToggle = document.getElementById("btnProToggle") as HTMLButtonElement;
  const fileInput = document.getElementById("fileInput") as HTMLInputElement;
  const btnPrimary = document.getElementById("btnPrimary") as HTMLButtonElement;
  const btnSecondary = document.getElementById("btnSecondary") as HTMLButtonElement;
  const btnCopyPng = document.getElementById("btnCopyPng") as HTMLButtonElement;
  const btnCopyMd = document.getElementById("btnCopyMd") as HTMLButtonElement;
  const btnSdk = document.getElementById("btnSdk") as HTMLButtonElement;
  const btnBuyPro = document.getElementById("btnBuyPro") as HTMLButtonElement;
  const btnTeamPack = document.getElementById("btnTeamPack") as HTMLButtonElement;
  const btnRefreshPro = document.getElementById("btnRefreshPro") as HTMLButtonElement;
  const btnUpgradeClose = document.getElementById("btnUpgradeClose") as HTMLButtonElement;

  let mode: "file" | "paste" = "paste";
  let hasMarkdownTarget = false;
  let defaultRedactStyle: "solid" | "mosaic" = "solid";
  let currentFingerprint = "";
  let currentAccount: AccountPayload | null = null;
  let editor: Annotator | null = null;
  let busy = false;

  function setStatus(text: string, tone: "info" | "ok" | "err" = "info"): void {
    statusBar.textContent = text;
    statusBar.classList.remove("snap-hidden", "is-ok", "is-err");
    if (tone === "ok") statusBar.classList.add("is-ok");
    if (tone === "err") statusBar.classList.add("is-err");
  }

  function clearStatus(): void {
    statusBar.classList.add("snap-hidden");
  }

  function setBusy(next: boolean): void {
    busy = next;
    btnPrimary.disabled = next;
    btnSecondary.disabled = next;
    btnCopyPng.disabled = next;
  }

  function updateAccountUi(account: AccountPayload): void {
    currentAccount = account;
    if (account.pro) {
      planPill.textContent = "Pro · Unlimited";
      planPill.classList.add("is-pro");
      btnProToggle.classList.add("snap-hidden");
      upgradeCard.classList.add("snap-hidden");
    } else {
      const remaining = Math.max(0, account.limit - account.used);
      planPill.textContent = `${remaining}/${account.limit} free left`;
      planPill.classList.remove("is-pro");
      btnProToggle.classList.remove("snap-hidden");
    }
    upgradePrice.textContent = formatPrices(account.prices);
    if (account.code) {
      codeValue.textContent = account.code;
      codeRow.classList.remove("snap-hidden");
    } else {
      codeRow.classList.add("snap-hidden");
    }
  }

  function mountEditor(imageSrc: string | Blob, fingerprint: string, label?: string): void {
    if (editor) {
      editor.destroy();
      editor = null;
    }
    editorHost.innerHTML = "";
    currentFingerprint = fingerprint;
    if (label) fileLabel.textContent = label;
    dropZone.classList.add("snap-hidden");
    editorWrap.classList.remove("snap-hidden");

    editor = createAnnotator(editorHost, imageSrc, {
      theme: detectTheme(),
      tools: ["step", "arrow", "box", "ellipse", "pen", "highlight", "text", "redact", "spotlight", "crop"],
      tool: "arrow",
      redactStyle: defaultRedactStyle,
      doneButton: false,
      cancelButton: false,
      output: { type: "image/png" },
      onError: (err) => setStatus(err.message || "Could not load image.", "err"),
    });

    if (mode === "file") {
      btnPrimary.textContent = "Save (Overwrite)";
      btnSecondary.textContent = "Save Copy...";
      btnCopyMd.classList.remove("snap-hidden");
    } else {
      btnPrimary.textContent = hasMarkdownTarget ? "Save & Insert Markdown" : "Save PNG to Workspace";
      btnSecondary.textContent = "Save As...";
      btnCopyMd.classList.add("snap-hidden");
    }
  }

  async function loadBlob(blob: Blob, label: string): Promise<void> {
    clearStatus();
    const dataUrl = await blobToDataUrl(blob);
    mountEditor(blob, simpleFingerprint(dataUrl), label);
  }

  async function exportPngDataUrl(): Promise<{ blob: Blob; dataUrl: string }> {
    if (!editor) throw new Error("No image loaded.");
    const blob = await editor.toBlob({ type: "image/png" });
    const dataUrl = await blobToDataUrl(blob);
    return { blob, dataUrl };
  }

  async function triggerPrimarySave(): Promise<void> {
    if (busy || !editor) return;
    setBusy(true);
    try {
      const { dataUrl } = await exportPngDataUrl();
      setStatus("Saving PNG locally...");
      vscode.postMessage({
        type: mode === "file" ? "saveOverwrite" : "saveAndInsertMarkdown",
        dataUrl,
        fingerprint: currentFingerprint,
      });
    } catch (err) {
      setBusy(false);
      setStatus(err instanceof Error ? err.message : String(err), "err");
    }
  }

  async function triggerSecondarySave(): Promise<void> {
    if (busy || !editor) return;
    setBusy(true);
    try {
      const { dataUrl } = await exportPngDataUrl();
      setStatus("Choose where to save PNG...");
      vscode.postMessage({
        type: "saveCopy",
        dataUrl,
        fingerprint: currentFingerprint,
      });
    } catch (err) {
      setBusy(false);
      setStatus(err instanceof Error ? err.message : String(err), "err");
    }
  }

  btnPrimary.addEventListener("click", () => void triggerPrimarySave());
  btnSecondary.addEventListener("click", () => void triggerSecondarySave());

  btnCopyPng.addEventListener("click", async () => {
    if (busy || !editor) return;
    setBusy(true);
    try {
      const { blob } = await exportPngDataUrl();
      if (navigator.clipboard && typeof ClipboardItem !== "undefined") {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        setStatus("Copied marked-up PNG to clipboard. Paste straight into Claude, Cursor, or GitHub.", "ok");
        vscode.postMessage({ type: "copiedClipboard", fingerprint: currentFingerprint });
      } else {
        setStatus("Clipboard image API unavailable in this host. Use Save Copy instead.", "err");
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : String(err), "err");
    } finally {
      setBusy(false);
    }
  });

  btnCopyMd.addEventListener("click", () => {
    vscode.postMessage({ type: "copyMarkdownLink" });
  });

  btnSdk.addEventListener("click", () => {
    vscode.postMessage({ type: "openExternal", url: "https://snapapp.im/annotate?utm_source=vscode&utm_medium=editor" });
  });

  btnProToggle.addEventListener("click", () => {
    upgradeTitle.textContent = "Unlock unlimited SnapApp Pro";
    upgradeCard.classList.toggle("snap-hidden");
  });

  btnUpgradeClose.addEventListener("click", () => upgradeCard.classList.add("snap-hidden"));

  btnBuyPro.addEventListener("click", () => {
    vscode.postMessage({ type: "openExternal", url: currentAccount?.buy ?? "https://snapapp.im/vscode#buy" });
  });

  btnTeamPack.addEventListener("click", () => {
    vscode.postMessage({ type: "openExternal", url: "https://snapapp.im/teams?utm_source=vscode&utm_medium=upgrade" });
  });

  btnRefreshPro.addEventListener("click", () => {
    setStatus("Checking SnapApp Pro status...");
    vscode.postMessage({ type: "checkPro" });
  });

  btnChoose.addEventListener("click", () => fileInput.click());
  dropZone.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (file) void loadBlob(file, file.name);
    fileInput.value = "";
  });

  btnSample.addEventListener("click", async () => {
    const sample = await createSampleScreenshot();
    void loadBlob(sample, "sample-screenshot.png");
  });

  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("is-over");
  });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("is-over"));
  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("is-over");
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith("image/")) {
      void loadBlob(file, file.name);
    }
  });

  window.addEventListener("paste", (e: ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of Array.from(items)) {
      if (item.type.startsWith("image/")) {
        const blob = item.getAsFile();
        if (blob) {
          e.preventDefault();
          void loadBlob(blob, "clipboard-screenshot.png");
          return;
        }
      }
    }
  });

  window.addEventListener("keydown", (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      void triggerPrimarySave();
    }
  });

  window.addEventListener("message", (event: MessageEvent) => {
    const msg = event.data as Record<string, unknown>;
    if (!msg || typeof msg.type !== "string") return;

    if (msg.type === "init") {
      mode = msg.mode === "file" ? "file" : "paste";
      hasMarkdownTarget = Boolean(msg.hasMarkdownTarget);
      defaultRedactStyle = msg.defaultRedactStyle === "mosaic" ? "mosaic" : "solid";
      if (msg.account) updateAccountUi(msg.account as AccountPayload);
      if (typeof msg.dataUrl === "string" && msg.dataUrl) {
        mountEditor(
          msg.dataUrl,
          typeof msg.fingerprint === "string" ? msg.fingerprint : simpleFingerprint(msg.dataUrl),
          typeof msg.fileName === "string" ? msg.fileName : "",
        );
      } else {
        dropZone.classList.remove("snap-hidden");
        editorWrap.classList.add("snap-hidden");
      }
      return;
    }

    if (msg.type === "account" && msg.account) {
      updateAccountUi(msg.account as AccountPayload);
      clearStatus();
      return;
    }

    if (msg.type === "quotaReached" && msg.account) {
      setBusy(false);
      updateAccountUi(msg.account as AccountPayload);
      upgradeTitle.textContent = "Monthly free limit reached";
      upgradeCard.classList.remove("snap-hidden");
      setStatus("You used all 10 free images this month. Upgrade once for unlimited VS Code + desktop markup.", "err");
      return;
    }

    if (msg.type === "saved") {
      setBusy(false);
      if (msg.account) updateAccountUi(msg.account as AccountPayload);
      if (msg.cancelled) {
        clearStatus();
      } else if (typeof msg.markdown === "string") {
        setStatus(`Saved ${String(msg.fileName ?? "PNG")} and copied Markdown: ${msg.markdown}`, "ok");
      } else {
        setStatus(`Saved ${String(msg.relativePath ?? msg.fileName ?? "PNG")} locally.`, "ok");
      }
      return;
    }

    if (msg.type === "error") {
      setBusy(false);
      setStatus(String(msg.message ?? "Unexpected error."), "err");
    }
  });

  vscode.postMessage({ type: "ready" });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
