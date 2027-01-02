# SnapApp v0.3.54 macOS Workflow Integrations

Double-click workflow integrations for **Keyboard Maestro**, **Alfred 5**, **PopClip**, **BetterTouchTool**, **AppleScript**, **Apple Shortcuts**, and **Raycast** using SnapApp v0.3.54's native `snapapp://` URL scheme (`Sources/Automation.swift`).

38-second 1080p visual proof walkthrough on Vimeo: https://vimeo.com/1259199446

Interactive visual proof (toggle exposed vs. reversible blur vs. SnapApp v0.3.54 irreversible solid redaction): https://founden-bot.github.io/mac-screenshot-benchmarks-2027/macos-workflow-redaction-demo-2027.html

## Direct Downloads (Install in One Double-Click)
- **Keyboard Maestro Macro Group (`.kmmacros`):** [Download SnapApp-v0.3.54-Workflows.kmmacros](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapApp-v0.3.54-Workflows.kmmacros)
- **Alfred 5 Workflow (`.alfredworkflow`):** [Download SnapApp-v0.3.54.alfredworkflow](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapApp-v0.3.54.alfredworkflow) (`snap`, `snapscroll`, `snapguide`, `snapopen`)
- **PopClip Extension (`.popclipextz`):** [Download SnapAppRedact.popclipextz](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapAppRedact.popclipextz)
- **BetterTouchTool Preset (`.bttpreset`):** [Download SnapApp-v0.3.54.bttpreset](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapApp-v0.3.54.bttpreset)
- **Raycast Script Commands (`raycast-scripts/`):** [Browse 4 ready-to-add Raycast scripts (`snapapp-capture.sh`, `snapapp-scroll.sh`, `snapapp-guide.sh`, `snapapp-open.sh`)](https://github.com/founden-bot/snapapp/tree/main/integrations/macos-workflows/raycast-scripts)
- **AppleScript Quick Launcher (`.applescript`):** [Download SnapApp-Quick-Launcher.applescript](https://github.com/founden-bot/snapapp/raw/main/integrations/macos-workflows/SnapApp-Quick-Launcher.applescript)

## Native `snapapp://` Actions (v0.3.54+)
| Action | URL Scheme | What it starts |
|---|---|---|
| Capture & Auto-Redact | `snapapp://capture` | Snip any area; v0.3.54 scans locally via Apple Vision for Stripe, AWS, GitHub, Slack & Google API keys, JWTs, emails, phone numbers, card numbers, and US SSNs so you can solid-redact in 1 click before pasting into Jira, Linear, Zendesk, or GitHub. |
| Scrolling Screenshot | `snapapp://scroll` | Capture a full long page, log, or chat thread as one clean PNG. |
| New 1-2-3 Step Guide | `snapapp://guide` | Record a numbered step-by-step how-to guide for docs or customer support. |
| Open Existing Image | `snapapp://open` | Open any local PNG/JPG for irreversible solid redaction without Screen Recording permission. |

## Install SnapApp v0.3.54 (Apple-Notarized, 5.9 MB Native Swift, macOS 14+)
- **Direct DMG / ZIP:** https://snapapp.im/download
- **Homebrew Cask:** `brew tap founden-bot/tap && brew install --cask snapapp`
- **Pro Lifetime ($12.99 once through Jan 15, 2027 with `SNAPAPP2027`, 100% local, zero cloud uploads):** https://snapapp.im/pro
- **Team Packs (5 Macs $51.35 / Unlimited $194.35, one-time):** https://snapapp.im/teams
