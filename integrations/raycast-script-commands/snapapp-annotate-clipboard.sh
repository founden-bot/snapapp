#!/bin/bash

# Required parameters:
# @raycast.schemaVersion 1
# @raycast.title SnapApp: Annotate Clipboard Image
# @raycast.mode silent

# Optional parameters:
# @raycast.icon 📋
# @raycast.packageName SnapApp

# Documentation:
# @raycast.description Open the image currently on your macOS clipboard in SnapApp for markup, blur, or solid redaction.
# @raycast.author SnapApp
# @raycast.authorURL https://snapapp.im

file="${TMPDIR:-/tmp}/SnapApp Clipboard $(date +%Y-%m-%d\ at\ %H.%M.%S).png"
if ! osascript -e 'on run argv' -e 'set png to (the clipboard as «class PNGf»)' -e 'set f to open for access (POSIX file (item 1 of argv)) with write permission' -e 'set eof f to 0' -e 'write png to f' -e 'close access f' -e 'end run' "$file" >/dev/null 2>&1; then
  echo "Clipboard has no PNG image"
  exit 1
fi
open -a "SnapApp" "$file"
