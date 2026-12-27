# SnapApp Markup — Screenshot Annotate & Safe Redact for VS Code

Mark up, number steps, crop, and **destructively Safe Redact** screenshots directly inside VS Code, Cursor, Windsurf, or VSCodium before committing them to `README.md` / `/docs` or pasting them into AI coding chats and GitHub PRs.

**100% offline and local.** Zero images, filenames, or workspace paths ever leave your machine.

## Why developers use SnapApp Markup inside VS Code

VS Code's built-in image viewer is read-only. Every time you capture a UI bug, terminal trace, or settings screenshot for a PR, documentation site, or AI chat (Claude, Cursor, Copilot), you have to switch to an external app just to hide an API key or draw an arrow.

With SnapApp Markup:

- **Open any workspace image in place:** Click the **Markup & Safe Redact** icon in the editor tab bar of any `.png`, `.jpg`, `.jpeg`, or `.webp` file (or right-click in Explorer -> *SnapApp: Markup & Safe Redact Image*).
- **Paste & Annotate straight into Markdown:** Run `SnapApp: Paste & Annotate Screenshot (Markdown)` from the Command Palette or right-click inside any `.md` / `.mdx` file, press `Cmd+V` / `Ctrl+V`, mark up or redact, and click **Save & Insert Markdown** to save a clean PNG and insert `![Screenshot](./path.png)` at your cursor.
- **Pixel-destroying Safe Redact:** Standard Gaussian blur and average pixelation leave recoverable pixel math behind. Safe Redact overwrites API keys, `.env` secrets, emails, and customer IDs with fresh pixels before `git commit` or AI chat paste.
- **Numbered steps (`1, 2, 3`), arrows, boxes, callouts, spotlight & crop:** Built for docs, release notes, bug reports, and SOPs.
- **One-click Copy PNG:** Copy the annotated PNG straight to your clipboard for GitHub PR comments, Slack, Linear, or AI coding chats.
- **Native VS Code dark & light themes:** Zero CDN dependencies, strict Webview Content-Security-Policy, and metadata-free PNG exports.

## Commands & Settings

| Command | What it does |
| --- | --- |
| `SnapApp: Markup & Safe Redact Image` | Opens the active or selected `.png/.jpg/.webp` file in the SnapApp Markup editor. |
| `SnapApp: Paste & Annotate Screenshot (Markdown)` | Opens the paste-and-annotate canvas, saves a clean PNG into your workspace, and inserts the Markdown image tag at your cursor. |
| `SnapApp: Check Pro License Status` | Checks your local device Pro status. |

**Settings:**
- `snapapp.screenshotsFolder`: Relative folder for pasted screenshots (leave empty to save beside the active Markdown file).
- `snapapp.filenamePrefix`: Filename prefix for newly saved PNGs (default `screenshot`).
- `snapapp.defaultRedactStyle`: Default Safe Redact mode (`solid` blackout or `pixelate` synthetic mosaic).

## Pricing & Privacy

- **10 marked-up images per month are free** with every tool unlocked and zero watermark.
- Optional **SnapApp Pro** ($1.99/mo, $9.99/yr, or one-time Lifetime) unlocks unlimited images inside VS Code plus the SnapApp Mac app, Windows apps, Obsidian, Webflow, Framer, Adobe Express, Canva, and browser extensions.
- **Team packs:** Equip 5 seats for $149 once or unlimited seats for $299 once at [snapapp.im/teams](https://snapapp.im/teams).
- **Privacy:** Zero images, filenames, or code are ever uploaded. The only optional network request checks your local anonymous device ID against `https://snapapp.im/api/vscode/account` for Pro status, and the editor works fully offline if disconnected.

## Embed this exact editor in your own web app

SnapApp Markup is powered by **SnapApp Annotate**, a zero-dependency 69 KB JavaScript / React / Next.js / Vue / Streamlit screenshot editor & Safe Redact SDK (`$199` one-time commercial license, zero per-seat fees). Try the live playground or install via `npm install snapapp-annotate` at [snapapp.im/annotate](https://snapapp.im/annotate).
