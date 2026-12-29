# Check an Outlook export before importing it into Apple Mail

If a handover contains several years of mail, start with one small folder. Record how many items you expect to move before searching for a receipt or narrowing the list to messages with attachments. Otherwise the CSV index and the exported mailbox can agree perfectly and both be missing the same messages.

These steps use SnapApp's browser readers. Work on a copy you have permission to use. The files are processed on your device. Keep your index as private as the archive. It contains addresses and message previews.

## Pick the right file

| What you have | What to do on a Mac |
| --- | --- |
| [Outlook archive (.pst)](https://snapapp.im/open-pst-file?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | Search for one message, or select a folder and export it as mbox. |
| [Offline copy (.ost)](https://snapapp.im/open-ost-file?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | Check what was saved on the computer. Mail absent from this copy needs the original account or a separate export. |
| [Saved message (.msg) or template (.oft)](https://snapapp.im/open-msg-file?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | Preview one message. Use **Save as EML (Apple Mail)** to keep a mail file. A template's interactive form will not transfer. |
| [winmail.dat](https://snapapp.im/open-winmail-dat?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | Look under **Attachments** and download the file you need. No mailbox import is required. |

## Check a PST or OST export with the built-in samples

1. Open the PST reader above and select **Try sample .pst**. Choose **All folders**, clear the search and leave **Has attachments** off. The sample contains seven items. On a real archive, check the intended count against the source folder where possible.
2. Select **Export CSV index**. Keep it as `before.csv`. Then switch **Has attachments** on, select **Export Apple Mail (.mbox)** and save the result as `filtered.mbox`.
3. Select **Clear**. Confirm that seven items are visible again and export a second time as `all.mbox`. For separate mailboxes, select and export each folder separately.
4. Save [check_export.py](./check_export.py) alongside the finished files. It uses Python 3's [mailbox](https://docs.python.org/3/library/mailbox.html#mailbox.mbox) and CSV readers and prints only counts. Run it on copies of the downloads with no other program writing to them.

```sh
python3 check_export.py before.csv filtered.mbox --expected 7
# CSV=7 mbox=1 expected=7 check selection

python3 check_export.py before.csv all.mbox --expected 7
# CSV=7 mbox=7 expected=7 counts agree
```

With the filter on, a freshly saved CSV also has one row. The independent count supplied by `--expected 7` catches that case. Replace seven with your own count for each folder. If you omit the option, the checker compares only the two exports. Exit code 0 means equal positive counts, 1 means an empty export or a mismatch, and 2 means an input error.

In our December 29, 2026 Chrome test, the unfiltered PST sample gave **7 rows and 7 mbox records**, the filtered sample gave **1 and 1**, and clearing the filter restored the original mailbox byte for byte. **Try sample .ost** gave 18 rows and 18 records.

## Before you retire an old computer

The reader loads up to 5,000 items per archive. If the reader says it skipped items, ask for smaller exports before moving on. A matching count cannot tell you whether the cached copy was complete, duplicates replaced missing mail, or attachments survived. This checks exported records only. Schedule and contact data need separate checks.

In Mail on the Mac choose **File > Import Mailboxes > Files in mbox format** and locate the folder with your export. See [Apple's import instructions](https://support.apple.com/guide/mail/import-or-export-mailboxes-mlhlp1030/mac). Check an old message, a recent one and an attachment against the original. Keep the original until the result has been checked.

The script and samples cost nothing. Viewing, searching and saving individual attachments are free. The first three distinct PST or OST archives in that browser include mbox export. For more archives, choose **Get Pro** in the reader and keep the original tab open. [Website Pro Lifetime](https://snapapp.im/pricing?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) is US$9.99 once for eligible first purchases through December 31, 2026, 11:59 pm Pacific, then US$19.99. Pro removes the export quota. The same per-archive loading limit applies.

## Readers in other languages

| Language | Archives | Messages and attachments |
| --- | --- | --- |
| Deutsch | [PST / OST](https://snapapp.im/de/pst-datei-oeffnen?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | [MSG / OFT / winmail.dat](https://snapapp.im/de/msg-datei-oeffnen?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) |
| Français | [PST / OST](https://snapapp.im/fr/ouvrir-fichier-pst?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | [MSG / OFT / winmail.dat](https://snapapp.im/fr/ouvrir-fichier-msg?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) |
| Español | [PST / OST](https://snapapp.im/es/abrir-archivo-pst?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | [MSG / OFT / winmail.dat](https://snapapp.im/es/abrir-archivo-msg?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) |
| Nederlands | [PST / OST](https://snapapp.im/nl/pst-bestand-openen?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | [MSG / OFT / winmail.dat](https://snapapp.im/nl/msg-bestand-openen?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) |
| 日本語 | [PST / OST](https://snapapp.im/ja/pst-file?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | [MSG / OFT / winmail.dat](https://snapapp.im/ja/msg-file?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) |
| Italiano | [PST / OST](https://snapapp.im/it/aprire-file-pst?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | [MSG / OFT / winmail.dat](https://snapapp.im/it/aprire-file-msg?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) |
| Polski | [PST / OST](https://snapapp.im/pl/otworz-plik-pst?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | [MSG / OFT / winmail.dat](https://snapapp.im/pl/otworz-plik-msg?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) |
| Português (Brasil) | [PST / OST](https://snapapp.im/pt-br/abrir-arquivo-pst?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) | [MSG / OFT / winmail.dat](https://snapapp.im/pt-br/abrir-arquivo-msg?utm_source=github&utm_medium=guide&utm_campaign=outlook-handoff-2026) |
