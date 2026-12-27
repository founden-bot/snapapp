declare module "vscode" {
  export interface Uri {
    readonly scheme: string;
    readonly fsPath: string;
    toString(): string;
  }
  export namespace Uri {
    function file(path: string): Uri;
    function parse(value: string): Uri;
    function joinPath(base: Uri, ...pathSegments: string[]): Uri;
  }
  export interface Disposable {
    dispose(): unknown;
  }
  export interface CustomDocument extends Disposable {
    readonly uri: Uri;
  }
  export interface Webview {
    html: string;
    options: { enableScripts?: boolean; localResourceRoots?: readonly Uri[] };
    readonly cspSource: string;
    asWebviewUri(localResource: Uri): Uri;
    postMessage(message: unknown): Thenable<boolean>;
    onDidReceiveMessage(listener: (e: Record<string, unknown>) => unknown): Disposable;
  }
  export interface WebviewPanel extends Disposable {
    readonly webview: Webview;
  }
  export interface CustomReadonlyEditorProvider<T extends CustomDocument = CustomDocument> {
    openCustomDocument(uri: Uri, openContext: unknown, token: unknown): T | Thenable<T>;
    resolveCustomEditor(document: T, webviewPanel: WebviewPanel, token: unknown): void | Thenable<void>;
  }
  export interface TextDocument {
    readonly uri: Uri;
    readonly fileName: string;
    readonly languageId: string;
    readonly isClosed: boolean;
  }
  export interface Position {
    readonly line: number;
    readonly character: number;
  }
  export interface Selection {
    readonly active: Position;
  }
  export interface TextEditor {
    readonly document: TextDocument;
    readonly selection: Selection;
  }
  export class WorkspaceEdit {
    insert(uri: Uri, position: Position, newText: string): void;
  }
  export interface ExtensionContext {
    readonly extensionUri: Uri;
    readonly subscriptions: Disposable[];
    readonly globalState: {
      get<T>(key: string): T | undefined;
      update(key: string, value: unknown): Thenable<void>;
    };
  }
  export enum ViewColumn {
    Active = -1,
    Beside = -2,
    One = 1,
  }
  export namespace window {
    const activeTextEditor: TextEditor | undefined;
    const tabGroups: { activeTabGroup: { activeTab?: { input?: unknown } } };
    function registerCustomEditorProvider(
      viewType: string,
      provider: CustomReadonlyEditorProvider,
      options?: { webviewOptions?: { retainContextWhenHidden?: boolean }; supportsMultipleEditorsPerDocument?: boolean },
    ): Disposable;
    function createWebviewPanel(
      viewType: string,
      title: string,
      showOptions: ViewColumn,
      options?: { enableScripts?: boolean; retainContextWhenHidden?: boolean; localResourceRoots?: readonly Uri[] },
    ): WebviewPanel;
    function showSaveDialog(options?: Record<string, unknown>): Thenable<Uri | undefined>;
    function showOpenDialog(options?: Record<string, unknown>): Thenable<Uri[] | undefined>;
    function showInformationMessage(message: string, ...items: string[]): Thenable<string | undefined>;
    function showErrorMessage(message: string, ...items: string[]): Thenable<string | undefined>;
  }
  export namespace workspace {
    const workspaceFolders: readonly { uri: Uri; name: string }[] | undefined;
    const fs: {
      readFile(uri: Uri): Thenable<Uint8Array>;
      writeFile(uri: Uri, content: Uint8Array): Thenable<void>;
      createDirectory(uri: Uri): Thenable<void>;
    };
    function getConfiguration(section?: string): {
      get<T>(section: string, defaultValue: T): T;
    };
    function asRelativePath(pathOrUri: string | Uri, includeWorkspaceFolder?: boolean): string;
    function applyEdit(edit: WorkspaceEdit): Thenable<boolean>;
  }
  export namespace commands {
    function registerCommand(command: string, callback: (...args: any[]) => unknown): Disposable;
    function executeCommand(command: string, ...rest: unknown[]): Thenable<unknown>;
  }
  export namespace env {
    const clipboard: { writeText(value: string): Thenable<void> };
    function openExternal(target: Uri): Thenable<boolean>;
  }
}
