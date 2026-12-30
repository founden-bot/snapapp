#!/usr/bin/env node
/**
 * redaction-leak-check: 100% local, zero-dependency CLI scanner for PNG, JPEG, WebP, and PDF files.
 * Catches redaction leaks before January 2027 SOC 2, ISO 27001, HIPAA, GDPR, HR, legal, finance,
 * and customer-support handoffs without uploading a single byte:
 *  - PDF: filled black rectangles over live selectable text (plain + FlateDecode streams),
 *    unflattened /Redact, /Square, /Highlight, /Ink annotations, and /Author /Creator /Producer headers.
 *  - PNG: trailing bytes past IEND (Acropalypse / CVE-2023-21036), tEXt/iTXt/zTXt, eXIf, iCCP, tIME.
 *  - JPEG: trailing bytes past EOI (0xFF 0xD9), EXIF/GPS/XMP, COM comments, ICC profiles.
 *  - WebP: trailing bytes past RIFF size, EXIF, XMP, ICCP chunks.
 *
 * Interactive zero-upload web inspector: https://snapapp.im/tools/redaction-leak-check
 * Local-first Mac & Windows redaction for regulated teams: https://snapapp.im/compliance-screenshots
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const PNG_SIG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const SUPPORTED_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".pdf"]);

function readU32BE(b, o) {
  return ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
}
function readU32LE(b, o) {
  return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
}
function readU16BE(b, o) {
  return (b[o] << 8) | b[o + 1];
}
function ascii(b, start, end) {
  return Buffer.from(b.subarray(start, Math.min(end, b.length))).toString("latin1");
}
function utf8(b) {
  return Buffer.from(b).toString("utf8");
}
function cleanSnippet(raw, maxLen = 120) {
  const s = raw.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]+/g, " ").replace(/\s+/g, " ").trim();
  return s.length > maxLen ? `${s.slice(0, maxLen)}...` : s;
}

function detectKind(bytes, fileName) {
  if (bytes.length >= 8 && PNG_SIG.every((v, i) => bytes[i] === v)) return "png";
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpeg";
  if (bytes.length >= 12 && ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") return "webp";
  if (ascii(bytes, 0, Math.min(1024, bytes.length)).includes("%PDF-")) return "pdf";
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".png")) return "png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "jpeg";
  if (lower.endsWith(".webp")) return "webp";
  if (lower.endsWith(".pdf")) return "pdf";
  return "unknown";
}

const EXIF_TAG_NAMES = {
  0x010f: "Make", 0x0110: "Model", 0x0112: "Orientation", 0x011a: "XResolution",
  0x011b: "YResolution", 0x0128: "ResolutionUnit", 0x0131: "Software", 0x0132: "DateTime",
  0x013b: "Artist", 0x8298: "Copyright", 0x8769: "ExifIFDPointer", 0x8825: "GPSInfoIFDPointer",
  0x9000: "ExifVersion", 0x9003: "DateTimeOriginal", 0x9004: "DateTimeDigitized",
  0x9286: "UserComment", 0xa001: "ColorSpace", 0xa002: "PixelXDimension", 0xa003: "PixelYDimension",
  0xa430: "CameraOwnerName", 0xa431: "BodySerialNumber",
};
const BENIGN_DIMENSION_EXIF_TAGS = new Set([
  "ExifIFDPointer", "PixelXDimension", "PixelYDimension", "Orientation",
  "XResolution", "YResolution", "ResolutionUnit", "ColorSpace",
]);

function parseTiffExifBlock(data) {
  const fallback = { valid: false, hasGps: false, dimensionOnly: false, privacySamples: [] };
  if (data.length < 8) return fallback;
  const le = data[0] === 0x49 && data[1] === 0x49;
  const be = data[0] === 0x4d && data[1] === 0x4d;
  if (!le && !be) return fallback;
  const u16 = (o) => (le ? data[o] | (data[o + 1] << 8) : (data[o] << 8) | data[o + 1]);
  const u32 = (o) => (le ? data[o] | (data[o + 1] << 8) | (data[o + 2] << 16) | (data[o + 3] << 24) : (data[o] << 24) | (data[o + 1] << 16) | (data[o + 2] << 8) | data[o + 3]) >>> 0;
  if (u16(2) !== 42) return fallback;
  const sizes = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
  const privacySamples = [];
  let hasGps = false, totalTags = 0;
  const readIfd = (offset, ns) => {
    if (offset < 8 || offset + 2 > data.length) return;
    const count = Math.min(u16(offset), 128);
    let pos = offset + 2;
    for (let i = 0; i < count; i++) {
      if (pos + 12 > data.length) break;
      const tagId = u16(pos), dtype = u16(pos + 2), dcount = u32(pos + 4), valPos = pos + 8;
      pos += 12; totalTags++;
      const byteLen = (sizes[dtype] ?? 1) * dcount;
      const slice = byteLen <= 4 ? data.subarray(valPos, Math.min(valPos + byteLen, data.length)) : (() => { const off = u32(valPos); return off + byteLen <= data.length ? data.subarray(off, off + byteLen) : new Uint8Array(0); })();
      const name = ns === "GPS" ? `GPS_0x${tagId.toString(16).padStart(4, "0")}` : (EXIF_TAG_NAMES[tagId] ?? `Tag_0x${tagId.toString(16).padStart(4, "0")}`);
      if (ns === "IFD0" && tagId === 0x8769 && slice.length === 4) { readIfd(u32(valPos), "ExifIFD"); continue; }
      if (ns === "IFD0" && tagId === 0x8825 && slice.length === 4) { hasGps = true; privacySamples.push("GPSInfo metadata block present"); readIfd(u32(valPos), "GPS"); continue; }
      if (ns === "GPS") { hasGps = true; continue; }
      if (!BENIGN_DIMENSION_EXIF_TAGS.has(name)) {
        const valStr = dtype === 2 ? cleanSnippet(ascii(slice, 0, slice.length).replace(/\0+$/g, ""), 100) : "";
        privacySamples.push(valStr ? `${name}: ${valStr}` : name);
      }
    }
  };
  readIfd(u32(4), "IFD0");
  return { valid: totalTags > 0, hasGps, dimensionOnly: totalTags > 0 && !hasGps && privacySamples.length === 0, privacySamples };
}

function inspectPng(bytes) {
  const findings = [];
  const textEntries = [];
  let exifBytes = 0;
  let exifHasGps = false;
  let exifDimensionOnly = true;
  const exifPrivacySamples = [];
  let iccpName = null;
  let timeFound = false;
  let iendEnd = -1;

  let offset = 8;
  while (offset + 12 <= bytes.length) {
    const len = readU32BE(bytes, offset);
    const type = ascii(bytes, offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + len;
    const chunkEnd = dataEnd + 4;
    if (chunkEnd > bytes.length) break;

    if (type === "tEXt") {
      const slice = bytes.subarray(dataStart, dataEnd);
      const nul = slice.indexOf(0);
      if (nul > 0) textEntries.push(`${cleanSnippet(ascii(slice, 0, nul), 40)}: ${cleanSnippet(ascii(slice, nul + 1, slice.length), 120)}`);
    } else if (type === "iTXt") {
      const slice = bytes.subarray(dataStart, dataEnd);
      const nul = slice.indexOf(0);
      if (nul > 0) textEntries.push(`${cleanSnippet(ascii(slice, 0, nul), 40)} (iTXt, ${len} bytes)`);
    } else if (type === "zTXt") {
      const slice = bytes.subarray(dataStart, dataEnd);
      const nul = slice.indexOf(0);
      textEntries.push(`${nul > 0 ? cleanSnippet(ascii(slice, 0, nul), 40) : "zTXt"} (compressed, ${len} bytes)`);
    } else if (type === "eXIf") {
      exifBytes += len;
      const parsed = parseTiffExifBlock(bytes.subarray(dataStart, dataEnd));
      if (!parsed.valid || !parsed.dimensionOnly) exifDimensionOnly = false;
      if (parsed.hasGps) exifHasGps = true;
      for (const s of parsed.privacySamples) if (!exifPrivacySamples.includes(s)) exifPrivacySamples.push(s);
    } else if (type === "iCCP") {
      const slice = bytes.subarray(dataStart, Math.min(dataEnd, dataStart + 80));
      const nul = slice.indexOf(0);
      iccpName = nul > 0 ? cleanSnippet(ascii(slice, 0, nul), 60) : "Embedded ICC profile";
    } else if (type === "tIME") {
      timeFound = true;
    } else if (type === "IEND") {
      iendEnd = chunkEnd;
      break;
    }
    offset = chunkEnd;
  }

  if (iendEnd > 0 && bytes.length > iendEnd) {
    const trailing = bytes.length - iendEnd;
    findings.push({
      id: "png-trailing-bytes",
      severity: "high",
      title: `${trailing} hidden trailing bytes after PNG IEND (Acropalypse class / CVE-2023-21036)`,
      bytes: trailing,
    });
  }
  if (textEntries.length > 0) {
    findings.push({
      id: "png-text-metadata",
      severity: "medium",
      title: `${textEntries.length} embedded PNG text metadata chunk(s)`,
      samples: textEntries.slice(0, 6),
    });
  }
  if (exifBytes > 0 && !exifDimensionOnly) {
    if (exifHasGps) {
      findings.push({ id: "png-exif-gps", severity: "high", title: `Embedded PNG EXIF with GPS metadata (${exifBytes} bytes)`, samples: exifPrivacySamples.slice(0, 6) });
    } else {
      findings.push({ id: "png-exif", severity: "medium", title: `Embedded PNG EXIF metadata (${exifBytes} bytes)`, samples: exifPrivacySamples.slice(0, 6) });
    }
  }
  if (iccpName) {
    findings.push({ id: "png-iccp", severity: "info", title: `Embedded ICC color profile (${iccpName})` });
  }
  if (timeFound) {
    findings.push({ id: "png-time", severity: "info", title: "Embedded PNG modification timestamp (tIME)" });
  }
  return findings;
}

function inspectJpeg(bytes) {
  const findings = [];
  let hasGps = false;
  let hasExif = false;
  let hasXmp = false;
  let comments = 0;
  let eoiEnd = -1;

  let offset = 2;
  while (offset + 2 <= bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset++;
      continue;
    }
    while (offset < bytes.length && bytes[offset] === 0xff) offset++;
    if (offset >= bytes.length) break;
    const marker = bytes[offset++];
    if (marker === 0xd9) {
      eoiEnd = offset;
      break;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) continue;
    if (offset + 2 > bytes.length) break;
    const segLen = readU16BE(bytes, offset);
    if (segLen < 2 || offset + segLen > bytes.length) break;
    const segData = bytes.subarray(offset + 2, offset + segLen);
    if (marker === 0xe1) {
      const head = ascii(segData, 0, Math.min(32, segData.length));
      if (head.startsWith("Exif")) {
        hasExif = true;
        if (ascii(segData, 0, segData.length).includes("GPS")) hasGps = true;
      } else if (head.includes("http://ns.adobe.com/xap/")) {
        hasXmp = true;
      }
    } else if (marker === 0xfe) {
      comments++;
    }
    offset += segLen;
    if (marker === 0xda) {
      while (offset + 1 < bytes.length) {
        if (bytes[offset] === 0xff) {
          const next = bytes[offset + 1];
          if (next === 0x00 || (next >= 0xd0 && next <= 0xd7)) {
            offset += 2;
            continue;
          }
          if (next === 0xff) {
            offset++;
            continue;
          }
          break;
        }
        offset++;
      }
    }
  }

  if (eoiEnd > 0 && bytes.length > eoiEnd) {
    const trailing = bytes.length - eoiEnd;
    findings.push({
      id: "jpeg-trailing-bytes",
      severity: "high",
      title: `${trailing} hidden trailing bytes after JPEG EOI (0xFF 0xD9)`,
      bytes: trailing,
    });
  }
  if (hasGps) findings.push({ id: "jpeg-gps", severity: "high", title: "GPS markers present in JPEG EXIF" });
  if (hasExif || hasXmp) findings.push({ id: "jpeg-exif-xmp", severity: "medium", title: "Embedded JPEG EXIF / XMP metadata" });
  if (comments > 0) findings.push({ id: "jpeg-com", severity: "medium", title: `${comments} embedded JPEG comment segment(s)` });
  return findings;
}

function inspectWebp(bytes) {
  const findings = [];
  if (bytes.length < 12) return findings;
  const riffSize = readU32LE(bytes, 4) + 8;
  let offset = 12;
  let exif = 0;
  let xmp = 0;
  while (offset + 8 <= Math.min(bytes.length, riffSize)) {
    const fourcc = ascii(bytes, offset, offset + 4);
    const size = readU32LE(bytes, offset + 4);
    if (fourcc === "EXIF") exif += size;
    if (fourcc === "XMP ") xmp += size;
    offset += 8 + size + (size % 2);
  }
  if (bytes.length > riffSize + 1) {
    findings.push({ id: "webp-trailing-bytes", severity: "high", title: `${bytes.length - riffSize} trailing bytes past WebP RIFF size` });
  }
  if (exif > 0) findings.push({ id: "webp-exif", severity: "medium", title: `Embedded WebP EXIF (${exif} bytes)` });
  if (xmp > 0) findings.push({ id: "webp-xmp", severity: "medium", title: `Embedded WebP XMP (${xmp} bytes)` });
  return findings;
}

function inflateSafe(slice) {
  try {
    return zlib.inflateSync(slice);
  } catch {
    try {
      return zlib.inflateRawSync(slice);
    } catch {
      return null;
    }
  }
}

function unescapePdfLiteral(s) {
  return s.replace(/\\([()\\])/g, "$1").replace(/\\n/g, " ").replace(/\\r/g, " ").replace(/\\t/g, " ");
}

function extractPdfTextTokens(streamText) {
  const out = [];
  for (const m of streamText.matchAll(/\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*Tj\b/g)) {
    const t = cleanSnippet(unescapePdfLiteral(m[1]), 120);
    if (t.length >= 2) out.push(t);
  }
  for (const m of streamText.matchAll(/\[([\s\S]{1,1200}?)\]\s*TJ\b/g)) {
    const parts = [];
    for (const p of m[1].matchAll(/\(([^()\\]*(?:\\.[^()\\]*)*)\)/g)) parts.push(unescapePdfLiteral(p[1]));
    const joined = cleanSnippet(parts.join(""), 120);
    if (joined.length >= 2) out.push(joined);
  }
  return out;
}

function inspectPdf(bytes) {
  const findings = [];
  const raw = ascii(bytes, 0, Math.min(bytes.length, 4_000_000));

  const metaSamples = [];
  for (const key of ["Author", "Creator", "Producer", "Title", "Subject", "Keywords"]) {
    const m = raw.match(new RegExp(`/${key}\\s*\\(([^()\\\\]*(?:\\\\.[^()\\\\]*)*)\\)`));
    if (m) {
      const val = cleanSnippet(unescapePdfLiteral(m[1]), 100);
      if (val) metaSamples.push(`${key}: ${val}`);
    }
  }

  const annotTypes = new Set();
  for (const m of raw.matchAll(/\/Subtype\s*\/(Redact|Square|Highlight|Ink|FreeText|StrikeOut|Polygon)\b/g)) {
    annotTypes.add(m[1]);
  }

  let streamsWithRectAndText = 0;
  const liveTexts = [];
  const streamRe = /<<([\s\S]{0,600}?)>>\s*stream\r?\n/g;
  let match;
  let scanned = 0;
  while ((match = streamRe.exec(raw)) !== null && scanned < 40) {
    const dict = match[1];
    const startIdx = match.index + match[0].length;
    const endIdx = raw.indexOf("endstream", startIdx);
    if (endIdx < 0 || endIdx - startIdx > 512_000) continue;
    scanned++;
    let contentStr = "";
    if (/\/Filter\s*(?:\[\s*)?\/FlateDecode\b/.test(dict)) {
      const inflated = inflateSafe(bytes.subarray(startIdx, endIdx));
      if (inflated) contentStr = inflated.toString("latin1");
    } else if (!/\/Filter\b/.test(dict)) {
      contentStr = raw.slice(startIdx, endIdx);
    }
    if (!contentStr) continue;
    const rects = contentStr.match(/\bre\s+(?:f\*?|B\*?|F)\b/g);
    const texts = extractPdfTextTokens(contentStr);
    if (rects && rects.length > 0 && texts.length > 0) {
      streamsWithRectAndText++;
      for (const t of texts) if (liveTexts.length < 6 && !liveTexts.includes(t)) liveTexts.push(t);
    } else if (annotTypes.size > 0 && texts.length > 0) {
      for (const t of texts) if (liveTexts.length < 6 && !liveTexts.includes(t)) liveTexts.push(t);
    }
  }

  if (streamsWithRectAndText > 0 || (annotTypes.size > 0 && liveTexts.length > 0)) {
    findings.push({
      id: "pdf-unflattened-redaction",
      severity: "high",
      title: "Filled boxes or overlay annotations sit over selectable PDF text",
      samples: liveTexts,
    });
  }
  if (annotTypes.size > 0) {
    findings.push({
      id: "pdf-annotations",
      severity: "high",
      title: `Unflattened PDF annotations (${[...annotTypes].join(", ")})`,
    });
  }
  if (metaSamples.length > 0) {
    findings.push({
      id: "pdf-metadata",
      severity: "medium",
      title: `${metaSamples.length} embedded PDF document metadata field(s)`,
      samples: metaSamples,
    });
  }
  return findings;
}

export function inspectFile(filePath) {
  const bytes = new Uint8Array(fs.readFileSync(filePath));
  const kind = detectKind(bytes, filePath);
  let findings = [];
  if (kind === "png") findings = inspectPng(bytes);
  else if (kind === "jpeg") findings = inspectJpeg(bytes);
  else if (kind === "webp") findings = inspectWebp(bytes);
  else if (kind === "pdf") findings = inspectPdf(bytes);
  const overall = findings.some((f) => f.severity === "high")
    ? "high"
    : findings.some((f) => f.severity === "medium")
      ? "medium"
      : findings.length > 0
        ? "info"
        : "clean";
  return { file: filePath, kind, bytes: bytes.length, overall, findings };
}

function collectFiles(targets) {
  const out = [];
  for (const target of targets) {
    const stat = fs.statSync(target);
    if (stat.isFile()) {
      out.push(target);
    } else if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
        if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
        const full = path.join(target, entry.name);
        if (entry.isDirectory()) out.push(...collectFiles([full]));
        else if (SUPPORTED_EXT.has(path.extname(entry.name).toLowerCase())) out.push(full);
      }
    }
  }
  return out;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    console.log("Usage: redaction-leak-check <file-or-dir...> [--json] [--fail-on-high] [--fail-on-medium]");
    console.log("100% local zero-dependency scanner for PNG, JPEG, WebP & PDF redaction leaks.");
    console.log("Browser version (with clean PNG stripping): https://snapapp.im/tools/redaction-leak-check");
    process.exit(0);
  }
  const jsonMode = args.includes("--json");
  const failHigh = args.includes("--fail-on-high");
  const failMed = args.includes("--fail-on-medium");
  const targets = args.filter((a) => !a.startsWith("--"));
  const files = collectFiles(targets);
  const reports = files.map(inspectFile);

  if (jsonMode) {
    console.log(JSON.stringify({ scanned: reports.length, reports }, null, 2));
  } else {
    for (const r of reports) {
      const tag = r.overall.toUpperCase().padEnd(6);
      console.log(`[${tag}] ${r.file} (${r.kind.toUpperCase()}, ${r.bytes} bytes)`);
      for (const f of r.findings) {
        console.log(`  - (${f.severity}) ${f.title}`);
        if (f.samples?.length) console.log(`    samples: ${f.samples.slice(0, 3).join(" | ")}`);
      }
    }
    const highCount = reports.filter((r) => r.overall === "high").length;
    const medCount = reports.filter((r) => r.overall === "medium").length;
    console.log(`\nScanned ${reports.length} file(s): ${highCount} high-risk, ${medCount} metadata-warning.`);
  }

  const hasHigh = reports.some((r) => r.overall === "high");
  const hasMed = reports.some((r) => r.overall === "medium");
  if ((failHigh && hasHigh) || (failMed && (hasHigh || hasMed))) process.exit(2);
}

main();
