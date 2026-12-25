# SnapApp Redaction Leak Check (Zero-Dependency Local CLI)

100% local Node.js (18+) CLI scanner that audits PNG, JPEG, WebP screenshots, and PDFs for hidden redaction leaks before January 2027 SOC 2, ISO 27001, HIPAA, GDPR, HR, legal, finance, or customer-support handoffs. Zero dependencies, zero network calls.

- **Interactive zero-upload browser scanner (with 1-click clean stripped PNG export):** [snapapp.im/tools/redaction-leak-check](https://snapapp.im/tools/redaction-leak-check?utm_source=github&utm_medium=readme&utm_campaign=redaction-leak-check)
- **Regulated-Teams Redaction & SOP Hub:** [snapapp.im/compliance-screenshots](https://snapapp.im/compliance-screenshots?utm_source=github&utm_medium=readme&utm_campaign=redaction-leak-check)
- **IT Security Architecture & 1-Click Vendor Review PDF:** [snapapp.im/security](https://snapapp.im/security?utm_source=github&utm_medium=readme&utm_campaign=redaction-leak-check)

## What it detects

1. **Black boxes drawn over live PDF text:** Scans plain and `/FlateDecode` PDF content streams for filled rectangles (`re f`) and unflattened annotations (`/Redact`, `/Square`, `/Highlight`, `/Ink`) sitting above live selectable `Tj`/`TJ` text.
2. **Acropalypse-class trailing bytes (CVE-2023-21036):** Detects extra bytes past PNG `IEND`, JPEG `EOI` (`0xFF 0xD9`), or WebP `RIFF` container size.
3. **Hidden metadata headers:** Flags PNG `tEXt`/`iTXt`/`zTXt`/`eXIf`, JPEG EXIF/GPS/XMP/COM, WebP EXIF/XMP, and PDF `/Author`/`/Creator`/`/Producer`/`/Title`.

## Usage

```bash
curl -sLO https://raw.githubusercontent.com/founden-bot/snapapp/main/tools/redaction-leak-check/redaction-leak-check.mjs
node redaction-leak-check.mjs ./audit-evidence-2027/

# JSON output + exit code 2 on high-risk leaks (for CI or pre-upload gates)
node redaction-leak-check.mjs ./audit-evidence-2027/ --json --fail-on-high
```

MIT License, maintained by O-mega Enterprise, Inc. (SnapApp).
