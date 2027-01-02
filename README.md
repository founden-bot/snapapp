<p align="center">
  <img src="docs/snapapp-icon-128.png" width="96" height="96" alt="SnapApp icon">
</p>

<h1 align="center">SnapApp: Snipping Tool for Mac</h1>

<p align="center">
  Snip any part of your screen, mark it up with arrows, text and highlights, and copy it.<br>
  A free, native Mac app for people coming from the Windows Snipping Tool.
</p>

> **New in v0.3.54 (Apple-notarized Universal DMG, 6.1 MB, Jan 2027):** On-device **API key, token, and SSN auto-detection** via Apple Vision OCR (`SnipFindings`) catches Stripe (`sk_live_`/`pk_live_`), GitHub (`ghp_`/`github_pat_`), AWS (`AKIA`), Slack (`xoxb-`/`xoxp-`), Google (`AIza`), JWTs (`eyJ...`), US SSNs, emails, phone numbers, and card numbers before you copy, with **1-click permanent solid redaction** (zero cloud upload). Install via `brew install --cask founden-bot/tap/snapapp` or [GitHub Releases v0.3.54](https://github.com/founden-bot/snapapp/releases/tag/v0.3.54). See [2027 API-Key & PII Redaction Benchmark](benchmarks/mac-api-key-redaction-2027.md).

<p align="center">
  <a href="https://apps.apple.com/app/snapapp-snipping-tool/id6817683799?mt=12&pt=129133584&ct=github">Mac App Store</a> ·
  <a href="https://github.com/founden-bot/snapapp/releases/latest">Direct download</a> ·
  <a href="https://snapapp.im/?utm_source=github&utm_medium=readme&utm_campaign=repo">Website</a> ·
  <a href="https://snapapp.im/redact-pdf-offline?utm_source=github&utm_medium=readme&utm_campaign=pdf2027">Offline PDF Redactor (0 uploads)</a> ·
  <a href="https://snapapp.im/pricing?utm_source=github&utm_medium=readme&utm_campaign=newyear27#buy">SnapApp Pro ($12.99 once w/ SNAPAPP2027 through Jan 15)</a> ·
  <a href="https://snapapp.im/teams?utm_source=github&utm_medium=readme&utm_campaign=newyear27">Team licence ($51.35 for 5 through Jan 15, $79 regular)</a> ·
  <a href="https://snapapp.im/docs-screenshots?utm_source=github&utm_medium=readme&utm_campaign=repo">Try in browser (zero upload)</a> ·
  <a href="https://snapapp.im/pr-bug-screenshots?utm_source=github&utm_medium=readme&utm_campaign=bug-report">Visual bug reports</a> (<a href="https://snapapp.im/s/demo-bug-report?utm_source=github&utm_medium=readme&utm_campaign=bug-report">live teammate view</a>, <a href="docs/visual-bug-reports.md">guide</a>) ·
  <a href="https://snapapp.im/annotate?utm_source=github&utm_medium=readme&utm_campaign=repo">Annotate JS SDK ($199 once)</a> ·
  <a href="https://snapapp.itch.io/snapapp-pro-mac">Pro Lifetime on itch.io ($9.99)</a>
</p>

![The SnapApp editor with an arrow, a box and a highlight on a snip](docs/snapapp-editor.jpg)

## Install

- **Homebrew (direct notarized build, auto-updates):**
  ```bash
  brew tap founden-bot/tap && brew install --cask snapapp
  ```
- [Download SnapApp for Mac](https://snapapp.im/download?utm_source=github&utm_medium=readme&utm_campaign=mac-screenshot&utm_content=raycast) (DMG or ZIP for Apple silicon and Intel, macOS 14 or later).
- **Mac App Store:** [Download on the Mac App Store](https://apps.apple.com/app/snapapp-snipping-tool/id6817683799?mt=12&pt=129133584&ct=github)

Free to capture, annotate, and copy. Try every Pro tool (blur, redact, OCR text copy, numbered steps) free for 3 snips in the app; upgrade anytime with a 14-day free trial or a one-time Lifetime license.

## Support-Docs, Help-Center & QA Mac Teams (One-Shortcut Redaction + 1-2-3 Steps)

Writing Zendesk, Intercom, Help Scout, Confluence, Notion, or Jira screenshots on Mac? Replace per-seat subscriptions and cloud uploads with a 4-keystroke local workflow:

`Shift+Cmd+2` (snip area/window, `S` to scroll) -> `B` (irreversible solid redaction) / `U` (blur) / `N` (auto-numbered `1-2-3` steps) -> `Cmd+C` (copies flattened PNG & closes editor).

- **2027 7-Tool Support-Docs & QA TCO Benchmark (CC-BY-4.0):** [benchmarks/support-docs-qa-mac-screenshots-2027](https://github.com/founden-bot/snapapp/tree/main/benchmarks/support-docs-qa-mac-screenshots-2027) · [Interactive HTML Report](https://founden-bot.github.io/mac-screenshot-benchmarks-2027/support-docs-qa-mac-screenshots-2027.html) (5 Macs over 3 years: **SnapApp $51.35** w/ `SNAPAPP2027TEAM` through Jan 15 or **$79** reg. vs Snagit **$585**, CleanShot X Cloud Pro **$1,800**, Scribe **$2,160**, Tango **$3,600**)
- **Support-Teams 2-Mac Check & Seat Guide:** [snapapp.im/support-teams-mac](https://snapapp.im/support-teams-mac?utm_source=github&utm_medium=readme&utm_campaign=support_qa_2027) · [Help-Desk Steps Recorder](https://snapapp.im/steps-recorder-for-help-desks?utm_source=github&utm_medium=readme&utm_campaign=support_qa_2027)
- **Try in browser with zero uploads:** [Blur & Redact Screenshot](https://snapapp.im/tools/blur-redact-screenshot?utm_source=github&utm_medium=readme&utm_campaign=support_qa_2027) · [Numbered Steps Screenshot](https://snapapp.im/tools/numbered-steps-screenshot?utm_source=github&utm_medium=readme&utm_campaign=support_qa_2027)

## Compliance, HR, Legal, Finance, Healthcare & Support Teams (Zero Cloud Uploads)

Preparing January 2027 SOC 2, ISO 27001, HIPAA, GDPR, or financial-close audits, client tickets, or internal SOPs where sensitive screenshots cannot touch cloud tools?

- **Regulated-Teams Local Redaction Hub:** [snapapp.im/compliance-screenshots](https://snapapp.im/compliance-screenshots?utm_source=github&utm_medium=readme&utm_campaign=compliance-2027) (department playbooks, zero-upload browser redactor, and local vs cloud comparison)
- **IT Security Architecture & 1-Click Vendor Review PDF:** [snapapp.im/security](https://snapapp.im/security?utm_source=github&utm_medium=readme&utm_campaign=compliance-2027) (exact firewall allowlist, Apple notarization, zero-keylogger Steps Recorder proof, and InfoSec Q&A)
- **Open-Source CLI Audit Scanner:** [tools/redaction-leak-check](https://github.com/founden-bot/snapapp/tree/main/tools/redaction-leak-check) + [browser inspector](https://snapapp.im/tools/redaction-leak-check?utm_source=github&utm_medium=readme&utm_campaign=compliance-2027) (catches PDF black boxes over live text, Acropalypse trailing bytes, and EXIF/tEXt metadata locally)
- **One-Time Team Licensing (Zero 2027 Renewals):** 5-Seat Team **$79 once** or Unlimited Org **$299 once** with instant Stripe VAT/EIN tax invoice at [snapapp.im/teams](https://snapapp.im/teams?utm_source=github&utm_medium=readme&utm_campaign=compliance-2027)

## Permanent Offline PDF Redactor (Zero Uploads, Adobe Acrobat Pro Alternative)

Redact **2027 W-2, 1099, K-1, bank statements, legal discovery exhibits, HR records, and HIPAA patient PDFs** 100% locally inside your browser with zero server uploads:

- **Offline PDF Redactor Workspace (free up to 3 pages):** [snapapp.im/tools/redact-pdf](https://snapapp.im/tools/redact-pdf?utm_source=github&utm_medium=readme&utm_campaign=pdf2027)
- **Compare vs Adobe Acrobat Pro ($239.88/yr) & Cloud PDF Sites:** [snapapp.im/redact-pdf-offline](https://snapapp.im/redact-pdf-offline?utm_source=github&utm_medium=readme&utm_campaign=pdf2027)
- **Does Mac Preview Truly Redact PDFs? (January 2027 Byte-Level Test):** [snapapp.im/blog/does-mac-preview-truly-redact-pdfs-tested-2027](https://snapapp.im/blog/does-mac-preview-truly-redact-pdfs-tested-2027?utm_source=github&utm_medium=readme&utm_campaign=pdf2027)
- **Tax, Legal & HIPAA Playbooks (January 2027):** [snapapp.im/blog/redact-w2-1099-hipaa-pdfs-offline-without-adobe-2027](https://snapapp.im/blog/redact-w2-1099-hipaa-pdfs-offline-without-adobe-2027?utm_source=github&utm_medium=readme&utm_campaign=pdf2027)
- **Auto-Detected PII (US, EU & Japan):** US SSN, Employer EIN, ABA bank routing/account, IBAN, Luhn cards, Medical Record Numbers (MRNs), Medicare MBIs, DOBs, IPv4, API keys, salaries, bulk name lists, plus checksum-validated [German Steuer-ID](https://snapapp.im/de/pdf-schwaerzen-offline), [French NIR](https://snapapp.im/fr/biffer-pdf-hors-ligne), [Spanish DNI/NIE](https://snapapp.im/es/censurar-pdf-sin-conexion), [Italian Codice Fiscale](https://snapapp.im/it/oscurare-pdf-offline), and [Japanese My Number](https://snapapp.im/ja/pdf-kuro-nuri-offline).
- **Verifiable 0-Leak Output:** Destructively flattens every page (0 surviving `/FlateDecode` text operators, 0 `/Author`/`/Creator`/XMP metadata) and exports a downloadable **SHA-256 Redaction Proof Certificate PDF**.
- **One-Time Pro Unlock:** [SnapApp Pro Lifetime](https://snapapp.im/pricing?utm_source=github&utm_medium=readme&utm_campaign=pdf2027#buy) ($12.99 once with `SNAPAPP2027` through Jan 15, regular $19.99; 5-Seat Team $51.35 once on [/teams](https://snapapp.im/teams?utm_source=github&utm_medium=readme&utm_campaign=pdf2027)) unlocks unlimited pages, multi-PDF batch folder ZIP export, 300 DPI print export, Mac & Windows apps, and 25 offline file openers. Developers embedding PDF redaction in SaaS apps can install [`pdf-redaction-editor`](https://snapapp.im/annotate/pdf?utm_source=github&utm_medium=readme&utm_campaign=pdf2027) (npm, PyPI, RubyGems).

## PR & Bug-Report Screenshots (Irreversible Redaction for GitHub, Linear & Jira)

Ordinary blur and pixelation can often be read back programmatically (in our public test, 89 of 90 pixelated 16-digit numbers were recovered). SnapApp keeps engineering and QA screenshots strictly local on your Mac with zero cloud uploads:

- **PR & Bug-Report Workflow (browser + Mac):** [snapapp.im/pr-bug-screenshots](https://snapapp.im/pr-bug-screenshots?utm_source=github&utm_medium=readme&utm_campaign=pr-workflow) (solid irreversible redaction, painted-new mosaic, 1-2-3 steps, optional PR/issue context bar, and 1-click GitHub PR, Linear, or Jira Markdown)
- **8-Program Blur Reconstruction Test:** [snapapp.im/tools/blur-test](https://snapapp.im/tools/blur-test?utm_source=github&utm_medium=readme&utm_campaign=pr-workflow) · **PDF & PNG Leak Inspector:** [snapapp.im/tools/redaction-leak-check](https://snapapp.im/tools/redaction-leak-check?utm_source=github&utm_medium=readme&utm_campaign=pr-workflow)
- **Engineering Team Licensing (Pay Once, Stripe VAT/EIN Invoice):** Solo Pro Lifetime **$12.99 once** (code `SNAPAPP2027` through Jan 15, reg. $19.99) · **5-Seat Team $79 once** · **Unlimited Org $299 once** at [snapapp.im/teams](https://snapapp.im/teams?utm_source=github&utm_medium=readme&utm_campaign=pr-workflow)

## Annotate a Mac screenshot with Raycast

Install SnapApp and the [SnapApp extension for Raycast](https://www.raycast.com/snapapp/snapapp). To show someone where to click in a bug report or chat, follow these steps.

1. Press **Control + Shift + Command + 4** and drag over the part you want to share. macOS puts the screenshot on your clipboard.
2. Run **Annotate Clipboard Image** in Raycast. Draw an arrow or box in SnapApp.
3. Press **Command + C**, then paste the marked screenshot into your message.

Already saved a screenshot? Run **Annotate Latest Screenshot**. You can also start a new snip with **Capture Area** or select files in Finder and run **Open Selected Images in SnapApp**.

## New MacBook Setup (Windows Snipping Tool Switchers, 2026-2027)

Just switched from Windows to a Mac? Built-in `Shift + Command + 5` handles basic captures, but leaves out everyday workflows Windows 11 Snipping Tool users expect. SnapApp does all of them natively in a small macOS 14+ app (5.7 MB) with zero cloud uploads:

| Workflow | Windows 11 Snipping Tool | Built-In macOS (`Shift+Cmd+5` / Markup) | SnapApp |
| --- | --- | --- | --- |
| Freeze open menus & hover states | Delay timer only | Closes menus on `Shift+Cmd+4` | **Yes (Free)**: instant freeze on `Cmd+Shift+2` |
| Instant editor window on release | Yes | Fading 5s corner thumbnail | **Yes (Free)**: opens editor immediately |
| Blur or pixelate names & emails | No | **No** (no blur in Markup) | **Yes (Pro)**: local Gaussian blur & pixelate |
| Solid-black PII redaction | Quick Redact | **No** (manual shapes only) | **Yes (Pro)**: destructive local blackout |
| Copy text (OCR) in snip window | Text Actions | Must save & open in Preview | **Yes (Pro)**: 1-click offline Apple Vision OCR |
| Scrolling screenshot of a long page or chat | No | **No** | **Yes**: free up to 3 screens long, any length with Pro |
| Auto-numbered 1-2-3 steps | No | **No** | **Yes (Pro)**: click-to-place step badges |
| Auto-archive off the Desktop | `Pictures\Screenshots` | Dumps timestamp PNGs on Desktop | **Yes (Free)**: auto-named in `Pictures/SnapApp` |
| Pricing (all updates included) | Built into Windows | Built into macOS | **Free core** · Pro Lifetime **$12.99 once** w/ `SNAPAPP2027` through Jan 15 (reg. $19.99) |

- **Interactive Windows-to-Mac shortcut translator & 5-minute setup checklist:** [snapapp.im/new-mac-setup-from-windows](https://snapapp.im/new-mac-setup-from-windows?utm_source=github&utm_medium=readme&utm_campaign=new_mac_2026)
- **Full 12-feature Windows 11 Snipping Tool vs macOS Shift+Command+5 matrix:** [snapapp.im/windows-snipping-tool-vs-mac-screenshot](https://snapapp.im/windows-snipping-tool-vs-mac-screenshot?utm_source=github&utm_medium=readme&utm_campaign=new_mac_2026)
- **Honest scope:** SnapApp takes and marks up still pictures on your Mac, long scrolling ones included. Use macOS `Shift + Command + 5` for quick screen video, or CleanShot X for cloud video links.

## Mac screenshot team licence, paid once (5, 10 or unlimited Macs)

SnapApp Pro for a team is a one-time purchase. There is no subscription, no renewal and no fee for later versions, and every screenshot stays on the Mac it was taken on.

| Macs | Price, once | What arrives by email |
| --- | --- | --- |
| 5 | **$79** ($15.80 a Mac) | 5 single-use Lifetime keys and a Stripe VAT/EIN invoice |
| 10 | **$139** ($13.90 a Mac) | 10 single-use Lifetime keys and a Stripe VAT/EIN invoice |
| Every Mac in the organization | **$299** | One Lifetime key for all of them and a Stripe VAT/EIN invoice |

Buy by card at [snapapp.im/teams](https://snapapp.im/teams?utm_source=github&utm_medium=readme&utm_campaign=teams), with 30 days to change your mind.

- **Mac Screenshot Guides & Alternatives:** [22 Mac screenshot playbooks](https://snapapp.im/guides?utm_source=github&utm_medium=readme&utm_campaign=guides) (CleanShot X, Snagit, Shottr, Jira, Linear, Notion, Slack, GitHub, offline PII redaction) · [Machine-readable reference (/llms-full.txt)](https://snapapp.im/llms-full.txt) · [Live MCP Server (`/api/mcp`, Official MCP Registry `im.snapapp/mac-screenshots`)](https://snapapp.im/api/mcp)

## Help-Center & Release-Notes Screenshot Studio (Intercom, Zendesk, Notion, GitHub Docs)

SaaS founders, product managers, technical writers, and customer-support leads can turn raw UI captures into consistent documentation visuals locally in the browser (zero uploads, no account):

- **[Open Docs & Release-Notes Screenshot Studio](https://snapapp.im/docs-screenshots?utm_source=github&utm_medium=readme&utm_campaign=docs-studio):** platform presets for Intercom Help Center, Zendesk Guide, Help Scout Docs, Notion, ReadMe/Mintlify, GitHub Docs, and Release Notes; 1-click local PII auto-redaction (irreversible solid blackout or synthetic blur), auto-incrementing 1-2-3 callouts with editable Markdown step lists, shareable team style preset URLs, and 1-click matching Light + Dark PNG export with `<picture>` embeds.
- **[Help-Center & Release-Notes Screenshot Guide](https://snapapp.im/blog/help-center-and-release-notes-screenshots-guide?utm_source=github&utm_medium=readme&utm_campaign=docs-studio):** exact 2x Retina widths, PII redaction rules, Light/Dark Markdown HTML snippets, and 3-year 5-seat team cost comparison.

## Free browser screenshot tools (no login, 100% local)

Need to redact or mark up a screenshot right now without installing anything? All 28+ tools run 100% locally in your browser with HTML5 Canvas and WebAssembly (zero server uploads, no watermarks):

- [All 28+ free browser screenshot tools](https://snapapp.im/tools?utm_source=github&utm_medium=readme&utm_campaign=tools)
- [3-Year Screenshot License Savings Calculator](https://snapapp.im/tools/screenshot-savings-calculator?utm_source=github&utm_medium=readme&utm_campaign=tools): compare 1-50 Macs vs CleanShot X, Snagit & Loom
- [Retina 2x & Social Screenshot Resizer](https://snapapp.im/tools/screenshot-resizer?utm_source=github&utm_medium=readme&utm_campaign=tools): downscale 2x Mac Retina captures to 1x or frame for X, LinkedIn, Open Graph, and Product Hunt
- [Instant Screenshot PII & API-Key Redactor](https://snapapp.im/tools/redact-screenshot?utm_source=github&utm_medium=readme&utm_campaign=tools): solid blackout, pixelate, or blur emails and API keys
- [Mac Window Shadow & Gradient Beautifier](https://snapapp.im/tools/mac-window-beautifier?utm_source=github&utm_medium=readme&utm_campaign=tools): macOS traffic lights, studio drop shadows, and gradients
- [Quick Bug-Report Arrow & Callout Annotator](https://snapapp.im/tools/bug-report-annotator?utm_source=github&utm_medium=readme&utm_campaign=tools): Formal and Doodle arrows, boxes, highlights, and blur
- [Side-by-Side Before/After Screenshot Combiner](https://snapapp.im/tools/before-after-screenshot?utm_source=github&utm_medium=readme&utm_campaign=tools): clean PR diff and UI fix comparisons
- [Screenshot Aspect-Ratio Cropper](https://snapapp.im/tools/screenshot-cropper?utm_source=github&utm_medium=readme&utm_campaign=tools): presets for X (16:9), Docs (4:3), Linear/GitHub (3:2), and Open Graph
- [Local Browser Screenshot OCR](https://snapapp.im/tools/screenshot-ocr?utm_source=github&utm_medium=readme&utm_campaign=tools): copy text out of any screenshot locally in WebAssembly
- [Browser, MacBook & Scroll Device Frame Maker](https://snapapp.im/tools/device-frame-mockup?utm_source=github&utm_medium=readme&utm_campaign=tools): wrap UI captures in clean macOS frames
- [Numbered Steps & Tutorial Callouts Maker](https://snapapp.im/tools/numbered-steps-screenshot?utm_source=github&utm_medium=readme&utm_campaign=tools): stamp 1, 2, 3 pins with an optional legend footer
- [Retina Screenshot Compressor (PNG / WebP / JPG)](https://snapapp.im/tools/screenshot-compressor?utm_source=github&utm_medium=readme&utm_campaign=tools): shrink 2x Mac screenshots to crisp 1x for GitHub and Linear

## What it does

1. Press **Command + Shift + 2** (or record your own shortcut) and drag across what you want.
2. The snip opens straight in the editor: add arrows, lines, boxes, circles, text, a pen and highlights.
3. Press **Command + C** to copy the marked-up image and close, or drag it into a chat, an email or Finder.

Every snip is also saved as a full-resolution PNG in `Pictures/SnapApp`, named after the app you captured. SnapApp lives in the menu bar and needs no account.

## Scrolling screenshots

One tall picture of a page, chat or list that is longer than your screen, in any app (new in 0.3.45: the direct download and Homebrew have it now, the App Store version follows):

1. Press **S** while you snip, or choose **Scrolling Screenshot** in the menu bar (Option + Command + N).
2. Drag over the part that scrolls, then scroll through it yourself, up or down.
3. Press **Done**. A header that stays in place is in the picture once, and the scroll bar stays out of it.

![A long page captured as one tall picture, open in the SnapApp editor](docs/snapapp-scrolling-screenshot.webp)

Pictures up to 3 screens long are free; SnapApp Pro makes them any length. The frames are joined on your Mac and uploaded nowhere, and it needs no Accessibility permission. [How it works, with a sample](https://snapapp.im/scrolling-screenshot-mac?utm_source=github&utm_medium=readme&utm_campaign=repo)

## Step-by-step guides

Several snips become one finished how-to, made on your Mac and uploaded nowhere:

1. Choose **New Guide** (Command + Shift + N) and snip each step in the order you do it.
2. Write a line of text with each step. SnapApp suggests one from what your arrow or box points at.
3. Cover the email addresses, phone numbers and card numbers it finds in one click.
4. Save one PDF, Word document or picture, or copy the guide straight into an email.

Up to 3 steps are free; SnapApp Pro makes guides of any length. [How it works, with a sample PDF](https://snapapp.im/step-by-step-guide-maker-mac?utm_source=github&utm_medium=readme&utm_campaign=repo)

## Four more Mac apps, unlocked by the same Pro

Each does one job, works in full before you pay anything, and is unlocked by the same one payment for SnapApp Pro as SnapApp itself. Signed and notarized by Apple, for Apple silicon and Intel.

- **[SnapApp Translate](https://snapapp.im/translate-screen-mac?utm_source=github&utm_medium=readme&utm_campaign=repo)**: Drag over words in a game, a video, a picture or any app and read them in your language, on your Mac. The first 15 translations are free. macOS 15 or later. [Download](https://github.com/founden-bot/snapapp/releases/download/translate-v1.0.1/SnapApp-Translate-1.0.1.dmg) or `brew install --cask founden-bot/tap/snapapp-translate`
- **[SnapApp Draw](https://snapapp.im/draw-on-screen-mac?utm_source=github&utm_medium=readme&utm_campaign=repo)**: Draw over slides, websites and video calls while you present: pen, arrows, numbered steps, a spotlight, a whiteboard. The first 10 times you draw are free. macOS 14 or later. [Download](https://github.com/founden-bot/snapapp/releases/download/draw-v1.0.1/SnapApp-Draw-1.0.1.dmg) or `brew install --cask founden-bot/tap/snapapp-draw`
- **[SnapApp Resize](https://snapapp.im/resize-images-mac?utm_source=github&utm_medium=readme&utm_campaign=repo)**: Resize, convert (JPG, PNG, HEIC) and watermark a whole folder of pictures at once; the originals stay as they are. The first 3 batches are free. macOS 14 or later. [Download](https://github.com/founden-bot/snapapp/releases/download/resize-v1.0.1/SnapApp-Resize-1.0.1.dmg) or `brew install --cask founden-bot/tap/snapapp-resize`
- **[SnapApp Paint](https://snapapp.im/paint-for-mac?utm_source=github&utm_medium=readme&utm_campaign=repo)**: An empty canvas with a pencil, brushes, a paint bucket, text and 21 shapes, for people who miss Paint on a Mac. The first 3 pictures are free. macOS 14 or later. [Download](https://github.com/founden-bot/snapapp/releases/download/paint-v1.0.1/SnapApp-Paint-1.0.1.dmg) or `brew install --cask founden-bot/tap/snapapp-paint`

## Coming from Windows

| On Windows | On a Mac, built in | In SnapApp |
| --- | --- | --- |
| Windows + Shift + S (Snipping Tool) | Shift + Command + 4, then drag | Command + Shift + 2, then drag |
| Mark up the snip | Click the floating thumbnail, then Markup | The editor opens by itself |
| Copy the snip | Add Control to the shortcut | Command + C in the editor |
| Snips folder | Desktop, unless you change it | Pictures/SnapApp, saved automatically |

More shortcuts: [every built-in Mac screenshot shortcut](https://snapapp.im/mac-screenshot-shortcuts?utm_source=github&utm_medium=readme&utm_campaign=repo).

## Guides

- [PicPick for Mac](https://snapapp.im/picpick-for-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): PicPick is Windows-only, so here is each habit on a Mac
- [Print Screen on Mac](https://snapapp.im/print-screen-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): the Mac keys for every Windows Print Screen key ([video](https://youtu.be/b0Q2NQlhfHc))
- [Snip & Sketch for Mac](https://snapapp.im/snip-and-sketch-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): every Snip & Sketch habit, the Mac way ([video](https://youtu.be/9WtiNW_522w))
- [Copy text from a screenshot on Mac](https://snapapp.im/copy-text-from-screenshot-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): Live Text in Preview, or straight from the snip ([video](https://youtu.be/N4vSCPe2sw4))
- [Crop a screenshot on Mac](https://snapapp.im/crop-screenshot-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): in Markup or Preview, or capture only the area
- [Screenshot an open menu or hover state on Mac](https://snapapp.im/screenshot-menu-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): menus, tooltips and hover states
- [Scrolling screenshot on a Mac](https://snapapp.im/scrolling-screenshot-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): a whole page, chat or list in one picture, and what macOS can do by itself
- [Step-by-step guide maker for Mac](https://snapapp.im/step-by-step-guide-maker-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): several screenshots, one numbered how-to
- [Numbered steps on a Mac screenshot](https://snapapp.im/numbered-steps-screenshot-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): for how-tos and bug reports ([video](https://youtu.be/QXw69ZF8HfU))
- [Blur a screenshot on Mac](https://snapapp.im/blur-screenshot-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): hide names, numbers and faces, and when to redact instead ([video](https://youtu.be/HpmjcuDyfXg))
- [Redact a screenshot on Mac](https://snapapp.im/redact-screenshot-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): black out what must not be read, and why a blur is not always enough
- [SnapApp for support and IT teams](https://snapapp.im/support-teams-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): check redaction on two Macs, then seats through Apple Business Manager
- [Annotate a screenshot on Mac](https://snapapp.im/annotate-screenshot-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): arrows, boxes, text and highlights ([video](https://youtu.be/y_yRPRCed1k))
- [Where Mac screenshots go](https://snapapp.im/blog/where-do-screenshots-go-on-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): find, move and rename them
- [ShareX for Mac](https://snapapp.im/sharex-for-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): what to use on a Mac instead
- [Lightshot on Apple silicon Macs](https://snapapp.im/lightshot-for-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): does it still work, and the alternatives
- [Greenshot for Mac](https://snapapp.im/greenshot-for-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): and what to use instead
- [Skitch alternative for Mac](https://snapapp.im/skitch-alternative-mac?utm_source=github&utm_medium=readme&utm_campaign=repo): for Skitch's arrows and boxes
- [Mac App Store apps that stop working in macOS 28](https://snapapp.im/macos-28-intel-apps?utm_source=github&utm_medium=readme&utm_campaign=repo): the Intel-only apps, checked one by one

## Snipping on a Mac: common questions

**How do I snip on a Mac?** Press Shift + Command + 4, drag across the area you want and let go: the snip saves to your desktop. Add Control (Control + Shift + Command + 4) to copy it instead, then paste it anywhere with Command + V. To snip straight into an editor for arrows, boxes and text, SnapApp does it with Command + Shift + 2.

**What is the Mac shortcut for Windows + Shift + S?** Control + Shift + Command + 4. Like Windows + Shift + S, it lets you drag across an area and copies the snip to the clipboard. Leave out Control to save it as a file instead, and press Space before you drag to snip a whole window.

**What is the Print Screen key on a Mac?** A Mac has no Print Screen key. Shift + Command + 3 captures the whole screen to a file on your desktop, and Control + Shift + Command + 3 copies it to the clipboard, like Print Screen does on Windows.

**Is there Snip & Sketch or the Snipping Tool for Mac?** Not by those names. A Mac snips with the shortcuts above and the Screenshot toolbar (Shift + Command + 5), and you mark up a snip by clicking its floating thumbnail. SnapApp is a free Mac app that works like the Snipping Tool: snip, add arrows, shapes and text, then copy. Its Pro tools (blur, redaction, copying text and numbered steps) are 14 days free.

The whole comparison: [Snipping Tool for Mac](https://snapapp.im/snipping-tool-for-mac?utm_source=github&utm_medium=readme&utm_campaign=repo).
In your language: [Español](https://snapapp.im/es/herramienta-de-recortes-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Português (Brasil)](https://snapapp.im/pt-br/ferramenta-de-captura-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Italiano](https://snapapp.im/it/strumento-di-cattura-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Polski](https://snapapp.im/pl/narzedzie-wycinanie-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Türkçe](https://snapapp.im/tr/ekran-alintisi-araci-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Bahasa Indonesia](https://snapapp.im/id/alat-pemotong-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Čeština](https://snapapp.im/cs/vystrizky-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Dansk](https://snapapp.im/da/klippevaerktoj-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Deutsch](https://snapapp.im/de/snipping-tool-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Suomi](https://snapapp.im/fi/leikkaustyokalu-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Français](https://snapapp.im/fr/outil-capture-ecran-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Magyar](https://snapapp.im/hu/kepmetszo-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [日本語](https://snapapp.im/ja/snipping-tool-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [한국어](https://snapapp.im/ko/capture-tool-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Norsk bokmål](https://snapapp.im/nb/utklippsverktoy-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Nederlands](https://snapapp.im/nl/knipprogramma-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Português (Portugal)](https://snapapp.im/pt/ferramenta-de-recorte-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Русский](https://snapapp.im/ru/nozhnitsy-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Svenska](https://snapapp.im/sv/skarmklippverktyget-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Українська](https://snapapp.im/uk/nozhytsi-mac?utm_source=github&utm_medium=readme&utm_campaign=repo)

## Compared with CleanShot X, Shottr, Snagit and Monosnap

Prices as each maker states them on its own site, checked November 26, 2026, in US dollars:

| App | Price | Free to use |
| --- | --- | --- |
| SnapApp | Free; SnapApp Pro $1.99 a month or $9.99 a year (14-day free trial), or $19.99 once | Yes: capturing and marking up, at work too |
| CleanShot X | $35 once with a year of updates ($19 a year after, optional), or Pro at $10 per user a month, billed yearly | No |
| Shottr | Free, or $12 once for a license, which commercial use needs | Yes, with reminders after 30 days |
| Snagit | $39 per user a year | No |
| Monosnap | Free for non-commercial use; for work, $14.49 a month or $85.99 a year | For non-commercial use |
| Xnapper | $29.99 once for one Mac | Yes, with a watermark |
| Snipaste | Free for personal use; Pro $8.99 for one device | For personal use |

SnapApp keeps to capturing an area or a long scrolling page, marking it up and hiding or numbering what matters, and never uploads a snip. It has no screen video or share links: CleanShot X and Snagit have both. CleanShot X, Shottr and Snagit take scrolling captures too.

More: [every Mac screenshot app compared](https://snapapp.im/mac-screenshot-apps-compared?utm_source=github&utm_medium=readme&utm_campaign=repo) · [CleanShot X alternative](https://snapapp.im/cleanshot-x-alternative?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Shottr alternative](https://snapapp.im/shottr-alternative?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Snagit alternative for Mac](https://snapapp.im/snagit-alternative-mac?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Monosnap alternative](https://snapapp.im/monosnap-alternative?utm_source=github&utm_medium=readme&utm_campaign=repo) · [Loom screenshot alternative](https://snapapp.im/loom-screenshot-alternative?utm_source=github&utm_medium=readme&utm_campaign=repo) · [One-time purchase Mac screenshot apps](https://snapapp.im/one-time-purchase-screenshot-app-mac?utm_source=github&utm_medium=readme&utm_campaign=repo)

## Free and Pro

Capturing, arrows, shapes, the pen, text and highlights are free for everyone, with no time limit and no watermark.

SnapApp Pro adds blur and pixelate, automatic offline API-key/JWT/PII solid redaction, copying text out of a snip (Apple Vision OCR on your Mac), numbered steps, and scrolling screenshots and guides of any length: [get SnapApp Pro](https://snapapp.im/pro). Pro is $1.99/mo, $9.99/yr, or $19.99 one-time lifetime ($12.99 once through Jan 15, 2027 with code `SNAPAPP2027`), and team packs start at $51.35 for 5 Macs ($79 regular) with `SNAPAPP2027TEAM` at [snapapp.im/teams](https://snapapp.im/teams). People who used SnapApp before Pro existed keep every Pro tool free.

### Right after you copy

![The small card SnapApp shows after Copy: Personal details in this snip, with the button Cover and copy again](docs/snapapp-after-copy.png)

From version 0.3.48, SnapApp reads each snip on your Mac when you copy it, and a small card offers the one thing that snip may still need:

- **An email address, a phone number or a card number is in it:** one press covers exactly those words in solid black and copies the picture again. Undo brings the first picture back.
- **It is mostly text:** one press copies the words in place of the picture.
- **You took a few snips in a row:** one press puts them in one numbered guide.

The card never takes the keyboard, so you can paste right away, and it goes by itself. It does not look for names, street addresses or faces: cover those by hand. Nothing is uploaded. The direct download and Homebrew have it now; the App Store version follows.

For support, QA, documentation, and design teams on Mac: [Team Lifetime licences](https://snapapp.im/teams?utm_source=github&utm_medium=readme&utm_campaign=repo) are $79 once for 5 Macs or $299 once for unlimited Macs (with instant Stripe VAT/EIN invoice, zero per-seat renewals). SnapApp Pro Lifetime is also on [itch.io for $9.99](https://snapapp.itch.io/snapapp-pro-mac).

## Download

- **Mac App Store:** [SnapApp: Snipping Tool](https://apps.apple.com/app/snapapp-snipping-tool/id6817683799?mt=12&pt=129133584&ct=github), updated through the App Store.
- **Direct download:** the ZIP on the [latest release](https://github.com/founden-bot/snapapp/releases/latest), signed with a Developer ID and notarized by Apple. Unzip it and move SnapApp into Applications. It checks for updates and installs them itself.

Requirements: macOS 14 Sonoma or later, Apple silicon or Intel. The interface speaks English, Czech, Danish, Dutch, Finnish, French, German, Hungarian, Italian, Japanese, Korean, Norwegian, Polish, Portuguese (Brazil and Portugal), Russian, Spanish, Swedish, Turkish and Ukrainian.

The first capture asks for Screen Recording permission: allow SnapApp in System Settings, Privacy & Security, Screen & System Audio Recording, and reopen it if macOS asks.

## Privacy

Capturing, marking up and text recognition happen on your Mac. Snips are never uploaded. The Mac App Store version connects only to Apple, for SnapApp Pro's in-app purchases.

## About this repository

This repository holds SnapApp's releases, checksums and release notes. SnapApp's source code is not published here. Questions and bug reports: [snapapp.im/support](https://snapapp.im/support?utm_source=github&utm_medium=readme&utm_campaign=repo), or open an issue.

SnapApp is made by O-mega Enterprise, Inc.

## 2027 Open Mac Screenshot Benchmarks (CC-BY-4.0)

- **Full 10-App Comparison Matrix & 6 House-Styled PDFs:** https://founden-bot.github.io/mac-screenshot-benchmarks-2027/
- **CleanShot X vs SnapApp (2027):** https://founden-bot.github.io/mac-screenshot-benchmarks-2027/cleanshot-x-vs-snapapp.html
- **Snagit Mac vs SnapApp (2027):** https://founden-bot.github.io/mac-screenshot-benchmarks-2027/snagit-vs-snapapp.html
- **PII Redaction & Offline OCR Security Audit:** https://founden-bot.github.io/mac-screenshot-benchmarks-2027/pii-redaction-ocr-audit.html
- **Mac Team Licensing TCO Guide ($79 5-Mac / $299 Unlimited Agency):** https://founden-bot.github.io/mac-screenshot-benchmarks-2027/mac-team-licensing-tco.html
- **Permanent Zenodo DOIs:** https://zenodo.org/records/25141628 | https://zenodo.org/records/25141630 | https://zenodo.org/records/25141634

## Developer CLI & macOS Automation Integrations

SnapApp registers the native `snapapp://` URL scheme (`snapapp://capture`, `snapapp://open`, `snapapp://settings`) and ships MIT-licensed developer integrations in this repository:

- **Homebrew Cask**: `brew tap founden-bot/tap && brew install --cask snapapp`
- **Homebrew CLI (`snapapp-cli`)**: `brew install founden-bot/tap/snapapp-cli` (source in [`cli/snapapp-cli`](cli/snapapp-cli): `capture`, `clipboard`, `latest`, `open`, `settings`, `doctor`)
- [**Raycast extension**](https://www.raycast.com/snapapp/snapapp) for capture, clipboard images, saved screenshots and Finder selections.
- **Raycast Script Commands**: 4 zero-dependency scripts in [`integrations/raycast-script-commands/`](integrations/raycast-script-commands/)
- **PopClip Extension**: [`integrations/popclip/SnapApp.popclipext/`](integrations/popclip/SnapApp.popclipext/)
- **Hammerspoon Spoon**: [`integrations/hammerspoon/SnapApp.spoon/`](integrations/hammerspoon/SnapApp.spoon/)
- **Keyboard Maestro Macros**: [`integrations/keyboard-maestro/SnapApp.kmmacros`](integrations/keyboard-maestro/SnapApp.kmmacros)
- **Alfred 5 Workflow**: [founden-bot/snapapp-alfred](https://github.com/founden-bot/snapapp-alfred)
- **MDM & Brewfile Fleet Kit**: [`integrations/mdm/`](integrations/mdm/) and [Homebrew/MDM deployment guide](https://snapapp.im/guides/homebrew-mdm-deploy-mac-screenshot-app)
- **Verified Mac Screenshot Switcher Matrix (27 tools)**: [snapapp.im/mac-screenshot-apps-compared](https://snapapp.im/mac-screenshot-apps-compared)
- **SnapApp Steps Recorder for Windows (offline `psr.exe` alternative)**: [snapapp.im/steps-recorder-windows](https://snapapp.im/steps-recorder-windows) (desktop app) · [snapapp.im/steps-recorder](https://snapapp.im/steps-recorder) (zero-install browser recorder) · [founden-bot/snapapp-steps-recorder](https://github.com/founden-bot/snapapp-steps-recorder)

## Sales Decks, RFP Visuals, QBR Callouts & Course Tutorials (2027 Snagit Alternative)

- **16:9 & 4:3 Sales Deck & Course Screenshot Studio (free, zero uploads):** [snapapp.im/sales-deck-screenshots](https://snapapp.im/sales-deck-screenshots) (frame walkthrough slides, 1-click customer-data redaction, numbered 1-2-3 steps, January 2027 Snagit Renewal Calculator & 1-page PDF brief).
- **January 2027 Snagit Replacement Guide (Mac):** [docs/snagit-2027-renewal-mac-guide.md](docs/snagit-2027-renewal-mac-guide.md) and [snapapp.im/snagit-alternative-mac](https://snapapp.im/snagit-alternative-mac) (5-Seat Team $79 once / Unlimited Org $299 once vs $48/seat/yr Snagit Business).

- **January 2027 CleanShot X & Snagit Renewal Audit (Indie Devs, Tech Writers & QA):** [Interactive 3-year seat calculator & hybrid video-split PDF](https://snapapp.im/mac-screenshot-renewal-audit) | [CleanShot X alternative](https://snapapp.im/cleanshot-x-alternative) | [Snagit alternative](https://snapapp.im/snagit-alternative-mac)

## Hide API Keys & Passwords in Screenshots (Browser + Claude Code Hook + Zenodo Benchmark)

- **Free browser tool (100% local, zero uploads):** [snapapp.im/tools/hide-secrets-in-screenshot](https://snapapp.im/tools/hide-secrets-in-screenshot) automatically finds API keys, JWTs, passwords, database URLs, emails, phones, card numbers, IBANs, IPs, and user paths on your computer and covers them with consistent solid labelled bars (`[API_KEY_1]`, `[PASSWORD_1]`) or exports safe text for ChatGPT, Claude, and Cursor.
- **Open-source MIT CLI & Claude Code `PreToolUse` Read hook:** [founden-bot/hide-secrets-in-screenshots](https://github.com/founden-bot/hide-secrets-in-screenshots) (also includes a pre-commit scanner for repository screenshots).
- **Reproducible 112-Image Empirical Benchmark (DOI):** [10.5281/zenodo.25643298](https://zenodo.org/records/25643298) (670 of 672 synthetic secrets covered completely, 99.7%, checked December 26, 2026).

## Offline Step-by-Step Guide Makers Compared for 2027 (Scribe, Tango, Folge vs SnapApp)

- **Comparisons (verified December 26, 2026):** [Folge alternative ($89 personal / $155 work vs SnapApp one-time)](https://snapapp.im/folge-alternative-mac) | [Scribe alternative](https://snapapp.im/scribe-alternative-mac) | [Tango alternative](https://snapapp.im/tango-alternative-mac) | [Live Numbered Steps + Markdown Builder](https://snapapp.im/tools/numbered-steps-screenshot)
- **Official MCP Registry (`im.snapapp/mac-screenshots` v1.7.0):** Streamable HTTP endpoint at `https://snapapp.im/api/mcp` for CleanShot X, Snagit, Scribe, Tango, and Folge 2027 renewal audits, local redaction, and JS SDK discovery.

## Bug-Report & SOP Step-Guide Templates (Jira, Linear, Notion, GitHub Issues)

Customize and copy 8 QA bug-report and SOP step-guide templates formatted natively for Jira Wiki Markup, Linear, Notion, and GitHub Issues at [snapapp.im/templates](https://snapapp.im/templates) (also documented in [docs/bug-report-and-sop-templates.md](docs/bug-report-and-sop-templates.md) and via our read-only MCP tool `get_bug_report_and_sop_templates` on `https://snapapp.im/api/mcp`). Mac team licences (**5 Macs $79**, **10 Macs $139**, **unlimited $299**, paid once, with a Stripe VAT/EIN invoice) are available at [snapapp.im/teams](https://snapapp.im/teams).

### Machine-Readable Specs & Official MCP Server

- Agent buyer & developer guide: https://snapapp.im/agents.md
- Full LLM catalog: https://snapapp.im/llms.txt and https://snapapp.im/llms-full.txt
- Official MCP Registry (`im.snapapp/mac-screenshots` v1.7.0, 15 read-only tools): https://snapapp.im/api/mcp
- Open-source MIT Self-Hosted Bug-Report Widget (Jira / Linear / GitHub Issues): https://github.com/founden-bot/self-hosted-bug-report-widget


## CI / PR Screenshot & PDF Redaction Leak Check (GitHub Action)

Catch unflattened PDF black boxes over live text, Acropalypse trailing PNG/JPEG bytes, and EXIF/GPS/Author leaks in pull requests with zero dependencies:

```yaml
- uses: founden-bot/hide-secrets-in-screenshots@v1.1.0
  with:
    paths: "docs,public"
    fail-on: "high"
```

Runnable StackBlitz demos for SnapApp Annotate SDK ($199/$499/$1,490 once): [QA Bug Report Widget](https://stackblitz.com/github/founden-bot/snapapp-annotate/tree/main/examples/bug-report-qa) · [Tiptap 3](https://stackblitz.com/github/founden-bot/snapapp-annotate/tree/main/examples/tiptap-react) · [Uppy](https://stackblitz.com/github/founden-bot/snapapp-annotate/tree/main/examples/uppy-react) · [CKEditor 5](https://stackblitz.com/github/founden-bot/snapapp-annotate/tree/main/examples/ckeditor5-react).

## Live Zero-Install Bug-Report Demo, Tiptap npm Package & Free Workspace

- **Zero-Install Bug-Report Demo (try in browser right now):** [https://snapapp.im/s/demo-bug-report](https://snapapp.im/s/demo-bug-report) (includes 20% off Mac Team Packs with `TEAMSHARE20`: 5 Macs for $63.20 once instead of $79).
- **Instant Free SnapApp Workspace Account (no email wait):** [https://snapapp.im/login?mode=signup&next=/app](https://snapapp.im/login?mode=signup&next=/app).
- **Tiptap 2 & 3 Image Editor (`tiptap-image-editor@1.0.0`, MIT on npm):** `npm install tiptap-image-editor` | [npm package](https://www.npmjs.com/package/tiptap-image-editor) | [live demo](https://snapapp.im/annotate/tiptap) | [StackBlitz sandbox](https://stackblitz.com/github/founden-bot/snapapp-annotate/tree/main/examples/tiptap-react).
- **7 Drop-In MIT QA, PR, Linear, Jira, Docs & CI Redaction Templates:** [self-hosted-bug-report-widget/templates](https://github.com/founden-bot/self-hosted-bug-report-widget/tree/main/templates) and [PR Secret-Redaction CI Workflow](https://github.com/founden-bot/hide-secrets-in-screenshots/blob/main/examples/pr-screenshot-redaction-check.yml).

## Q1 2027 Product Launch, Release Notes & Customer Onboarding Workflows

Built for SaaS product managers, customer-onboarding and help-center teams, indie founders, and macOS power users producing release notes, changelogs, and tutorials without monthly seat fees:

- **Zero-Install Web Demo (100% local, zero uploads):** https://snapapp.im/#try-preview (switch between Onboarding Steps, Release Notes, Help-Center PII, and Bug Report samples, or press Cmd+V to paste your own capture)
- **Q1 2027 Launch & Onboarding Hub:** https://snapapp.im/product-launch-screenshots
- **Help-Center & Release-Notes Studio (Intercom, Zendesk, Help Scout, Notion, ReadMe, GitHub Docs):** https://snapapp.im/docs-screenshots
- **Changelog & Launch Card Maker (X, LinkedIn, Product Hunt):** https://snapapp.im/tools/changelog-card-maker
- **Step-by-Step Customer Onboarding Guide Maker (Mac + Chrome/Firefox/Edge):** https://snapapp.im/step-by-step-guide-maker-mac
- **Adobe Express & Canva Add-ons:** https://snapapp.im/adobe-express and https://snapapp.im/canva
- **Open 2027 Launch & Onboarding TCO Dataset (CC-BY-4.0, Scribe / Tango / Loom / CleanShot X / Snagit vs SnapApp):** https://doi.org/10.5281/zenodo.25653956
- **Instant Self-Serve Stripe Mac & Team Licensing:** Solo Pro Lifetime (`$12.99` New Year Offer with `SNAPAPP2027` through Jan 15, normally `$19.99` once at https://snapapp.im/pricing#buy) and Mac Team packs (`$79` for 5 Macs, `$139` for 10 Macs, `$299` Unlimited Org once at https://snapapp.im/teams) with automatic Stripe VAT/EIN invoicing.

## Zero-Upload Legacy Document & Database Openers (Browser + Mac/iPhone/iPad)

Open proprietary Microsoft and WordPerfect files locally inside your browser tab with nothing uploaded to any server (included in one [SnapApp Pro Lifetime license](https://snapapp.im/pricing#buy)):

- **Outlook PST & OST Archive Opener (Zero-Upload):** [snapapp.im/open-pst-file](https://snapapp.im/open-pst-file) and [snapapp.im/open-ost-file](https://snapapp.im/open-ost-file) (browse folders, search messages, and export Apple Mail `.mbox`, `.eml`, PDF, CSV, or attachments ZIP locally; all 30 intact archives opened, one damaged file rejected, benchmark: [snapapp.im/blog/open-pst-ost-files-without-outlook](https://snapapp.im/blog/open-pst-ost-files-without-outlook), Zenodo DOI `10.5281/zenodo.25734387`). [Check the message count before importing a PST into Apple Mail](tools/outlook-mail-check/) with a local Python script and two sample archives.
- **Microsoft XPS & OpenXPS (`.xps`, `.oxps`)**: [snapapp.im/open-xps-file](https://snapapp.im/open-xps-file) / [open-oxps-file](https://snapapp.im/open-oxps-file) | [34-file empirical benchmark](https://snapapp.im/blog/open-xps-oxps-files-without-windows) | [Zenodo DOI 10.5281/zenodo.25734381](https://doi.org/10.5281/zenodo.25734381) | [Mac/iPhone/iPad App ($14.99 once)](https://apps.apple.com/app/id6853396257)
- **AutoCAD DXF 2D CAD (`.dxf`)**: [snapapp.im/open-dxf-file](https://snapapp.im/open-dxf-file) | [53-file CAD benchmark](https://snapapp.im/blog/open-dxf-files-on-mac-without-autocad) | [Zenodo DOI 10.5281/zenodo.25735410](https://doi.org/10.5281/zenodo.25735410) | [Mac/iPhone/iPad App ($14.99 once)](https://apps.apple.com/app/id6853408183)
- **Google Takeout MBOX & EML (.mbox / .mbx / .eml):** [snapapp.im/open-mbox-file](https://snapapp.im/open-mbox-file) (zero-upload RFC 4155/5322 parser, Gmail X-Gmail-Labels folders, tracking-pixel blocker, PDF/EML/CSV/ZIP; 42-file benchmark 40/40 intact in 154.7 ms, [Zenodo DOI 10.5281/zenodo.25736074](https://doi.org/10.5281/zenodo.25736074), [Mac/iPhone/iPad App](https://apps.apple.com/app/id6853421324))
- **Microsoft Outlook (`.msg`, `.oft`) & `winmail.dat` (TNEF) Opener:** https://snapapp.im/open-msg-file and https://snapapp.im/open-winmail-dat (61 real `.msg` and TNEF files tested: 61/61 opened, 0 errors, 72 attachments and 31 nested `.msg` messages extracted; exports Apple Mail `.eml`, PDF, HTML, text, and attachments ZIP; benchmark: https://snapapp.im/blog/open-msg-winmail-dat-files-without-outlook)
- **Microsoft Access (`.mdb`, `.accdb`, `.mde`, `.accde`)**: [snapapp.im/open-mdb-file](https://snapapp.im/open-mdb-file) (52 real Access 97-2019 files tested, 0 errors, 142,231 rows read; export multi-sheet Excel `.xlsx`, CSV, SQLite/PostgreSQL `.sql`, JSON, or PDF: [52-file benchmark](https://snapapp.im/blog/open-mdb-accdb-files-without-access))
- **Microsoft Visio (`.vsd`, `.vsdx`, `.vdx`, `.vsdm`)**: [snapapp.im/open-vsd-file](https://snapapp.im/open-vsd-file) (46 real diagrams tested; export searchable PDF, SVG, PNG, or editable PowerPoint `.pptx`: [46-file benchmark](https://snapapp.im/blog/open-vsd-vsdx-files-without-visio))
- **WordPerfect (`.wpd`, `.wp`) & Microsoft Works (`.wps`, `.wri`)**: [snapapp.im/open-wpd-file](https://snapapp.im/open-wpd-file) (42 real legal/archive files tested in WebAssembly `libwpd`/`libwps`/`libwpg`; export searchable vector PDF or editable Word `.docx`: [42-file benchmark](https://snapapp.im/blog/open-wpd-wps-files-without-wordperfect))
- **Microsoft Publisher (`.pub`, retired Oct 2026)**: [snapapp.im/open-pub-file](https://snapapp.im/open-pub-file) (51 real files benchmarked against LibreOffice 26.8; export PDF, PNG, or editable PowerPoint `.pptx`: [51-file benchmark](https://snapapp.im/blog/open-pub-file-without-publisher-tested))
## Zero-Upload Professional File Openers (Engineering, BIM, Data, Finance & Archives)

All 25 browser file openers at [snapapp.im/tools](https://snapapp.im/tools) run 100% locally in your browser on Mac, Windows, iPhone and iPad. Files never leave your device, making them safe for NDA schedules, CAD/BIM models, clinical/survey datasets, bank statements, and incident captures.

- **Primavera P6 (`.xer`) & MS Project XML/MPX (`.xml`, `.mpx`)**: [snapapp.im/open-xer-file](https://snapapp.im/open-xer-file) (relational `%T/%F/%R` parser, WBS tree, critical-path float, Gantt timeline, 5-sheet Excel `.xlsx` & PDF; [40-assertion benchmark](https://snapapp.im/blog/open-xer-primavera-p6-without-uploading))
- **IFC BIM Models (`.ifc`, IFC2X3 / IFC4 / IFC4X3)**: [snapapp.im/open-ifc-file](https://snapapp.im/open-ifc-file) (ISO 10303-21 STEP-21 spatial tree, property sets, materials, 5-sheet BOQ/QTO Excel `.xlsx` & BIM PDF; [36-assertion benchmark](https://snapapp.im/blog/open-ifc-bim-files-without-uploading))
- **STEP 3D CAD Assemblies (`.step`, `.stp`, AP203 / AP214 / AP242)**: [snapapp.im/open-step-file](https://snapapp.im/open-step-file) (assembly hierarchy, NAUO BOM rollups, 5-sheet BOM Excel `.xlsx` & 3-view Blueprint PDF; [25-assertion benchmark](https://snapapp.im/blog/open-step-stp-cad-files-without-uploading))
- **AutoCAD DXF Drawings (`.dxf`)**: [snapapp.im/open-dxf-file](https://snapapp.im/open-dxf-file) (2D vector canvas, layer toggles, Light/Dark themes, searchable PDF, SVG, PNG & layer CSV)
- **SPSS (`.sav`) & Stata (`.dta`) Datasets**: [snapapp.im/open-spss-sav-file](https://snapapp.im/open-spss-sav-file) (binary `$FL2` compressed/uncompressed & Stata 113-119 parser, value labels, descriptive stats, 5-sheet Excel `.xlsx` & PDF; [40-assertion benchmark](https://snapapp.im/blog/open-spss-sav-stata-dta-without-uploading))
- **Apache Parquet (`.parquet`)**: [snapapp.im/open-parquet-file](https://snapapp.im/open-parquet-file) (columnar schema inspector, Snappy/Gzip/Zstd decompression, filter/sort, CSV, Excel `.xlsx` & JSON export)
- **SQLite Databases (`.sqlite`, `.sqlite3`, `.db`)**: [snapapp.im/open-sqlite-file](https://snapapp.im/open-sqlite-file) (in-browser schema browser, read-only SQL queries, CSV, Excel `.xlsx`, JSON & SQL dump export)
- **EDI X12 (850/810/856/835/997) & UN/EDIFACT**: [snapapp.im/open-edi-file](https://snapapp.im/open-edi-file) (delimiter & UNA auto-detection, partner/line-item translation, multi-sheet Excel `.xlsx` & PDF; [36-file benchmark](https://snapapp.im/blog/open-edi-x12-edifact-without-uploading))
- **Bank Statements (`.ofx`, `.qfx`, `.qbo`, `.mt940`, CAMT.053)**: [snapapp.im/open-ofx-file](https://snapapp.im/open-ofx-file) (reconciliation summary, category totals, clean Excel `.xlsx`, CSV & QuickBooks-ready exports)
- **PCAP / PCAPNG Packet Captures & HAR HTTP Archives (`.pcap`, `.pcapng`, `.har`)**: [snapapp.im/open-pcap-file](https://snapapp.im/open-pcap-file) (packet dissection, HTTP waterfall, one-click local cookie/Bearer secret redaction, cURL & PDF; [36-file benchmark](https://snapapp.im/blog/open-pcap-pcapng-har-without-uploading))
- **dBASE / Visual FoxPro (`.dbf`) & ESRI Shapefiles (`.shp`, `.zip`)**: [snapapp.im/open-dbf-file](https://snapapp.im/open-dbf-file) (dBASE III-V/VFP binary decoder, vector map preview, GeoJSON, Excel `.xlsx` & CSV; [36-file benchmark](https://snapapp.im/blog/open-dbf-shapefile-without-uploading))
- **MHT / MHTML & Safari WebArchive (`.mht`, `.mhtml`, `.webarchive`)**: [snapapp.im/open-mht-file](https://snapapp.im/open-mht-file) (RFC 2557 MIME & Apple `bplist00` unpacker with script stripping, PDF, HTML & ZIP; [36-file benchmark](https://snapapp.im/blog/open-mht-mhtml-webarchive-without-uploading))
- **3D STL, GPX/KML Tracks, ODT, XPS, P7M & Outlook OLM**: [snapapp.im/open-stl-file](https://snapapp.im/open-stl-file), [snapapp.im/open-gpx-file](https://snapapp.im/open-gpx-file), [snapapp.im/open-odt-file](https://snapapp.im/open-odt-file), [snapapp.im/open-xps-file](https://snapapp.im/open-xps-file), [snapapp.im/open-p7m-file](https://snapapp.im/open-p7m-file), [snapapp.im/open-olm-file](https://snapapp.im/open-olm-file)

**SnapApp Pro Lifetime** unlocks unlimited exports across all 25 zero-upload browser openers plus the direct Mac and Windows desktop apps with one payment (no subscription): [snapapp.im/pricing](https://snapapp.im/pricing)

## Partners, Newsletters, Perk Bundles & Affiliates (30% Commission)

- **Jan 1-15, 2027 New Year Offer:** Code `SNAPAPP2027` takes 35% off SnapApp Pro Lifetime (**$12.99** one-time, regular $19.99) at [snapapp.im/pricing](https://snapapp.im/pricing?utm_source=github&utm_medium=readme&utm_campaign=jan2027); `SNAPAPP2027TEAM` takes 35% off 5-seat ($51.35), 10-seat ($90.35), and Unlimited Agency ($194.35) Mac packs at [snapapp.im/teams](https://snapapp.im/teams?utm_source=github&utm_medium=readme&utm_campaign=jan2027).
- **30% Creator & Newsletter Affiliate Program:** Instant self-serve trackable link (`/r/<code>`, 60-day cookie, monthly PayPal/bank payout from $25) covering SnapApp Pro, Mac Team Packs, Store Pictures ($19/$49), and Annotate SDK ($199/$499/$1,490) at [snapapp.im/creators](https://snapapp.im/creators?utm_source=github&utm_medium=readme&utm_campaign=snapapp-partner).
- **Startup Perks & Co-Distribution:** Want a dedicated co-branded deal page (`snapapp.im/deal/<venue>`) or bundle codes for your newsletter, Mac community, or startup perk catalog? Reach us at `hello@snapapp.im`.
## Offline Pentest & AppSec PoC Screenshot Redaction (Mac & CLI)

Built for penetration testing consultancies, AppSec teams, red teams, and bug bounty researchers whose Rules of Engagement (RoE) and NDAs forbid cloud screenshot uploads:

- **Interactive Zero-Upload PoC Studio:** https://snapapp.im/pentest-screenshots (auto-covers HTTP cookies `JSESSIONID`/`PHPSESSID`/`connect.sid`/`_csrf`, Bearer JWTs, `X-API-Key`, `X-CSRF-Token`, AWS/Stripe/GitHub tokens, RFC 1918 IPs, and custom client target domains with irreversible solid blackout, 1-2-3 exploit step pins, clean EXIF/trailing-byte stripped PNG export, live SHA-256 hash, and SysReptor / HackerOne / Obsidian Markdown).
- **Open-Source MIT CLI (`pentest-poc-redact`):** `npx -y pentest-poc-redact ./evidence/ --strip --out ./evidence-clean --format sysreptor` (npm: https://www.npmjs.com/package/pentest-poc-redact).
- **2027 Empirical Benchmark:** 28/28 synthetic Burp Suite, Caido, and terminal secrets covered; 3/3 dirty PNG metadata/Acropalypse fixtures flagged; 0 findings on clean flattened export (https://snapapp.im/blog/pentest-screenshot-redaction-burp-exif-blur-tested-2027 | https://founden-bot.github.io/mac-screenshot-benchmarks-2027/pentest-screenshot-redaction-2027.html).
- **One-Time Team Licensing:** 5 Macs $79 list, 10 Macs $139 list, Unlimited Org $299 list (instant Stripe VAT/EIN invoice, zero renewals): https://snapapp.im/teams

## Accounting & Tax-Season Mac Redaction Benchmark (2027)
- **Accounting, CPA & Bookkeeping Mac Privacy & 3-Year TCO Benchmark (Jan 2027):** [- **[macOS Screenshot Speed, Binary Footprint & Clean-Annotation Proof (2027)](./benchmarks/mac-screenshot-speed-annotation-2027/README.md)** ([Live HTML](https://founden-bot.github.io/mac-screenshot-benchmarks-2027/mac-screenshot-speed-annotation-2027.html)): Reproducible `lipo` / `otool -L` / `shasum` verification of SnapApp v0.3.53 (`5.8 MB` Universal DMG, `0` Electron/WebView frameworks) and unedited before/after clean-annotation proof vs macOS Preview, CleanShot X, Shottr, and Snagit.
benchmarks/accounting-cpa-mac-screenshots-2027](benchmarks/accounting-cpa-mac-screenshots-2027/README.md) · Interactive QuickBooks/1099 redactor & 1-2-3 steps: [snapapp.im/accounting-screenshots-mac](https://snapapp.im/accounting-screenshots-mac)


## Docs-as-Code & QA Screenshot Audit CLI + GitHub Action (`docs-screenshot-guard@1.0.0`)

- **Repository & GitHub Action (MIT):** https://github.com/founden-bot/docs-screenshot-guard
- **npm CLI:** `npx -y docs-screenshot-guard@1.0.0 docs/ --strict --markdown`
- **Pre-commit hook:** `.pre-commit-hooks.yaml` for Docusaurus, Mintlify, MkDocs, Sphinx, VitePress, and Jira/Linear QA repos
- **Reproducible 2027 Benchmark:** https://founden-bot.github.io/mac-screenshot-benchmarks-2027/docs-screenshot-guard-2027.html
- **Native Mac Offline Workflow:** Capture, permanently solid-redact, stamp `1-2-3` steps, and run offline Apple Vision OCR on macOS with zero cloud uploads at https://snapapp.im/docs-screenshots and https://snapapp.im/pr-bug-screenshots ($12.99 Pro Lifetime New Year Offer through Jan 15, 2027; $19.99 regular; 5-Mac Team Pack $51.35).


## macOS Workflow Integrations (Keyboard Maestro, Alfred, PopClip, Apple Shortcuts)

Trigger SnapApp v0.3.54's offline API-key/JWT/SSN redaction, scrolling capture, and 1-2-3 step guides from any Mac launcher via `snapapp://capture`, `snapapp://scroll`, `snapapp://guide`, and `snapapp://open`:

- **Keyboard Maestro (`.kmmacros`):** [Download SnapApp-v0.3.54-Workflows.kmmacros](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapApp-v0.3.54-Workflows.kmmacros)
- **Alfred 5 (`.alfredworkflow`):** [Download SnapApp-v0.3.54.alfredworkflow](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapApp-v0.3.54.alfredworkflow)
- **PopClip (`.popclipextz`):** [Download SnapAppRedact.popclipextz](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapAppRedact.popclipextz)
- **Apple Shortcuts, Raycast & BetterTouchTool setup:** [integrations/macos-workflows/README.md](https://github.com/founden-bot/snapapp/tree/main/integrations/macos-workflows)
- **BetterTouchTool (`.bttpreset`):** [Download SnapApp-v0.3.54.bttpreset](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapApp-v0.3.54.bttpreset)
- **Raycast Script Commands & AppleScript:** [raycast-scripts/](https://github.com/founden-bot/snapapp/tree/main/integrations/macos-workflows/raycast-scripts) | [SnapApp-Quick-Launcher.applescript](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapApp-Quick-Launcher.applescript)
- **Agent Skill (`SKILL.md`):** [skills/mac-screenshot-redaction/SKILL.md](https://github.com/founden-bot/snapapp/tree/main/skills/mac-screenshot-redaction)
- **Interactive Visual Redaction Proof & 38s 1080p Walkthrough:** [Interactive Demo](https://founden-bot.github.io/mac-screenshot-benchmarks-2027/macos-workflow-redaction-demo-2027.html) | [Vimeo](https://vimeo.com/1259199446)
