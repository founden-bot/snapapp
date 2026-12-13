# Deploying SnapApp Across Mac Fleets (Homebrew, Jamf, Kandji, Mosyle)

SnapApp ships as a ~4.2 MB Apple Developer ID signed and notarized universal binary (`arm64` + `x86_64`) for macOS 14 Sonoma and macOS 15 Sequoia.

- **Homebrew Cask**: `brew tap founden-bot/tap && brew install --cask snapapp`
- **Homebrew CLI**: `brew install founden-bot/tap/snapapp-cli`
- **Direct notarized DMG**: https://snapapp.im/download
- **Team Lifetime Packs ($149 once for 5 Macs / $299 once Unlimited Agency, instant Stripe VAT/EIN invoice)**: https://snapapp.im/teams
- **Full IT / MDM PPPC deployment playbook**: https://snapapp.im/guides/homebrew-mdm-deploy-mac-screenshot-app

## Bundle Identifier for MDM PPPC Profiles

- Direct / Homebrew / Mac App Store bundle ID: `im.snapapp.mac`
- Zero cloud uploads: captures, solid-black PII redaction, and Apple Vision OCR stay 100% local on the Mac.
