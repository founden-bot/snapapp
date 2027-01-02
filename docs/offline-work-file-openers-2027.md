# 2027 Offline Browser File Openers Benchmark Reference (Zero Uploads)

All 25 browser openers at [snapapp.im/tools](https://snapapp.im/tools) run 100% client-side in pure TypeScript / WebAssembly on Mac, Windows, iPad, and iPhone. No file ever touches a server, making every opener safe for NDA bid schedules, proprietary CAD/BIM models, IRB/HIPAA/GDPR survey datasets, supplier EDI invoices, Q4 bank statements, and incident PCAP/HAR traces.

## Benchmark Summary Table

| Format Category | Extensions | Opener URL | Verified Assertions / Cases | Runtime | Local Exports |
| --- | --- | --- | --- | --- | --- |
| Primavera P6 & MS Project | `.xer`, `.xml` (MSPDI), `.mpx` | [snapapp.im/open-xer-file](https://snapapp.im/open-xer-file) | 40 / 40 passed | 41.29 ms | 5-sheet Excel (`.xlsx`), Gantt PDF, CSV, JSON, ZIP |
| IFC BIM Models | `.ifc` (IFC2X3, IFC4, IFC4X3) | [snapapp.im/open-ifc-file](https://snapapp.im/open-ifc-file) | 36 / 36 passed | 135.81 ms | 5-sheet BOQ/QTO Excel (`.xlsx`), BIM PDF, CSV, JSON |
| STEP 3D CAD | `.step`, `.stp` (AP203/214/242) | [snapapp.im/open-step-file](https://snapapp.im/open-step-file) | 25 / 25 passed | 13.11 ms | 5-sheet BOM Excel (`.xlsx`), 3-view Blueprint PDF, CSV, JSON |
| SPSS & Stata Datasets | `.sav` (`$FL2`), `.dta` (113-119) | [snapapp.im/open-spss-sav-file](https://snapapp.im/open-spss-sav-file) | 40 / 40 passed | 17.85 ms | 5-sheet Excel (`.xlsx`), Stats Report PDF, CSV, JSON |
| Apache Parquet | `.parquet` (Snappy/Gzip/Zstd) | [snapapp.im/open-parquet-file](https://snapapp.im/open-parquet-file) | Schema + filter verified | Client-side | Excel (`.xlsx`), CSV, JSON |
| SQLite Databases | `.sqlite`, `.sqlite3`, `.db` | [snapapp.im/open-sqlite-file](https://snapapp.im/open-sqlite-file) | Read-only SQL + schema | Client-side | Excel (`.xlsx`), CSV, JSON, SQL dump |
| EDI X12 & UN/EDIFACT | `.edi`, `.x12`, `.edifact` | [snapapp.im/open-edi-file](https://snapapp.im/open-edi-file) | 36 / 36 passed | 77.63 ms | Multi-sheet Excel (`.xlsx`), PDF, CSV, JSON |
| Bank Statements | `.ofx`, `.qfx`, `.qbo`, `.mt940`, CAMT.053 | [snapapp.im/open-ofx-file](https://snapapp.im/open-ofx-file) | Reconciliation + categories | Client-side | Clean Excel (`.xlsx`), CSV, QuickBooks-ready |
| Packet Captures & HAR | `.pcap`, `.pcapng`, `.har` | [snapapp.im/open-pcap-file](https://snapapp.im/open-pcap-file) | 36 / 36 passed | 68.61 ms | Redacted HAR (strips Cookies/Bearer), cURL, PDF, CSV |
| dBASE & ESRI Shapefiles | `.dbf`, `.shp`, `.zip` | [snapapp.im/open-dbf-file](https://snapapp.im/open-dbf-file) | 36 / 36 passed | 11.75 ms | GeoJSON, Excel (`.xlsx`), CSV, SVG/PNG map |
| MHT / MHTML & WebArchive | `.mht`, `.mhtml`, `.webarchive` | [snapapp.im/open-mht-file](https://snapapp.im/open-mht-file) | 36 / 36 passed | 15.16 ms | PDF, standalone HTML, text, assets ZIP |
| AutoCAD DXF | `.dxf` | [snapapp.im/open-dxf-file](https://snapapp.im/open-dxf-file) | Layer toggle + vector canvas | Client-side | Searchable PDF, SVG, PNG, layer CSV |
| Outlook Email Archives | `.pst`, `.ost`, `.msg`, `.olm`, `winmail.dat` | [snapapp.im/open-pst-file](https://snapapp.im/open-pst-file) | 61/61 MSG, full PST/OST | Client-side | Apple Mail `.eml`, PDF, HTML, attachments ZIP |
| Microsoft Access & Visio | `.mdb`, `.accdb`, `.vsd`, `.vsdx` | [snapapp.im/open-mdb-file](https://snapapp.im/open-mdb-file) | 52/52 Access, 46/46 Visio | Client-side | Excel (`.xlsx`), SQLite/SQL, SVG, PDF, `.pptx` |

## Security & Licensing

- **Zero server uploads**: Every parser operates exclusively on local `ArrayBuffer` memory in your browser tab.
- **CSV formula-injection safety**: Untrusted cells starting with `=`, `+`, `-`, or `@` are neutralized on export.
- **One-time Pro Lifetime license**: Viewing and basic exports are free across all 25 openers. One-time [SnapApp Pro Lifetime](https://snapapp.im/pricing) ($12.99 once with `SNAPAPP2027` through January 15, 2027; $19.99 regular) unlocks unlimited exports across all 25 browser openers plus the direct Mac and Windows desktop apps, with a 30-day full refund.
