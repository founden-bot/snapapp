# Raycast Script Commands for SnapApp

Four zero-dependency Raycast Script Commands for [SnapApp](https://snapapp.im/), the native macOS snipping, annotation, redaction, and offline Apple Vision OCR utility.

## Setup (30 seconds)

1. Install SnapApp via Homebrew Cask (or [snapapp.im/download](https://snapapp.im/download)):
   ```bash
   brew tap founden-bot/tap && brew install --cask snapapp
   ```
2. Clone or download this folder, then open **Raycast Settings -> Extensions -> Script Commands -> Add Directories** and choose `integrations/raycast-script-commands`.
3. Trigger `SnapApp: Capture Area`, `SnapApp: Annotate Clipboard Image`, `SnapApp: Annotate Latest Screenshot`, or `SnapApp: Open Image` straight from Raycast.

## Added in v1.1.0 (SnapApp 0.3.42+ / 0.3.45+)

- `snapapp-scrolling-screenshot.sh`: triggers `snapapp://scroll` to capture a scrolling screenshot of a long window, chat, or web page offline.
- `snapapp-step-guide.sh`: triggers `snapapp://guide` to record a numbered step-by-step guide offline.

Install SnapApp via Homebrew (`brew tap founden-bot/tap && brew install --cask snapapp`) or download the Apple-notarized DMG at https://snapapp.im/download.
