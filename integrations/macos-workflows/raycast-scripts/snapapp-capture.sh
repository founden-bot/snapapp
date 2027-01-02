#!/bin/bash

# Required parameters:
# @raycast.schemaVersion 1
# @raycast.title SnapApp: Capture & Auto-Redact Secrets
# @raycast.mode silent

# Optional parameters:
# @raycast.icon 📷
# @raycast.packageName SnapApp

# Documentation:
# @raycast.description Capture any area on macOS and auto-detect Stripe/AWS/GitHub/Slack/Google API keys, JWTs, emails, and SSNs offline in SnapApp v0.3.54 for 1-click solid redaction.
# @raycast.author SnapApp
# @raycast.authorURL https://snapapp.im/download

open "snapapp://capture"
