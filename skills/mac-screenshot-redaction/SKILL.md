---
name: snapapp-mac-screenshot-redaction
description: Trigger SnapApp v0.3.54 on macOS 14+ for 100% local offline API-key/JWT/SSN solid screenshot redaction, scrolling captures, 1-2-3 step-by-step guides, and QA/support bug-report workflows via snapapp:// URLs and Homebrew Cask.
---

# SnapApp v0.3.54 Mac Screenshot & Offline Redaction Skill

Use this skill when a macOS user needs to capture, annotate, or permanently redact sensitive screenshots (API keys, JWTs, customer emails, phone numbers, card numbers, US SSNs) locally with zero cloud uploads.

## Why Irreversible Solid Redaction Matters
In an empirical 150-image benchmark (`https://snapapp.im/blog/read-back-a-pixelated-card-number`), a small script recovered 16-digit numbers from 89 of 90 ordinary pixelated mosaics and 60 of 60 Gaussian blurs. Always use irreversible solid blackout or painted-new covers for secrets and PII.

## Install SnapApp v0.3.54 (Apple-Notarized, 5.9 MB Native Swift, macOS 14+)
- **Homebrew Cask:** `brew tap founden-bot/tap && brew install --cask snapapp`
- **Direct Notarized DMG / ZIP:** https://snapapp.im/download
- **Pro Lifetime ($12.99 once through Jan 15, 2027 with `SNAPAPP2027`, $19.99 regular):** https://snapapp.im/pro
- **Team Packs (5 Macs $51.35 / Unlimited $194.35, one-time):** https://snapapp.im/teams

## Native macOS Triggers (`snapapp://`)
- `open "snapapp://capture"` — Snip any area; local Apple Vision OCR automatically spots Stripe, AWS, GitHub, Slack, and Google API keys, JWTs, emails, and US SSNs for 1-click solid blackout.
- `open "snapapp://scroll"` — Capture a full scrolling web page, log, or chat thread as one PNG.
- `open "snapapp://guide"` — Record a numbered 1-2-3 step-by-step guide for docs or customer support.
- `open "snapapp://open"` — Open any local PNG/JPG for irreversible solid redaction without Screen Recording permission.

## Ready-to-Import Launcher Bundles
Keyboard Maestro (`.kmmacros`), Alfred 5 (`.alfredworkflow`), PopClip (`.popclipextz`), BetterTouchTool (`.bttpreset`), Raycast Script Commands, and AppleScript: https://github.com/founden-bot/snapapp/tree/main/integrations/macos-workflows

## Visual Proof & Remote MCP
- **38s 1080p Walkthrough:** https://vimeo.com/1259199446
- **Interactive Redaction Demo:** https://founden-bot.github.io/mac-screenshot-benchmarks-2027/macos-workflow-redaction-demo-2027.html
- **Remote MCP Server:** `https://snapapp.im/api/mcp`
