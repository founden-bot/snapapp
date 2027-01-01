# Offline PDF Redaction Leak Benchmark (January 2027)

Reproducible, zero-dependency byte-level test showing why drawing black rectangles in **macOS Preview Markup**, Microsoft Word, or `pdf-lib` leaks 100% of underlying sensitive identifiers (SSNs, EINs, HIPAA MRNs, Medicare MBIs, German Steuer-ID, French NIR, Spanish DNI/NIE, Italian Codice Fiscale, Japanese My Number) plus `/Author` and XMP metadata, and how **destructive local flattening** verifies **0 surviving text streams and 0 metadata**.

- **Try Permanent Offline PDF Redaction (0 uploads, browser):** https://snapapp.im/tools/redact-pdf?utm_source=github&utm_medium=benchmark&utm_campaign=pdf2027
- **Compare Offline PDF Redaction vs Adobe Acrobat Pro ($239.88/yr):** https://snapapp.im/redact-pdf-offline?utm_source=github&utm_medium=benchmark&utm_campaign=pdf2027
- **Inspect Any Existing PDF or Screenshot for Leaks (Free, Local):** https://snapapp.im/tools/redaction-leak-check?utm_source=github&utm_medium=benchmark&utm_campaign=pdf2027
- **Full Mac Preview Byte-Level Guide (January 2027):** https://snapapp.im/blog/does-mac-preview-truly-redact-pdfs-tested-2027?utm_source=github&utm_medium=benchmark&utm_campaign=pdf2027
- **Self-Serve One-Time Pro Unlock (Solo & Team Packs, Stripe VAT/EIN Invoice):** https://snapapp.im/pricing?utm_source=github&utm_medium=benchmark&utm_campaign=pdf2027#buy

## Run the benchmark yourself (Node.js 18+, zero dependencies)

```bash
node verify-pdf-leaks.mjs
```

## Measured Byte-Level Results (2027-01-02)

Tested across 9 synthetic compliance identifiers (`US_SSN`, `US_EIN`, `HIPAA_MRN`, `MEDICARE_MBI`, `DE_STEUER_ID`, `FR_NIR`, `ES_DNI`, `IT_CODICE_FISCALE`, `JP_MY_NUMBER`) plus `/Author`, `/Creator`, `/Title`, and embedded XMP metadata:

| Fixture | Bytes | Surviving `Tj`/`TJ` Text Ops | Font Objects | Annotations | `/Info` Metadata Keys | XMP Present | Leaked PII (of 9) | 0-Leak Pass |
| --- | ---: | ---: | ---: | ---: | ---: | --- | ---: | --- |
| `overlay-black-box.pdf` (Preview Shape / `pdf-lib`) | 1,450 | 9 | 2 | 1 | 3 | Yes | **9 / 9** | FAIL |
| `partial-redact-meta.pdf` (Manual Box + Unstripped Meta) | 1,082 | 1 | 2 | 0 | 3 | Yes | **1 / 9** | FAIL |
| `flattened-zero-leak.pdf` (SnapApp Destructive Flattening) | 708 | **0** | **0** | **0** | **0** | **No** | **0 / 9** | **PASS** |

Raw machine-readable outputs: [`results-2027-01.json`](./results-2027-01.json) and [`results-2027-01.csv`](./results-2027-01.csv).

## 3-Year Cost Comparison (Verified January 2027)

| Tool | 100% Local (Zero Uploads) | Auto-PII (US / EU / JP) | Batch Multi-PDF ZIP | SHA-256 Audit Proof | 3-Year Cost (1 Seat) |
| --- | --- | --- | --- | --- | --- |
| **SnapApp Offline PDF Redactor** | Yes (browser + Mac/Win) | Yes (9+ checksum formats + bulk names) | Yes (Pro) | Yes (PDF + JSON) | **$12.99 once** (code `SNAPAPP2027` through Jan 15, reg. $19.99) |
| **Adobe Acrobat Pro (Annual)** | Desktop install | Search & redact | Action Wizard | No | **$719.64** ($239.88/yr; 50% early cancel fee; Acrobat Standard excludes redaction) |
| **Cloud PDF Sites (Smallpdf, iLovePDF, Sejda)** | **No (uploads files)** | Limited | Paid tiers | No | $252 to $432 |
| **macOS Preview (`Tools > Redact`)** | Yes (Mac only) | No | No | No | $0 (manual boxes only; `/Info` persists) |

- **Teams & Regulated Offices:** 5-Seat Team Lifetime ($51.35 once through Jan 15, regular $79) or Unlimited Org Lifetime ($194.35 once, regular $299) at https://snapapp.im/teams (saves 96% to 98% vs 5 Adobe Acrobat Pro for Teams seats at $1,439.40/yr).
- **Localized Compliance Editions (Zero Uploads):** [German DSGVO / Steuer-ID](https://snapapp.im/de/pdf-schwaerzen-offline) · [French RGPD / NIR](https://snapapp.im/fr/biffer-pdf-hors-ligne) · [Spanish RGPD / DNI-NIE](https://snapapp.im/es/censurar-pdf-sin-conexion) · [Italian GDPR / Codice Fiscale](https://snapapp.im/it/oscurare-pdf-offline) · [Japanese My Number](https://snapapp.im/ja/pdf-kuro-nuri-offline).
- **Embed in Your Own Web App:** [`pdf-redaction-editor`](https://www.npmjs.com/package/pdf-redaction-editor) (npm, plus Uppy, FilePond, Dropzone, Django, Streamlit, and Rails wrappers at https://snapapp.im/annotate/pdf).

## License

MIT
