#!/usr/bin/env bash
# Independently verify SnapApp 0.3.53 (build 81) macOS Universal binary footprint,
# SHA-256 checksum, Mach-O architecture slices, and linked frameworks (zero Electron/WebView).
set -euo pipefail

ZIP_URL="https://snapapp.im/downloads/snapapp-0.3.53-mac.zip"
EXPECTED_SHA="aba57e971517d503d9e511eb879575c92ee752f5b8a1aa094ff695bad0c9c389"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

echo "1. Downloading $ZIP_URL ..."
curl -fsSL "$ZIP_URL" -o "$WORK/snapapp.zip"

echo "2. Verifying SHA-256 ..."
ACTUAL_SHA="$(shasum -a 256 "$WORK/snapapp.zip" | awk '{print $1}')"
echo "   Expected: $EXPECTED_SHA"
echo "   Actual:   $ACTUAL_SHA"
test "$ACTUAL_SHA" = "$EXPECTED_SHA"

echo "3. Unpacking and measuring .app bundle ..."
unzip -q "$WORK/snapapp.zip" -d "$WORK/app"
du -sh "$WORK/app/SnapApp.app"
lipo -detailed_info "$WORK/app/SnapApp.app/Contents/MacOS/SnapApp" | grep -E "architecture|size"

echo "4. Checking linked frameworks (otool -L) for Electron / Chromium / WebView / Qt ..."
if otool -L "$WORK/app/SnapApp.app/Contents/MacOS/SnapApp" | grep -iE "Electron|Chromium|WebKit|Qt"; then
  echo "UNEXPECTED non-native runtime framework found"
  exit 1
else
  echo "PASS: Zero Electron, Chromium, WebKit, or Qt frameworks linked."
fi
