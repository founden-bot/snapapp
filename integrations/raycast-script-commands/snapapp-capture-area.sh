#!/bin/bash

# Required parameters:
# @raycast.schemaVersion 1
# @raycast.title SnapApp: Capture Area
# @raycast.mode silent

# Optional parameters:
# @raycast.icon ✂️
# @raycast.packageName SnapApp

# Documentation:
# @raycast.description Freeze your Mac screen and capture an area into SnapApp for arrows, redaction, numbered steps, or offline OCR.
# @raycast.author SnapApp
# @raycast.authorURL https://snapapp.im

sleep 0.2
open -g "snapapp://capture"
