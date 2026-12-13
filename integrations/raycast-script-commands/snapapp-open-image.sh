#!/bin/bash

# Required parameters:
# @raycast.schemaVersion 1
# @raycast.title SnapApp: Open Image
# @raycast.mode silent

# Optional parameters:
# @raycast.icon 📂
# @raycast.packageName SnapApp

# Documentation:
# @raycast.description Open the SnapApp file picker to annotate, blur, redact, or extract text from any local PNG or JPG.
# @raycast.author SnapApp
# @raycast.authorURL https://snapapp.im

open -g "snapapp://open"
