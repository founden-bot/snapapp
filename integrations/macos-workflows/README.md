# SnapApp v0.3.54 macOS Workflow Integrations (Keyboard Maestro, PopClip, Apple Shortcuts, Raycast, Alfred)

Trigger SnapApp v0.3.54 natively from any macOS automation launcher via its built-in `snapapp://` URL scheme (`Sources/Automation.swift`):

| Action | URL Scheme | What it starts |
|---|---|---|
| Capture & Auto-Redact | `snapapp://capture` | Snip any area; v0.3.54 automatically scans locally via Apple Vision for Stripe, AWS, GitHub, Slack, Google API keys, JWTs, emails, phone numbers, card numbers, and US SSNs so you can permanently solid-redact in 1 click before copying to Jira, Linear, Zendesk, or GitHub. |
| Scrolling Screenshot | `snapapp://scroll` | Capture a full long page, log, or chat thread as one clean PNG. |
| New 1-2-3 Step Guide | `snapapp://guide` | Record a numbered step-by-step how-to guide for docs or customer support. |
| Open Existing Image | `snapapp://open` | Open any local PNG/JPG for permanent solid redaction without Screen Recording permission. |

## Install SnapApp v0.3.54 (Apple-notarized, 5.9 MB native Swift)
- Direct download: https://snapapp.im/download
- Homebrew Cask: `brew tap founden-bot/tap && brew install --cask snapapp`
- Pro Lifetime ($12.99 once through Jan 15, 2027 with `SNAPAPP2027`, 100% local, zero cloud uploads): https://snapapp.im/pro
- Team Packs (5 Macs $51.35 / Unlimited $194.35, one-time): https://snapapp.im/teams

## 1. Keyboard Maestro
Double-click `SnapApp-v0.3.54-Workflows.kmmacros` to import all 4 macros (`Capture & Auto-Redact`, `Scrolling Screenshot`, `New 1-2-3 Step Guide`, `Open Existing Image`), then assign your preferred hotkeys or Palette trigger.

## 2. PopClip
Double-click `SnapAppRedact.popclipext` (or select the `#popclip` snippet in `Config.yaml`) to add a 1-click **SnapApp Capture & Redact** action to PopClip.

## 3. Apple Shortcuts (macOS 14 Sonoma+)
1. Open **Shortcuts** on Mac -> **New Shortcut**.
2. Add the **Open URLs** action and set the URL to `snapapp://capture` (or `snapapp://scroll`, `snapapp://guide`, `snapapp://open`).
3. Pin to the Menu Bar or assign a global keyboard shortcut under Shortcut Details.

## 4. Alfred & BetterTouchTool
- **Alfred:** Create a Workflow with a **Hotkey** or **Keyword** (`snap`, `redact`, `scroll`, `guide`) connected to an **Open URL** action pointing to `snapapp://capture` (or `snapapp://scroll` / `snapapp://guide` / `snapapp://open`).
- **BetterTouchTool:** Assign any Trackpad gesture, Stream Deck button, or key sequence to **Open URL / Open URL With Selection** -> `snapapp://capture`.
