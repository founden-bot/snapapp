"""Count records in a completed SnapApp CSV index and Apple Mail mbox export.

Only reads local files. Prints counts, never addresses or message content.
Exit 0 for equal positive counts, 1 for an empty or mismatched export,
2 for input errors. A match does not establish that the source was complete.
"""
import argparse
import csv
import mailbox
import sys
from contextlib import closing
from pathlib import Path


def compare(index, export, expected=None):
    with index.open(encoding="utf-8-sig", newline="") as stream:
        table = csv.DictReader(stream, strict=True)
        if not {"Folder", "Subject", "Attachments"}.issubset(table.fieldnames or []):
            raise ValueError("unexpected CSV")
        rows = 0
        for row in table:
            if None in row or None in row.values():
                raise ValueError("incomplete row")
            rows += 1
    with closing(mailbox.mbox(str(export), create=False)) as box:
        records = len(box)
    print("CSV={} mbox={}".format(rows, records), end="")
    if expected is not None:
        print(" expected={}".format(expected), end="")
    ok = rows > 0 and rows == records and (expected is None or expected == rows)
    print(" counts agree" if ok else " check selection")
    return 0 if ok else 1


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("index", type=Path, help="CSV saved before searching or filtering")
    parser.add_argument("export", type=Path, help="finished .mbox file")
    parser.add_argument("--expected", type=int, help="independent item count for the same selection")
    args = parser.parse_args()
    if args.expected is not None and args.expected < 0:
        parser.error("Expected count must be nonnegative.")
    try:
        return compare(args.index, args.export, args.expected)
    except (OSError, ValueError, csv.Error, mailbox.Error):
        print("Check both paths, file access and the CSV format.", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
