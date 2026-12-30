# Reproducible Visual Bug Reports on macOS (GitHub, Linear & Jira)

A cropped PNG with "broken on Safari" forces teammates to ask five follow-up questions before they can reproduce the issue.

SnapApp packages the visual capture with the exact reproduction context a teammate needs, while keeping secrets permanently removed from pixels, metadata, and OCR text.

## What a Teammate Receives

Inspect a live, zero-login recipient view at **https://snapapp.im/s/demo-bug-report**:

- **Pin-linked reproduction steps**: Hover or click `Locate pin 1`, `2`, or `3` to highlight the exact location on the capture.
- **Structured repro brief**: Target URL / route (1-click copy), OS + browser + viewport/Retina scale, build/commit SHA, Actual vs Expected behavior, and a copyable Console/Error trace.
- **Tracker-ready Markdown switcher**: Copy formatted reproduction reports for **GitHub Issues/PRs**, **Linear**, or **Jira** (`h3.`, `{code}`, `#` lists).
- **Verified zero-leak PNGs**: Every exported PNG re-encodes raw RGBA pixels locally with zero `eXIf`, `tEXt`, `iTXt`, `tIME`, or trailing Acropalypse bytes.

## Browser Studio (Zero Install, Cmd+V)

Open **https://snapapp.im/pr-bug-screenshots**:

1. Paste any screenshot with `Cmd+V`.
2. Drag **Solid Redact** over staging tokens, customer emails, or account IDs (permanent flat fill) or **Safe Mosaic** (painted-new synthetic tiles).
3. Drop **Step 1-2-3** pins and write pin-linked reproduction steps alongside URL, viewport, build SHA, Expected vs Actual, and console output (with automatic token detection and 1-click secret scrubbing).
4. Export clean PNG + GitHub/Linear/Jira Markdown, or click **Share Link** to generate an unlisted `/s/<slug>` link. Save links to a [free SnapApp account](https://snapapp.im/login?mode=signup&source=bug-report&next=/app) to manage or revoke them from any Mac.

## Native Mac App (`Shift+Command+B`)

Install the Apple-notarized native Swift app:

```bash
brew tap founden-bot/tap && brew install --cask snapapp
```

- Press `Cmd+Shift+2` to capture hover states, modals, or DevTools without losing focus.
- Cover sensitive regions with **Solid Redact** (`B`) or painted-new **Blur/Pixelate** (`U`), stamp numbered steps (`N`) and callouts (`T`).
- Choose **Edit -> Copy Bug Report (Markdown)** (`Shift+Command+B`) to copy a structured Markdown bug report containing active app/window title, macOS version, pixel dimensions, permanent redaction count, pin-linked callouts, and only uncovered OCR text (`availableText`, excluding every region under Redact or Blur).
