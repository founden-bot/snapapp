#!/bin/bash

# Required parameters:
# @raycast.schemaVersion 1
# @raycast.title SnapApp: Annotate Latest Screenshot
# @raycast.mode silent

# Optional parameters:
# @raycast.icon 🖼️
# @raycast.packageName SnapApp

# Documentation:
# @raycast.description Open your most recent macOS screenshot directly in SnapApp.
# @raycast.author SnapApp
# @raycast.authorURL https://snapapp.im

dir=$(defaults read com.apple.screencapture location 2>/dev/null || true)
dir="${dir/#\~/$HOME}"
[ -d "$dir" ] || dir="$HOME/Desktop"
newest=""; newest_time=0
while IFS= read -r f; do
  [ "$(dirname "$f")" = "${dir%/}" ] || continue
  t=$(stat -f %m "$f" 2>/dev/null) || continue
  if [ "$t" -gt "$newest_time" ]; then newest_time=$t; newest=$f; fi
done < <(mdfind -onlyin "$dir" "kMDItemIsScreenCapture == 1" 2>/dev/null)
if [ -z "$newest" ]; then echo "No screenshot found"; exit 1; fi
open -a "SnapApp" "$newest"
