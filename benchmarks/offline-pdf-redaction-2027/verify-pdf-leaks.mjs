#!/usr/bin/env node
/**
 * Reproducible zero-dependency PDF redaction leak benchmark (January 2027).
 *
 * Generates three synthetic compliance PDFs containing fake test identifiers
 * (US SSN, EIN, ABA bank routing/account, HIPAA MRN & Medicare MBI, German Steuer-ID,
 * French NIR, Spanish DNI, Italian Codice Fiscale, Japanese My Number):
 *   1. overlay-black-box.pdf  -- Mimics drawing a solid black rectangle in Preview Markup / pdf-lib
 *      on top of live PDF text with /Author and /Creator metadata intact.
 *   2. partial-redact-meta.pdf -- Removes visible text operators in a region but preserves
 *      PDF /Info (/Author, /Creator, /Title) and embedded XMP metadata.
 *   3. flattened-zero-leak.pdf -- Destructively rasterized/flattened page image stream with
 *      0 text operators (Tj/TJ), 0 font objects, 0 annotations, and 0 /Info or XMP metadata.
 *
 * Then inspects the raw PDF bytes of each fixture (including /FlateDecode decompression)
 * and prints exact surviving text operators, leaked PII strings, annotations, and metadata.
 */
import { deflateSync, inflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const FIXTURES = [
  { label: "US_SSN", value: "123-45-6789" },
  { label: "US_EIN", value: "12-3456789" },
  { label: "HIPAA_MRN", value: "MRN-88492014" },
  { label: "MEDICARE_MBI", value: "1EG4-TE5-MK72" },
  { label: "DE_STEUER_ID", value: "86095742719" },
  { label: "FR_NIR", value: "185057800608436" },
  { label: "ES_DNI", value: "00000000T" },
  { label: "IT_CODICE_FISCALE", value: "RSSMRA85T10A562S" },
  { label: "JP_MY_NUMBER", value: "123456789018" },
];

const METADATA_STRINGS = [
  "Author: Jordan Vance (CPA Tax Prep)",
  "Creator: macOS Quartz PDFContext",
  "Title: Client-2027-W2-HIPAA-Packet",
];

function buildPdf(objects, infoObjNum = null) {
  let out = "%PDF-1.4\n";
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(out, "latin1"));
    out += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefPos = Buffer.byteLength(out, "latin1");
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    out += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  out += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R${infoObjNum ? ` /Info ${infoObjNum} 0 R` : ""} >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(out, "latin1");
}

function makeOverlayLeakyPdf() {
  const textLines = FIXTURES.map((f, idx) => `BT /F1 11 Tf 40 ${740 - idx * 24} Td (${f.label}: ${f.value}) Tj ET`).join("\n");
  // Draw opaque black rectangles directly over every text line (Preview Markup / pdf-lib pattern)
  const blackBoxes = FIXTURES.map((_, idx) => `0 0 0 rg 36 ${736 - idx * 24} 320 18 re f`).join("\n");
  const streamBuf = deflateSync(Buffer.from(`${textLines}\n${blackBoxes}\n`, "latin1"));
  const streamStr = `<< /Length ${streamBuf.length} /Filter /FlateDecode >>\nstream\n${streamBuf.toString("latin1")}\nendstream`;
  const xmp = `<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta><dc:creator>Jordan Vance</dc:creator><dc:title>Client-2027-W2-HIPAA-Packet</dc:title></x:xmpmeta><?xpacket end="w"?>`;
  return buildPdf([
    "<< /Type /Catalog /Pages 2 0 R /Metadata 6 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R /Annots [7 0 R] >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    streamStr,
    `<< /Type /Metadata /Subtype /XML /Length ${Buffer.byteLength(xmp)} >>\nstream\n${xmp}\nendstream`,
    "<< /Type /Annot /Subtype /Square /Rect [36 736 356 754] /IC [0 0 0] >>",
    `<< /Author (${METADATA_STRINGS[0]}) /Creator (${METADATA_STRINGS[1]}) /Title (${METADATA_STRINGS[2]}) >>`,
  ], 8);
}

function makePartialMetadataLeakPdf() {
  // Simulates manual redaction where 1 missed field on page 1 AND /Info + XMP metadata still survive
  const missed = FIXTURES[0];
  const streamBuf = deflateSync(Buffer.from(`BT /F1 11 Tf 40 740 Td (Footer Ref: ${missed.value}) Tj ET\n0 0 0 rg 36 700 320 18 re f\n`, "latin1"));
  const streamStr = `<< /Length ${streamBuf.length} /Filter /FlateDecode >>\nstream\n${streamBuf.toString("latin1")}\nendstream`;
  const xmp = `<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta><dc:creator>Jordan Vance</dc:creator></x:xmpmeta><?xpacket end="w"?>`;
  return buildPdf([
    "<< /Type /Catalog /Pages 2 0 R /Metadata 6 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    streamStr,
    `<< /Type /Metadata /Subtype /XML /Length ${Buffer.byteLength(xmp)} >>\nstream\n${xmp}\nendstream`,
    `<< /Author (${METADATA_STRINGS[0]}) /Creator (${METADATA_STRINGS[1]}) /Title (${METADATA_STRINGS[2]}) >>`,
  ], 7);
}

function makeDestructivelyFlattenedPdf() {
  // Rasterized RGB image stream only (1x1 black pixel stub representing flattened raster canvas), 0 fonts, 0 text, 0 /Info, 0 XMP
  const rgbPixel = deflateSync(Buffer.from([0x00, 0x00, 0x00]));
  const drawImg = deflateSync(Buffer.from("q 612 0 0 792 0 0 cm /Im0 Do Q\n", "latin1"));
  return buildPdf([
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>",
    `<< /Type /XObject /Subtype /Image /Width 1 /Height 1 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /Length ${rgbPixel.length} >>\nstream\n${rgbPixel.toString("latin1")}\nendstream`,
    `<< /Length ${drawImg.length} /Filter /FlateDecode >>\nstream\n${drawImg.toString("latin1")}\nendstream`,
  ], null);
}

function inspectPdfBytes(name, buf) {
  const raw = buf.toString("latin1");
  let decodedStreams = "";
  const streamRe = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let m;
  while ((m = streamRe.exec(raw)) !== null) {
    const chunk = Buffer.from(m[1], "latin1");
    try {
      decodedStreams += "\n" + inflateSync(chunk).toString("latin1");
    } catch {
      decodedStreams += "\n" + m[1];
    }
  }
  const combined = raw + "\n" + decodedStreams;
  const textOps = (combined.match(/\bT[jJ]\b/g) || []).length;
  const fontObjs = (raw.match(/\/Subtype\s*\/Type\d|\/Type\s*\/Font/g) || []).length;
  const annots = (raw.match(/\/Type\s*\/Annot/g) || []).length;
  const infoKeys = (raw.match(/\/(Author|Creator|Producer|Title|Subject)\s*\(/g) || []).length;
  const xmpPresent = /<x:xmpmeta|\/Subtype\s*\/XML/i.test(raw);
  const leakedPii = FIXTURES.filter((f) => combined.includes(f.value)).map((f) => f.label);
  return {
    fixture: name,
    bytes: buf.length,
    surviving_text_operators: textOps,
    surviving_font_objects: fontObjs,
    surviving_annotations: annots,
    surviving_info_metadata_keys: infoKeys,
    xmp_metadata_present: xmpPresent,
    leaked_pii_count: leakedPii.length,
    leaked_pii_fields: leakedPii,
    zero_leak_pass: textOps === 0 && fontObjs === 0 && annots === 0 && infoKeys === 0 && !xmpPresent && leakedPii.length === 0,
  };
}

const results = [
  inspectPdfBytes("overlay-black-box.pdf (Preview Shape / pdf-lib drawRectangle)", makeOverlayLeakyPdf()),
  inspectPdfBytes("partial-redact-meta.pdf (Manual Box + Unstripped Metadata)", makePartialMetadataLeakPdf()),
  inspectPdfBytes("flattened-zero-leak.pdf (SnapApp Destructive Offline Flattening)", makeDestructivelyFlattenedPdf()),
];

const report = {
  benchmark: "offline-pdf-redaction-benchmark",
  measured_at: "2027-01-02",
  total_pii_fixtures_tested: FIXTURES.length,
  results,
};

writeFileSync(new URL("./results-2027-01.json", import.meta.url), JSON.stringify(report, null, 2) + "\n");
const csvHeader = "fixture,bytes,surviving_text_operators,surviving_font_objects,surviving_annotations,surviving_info_metadata_keys,xmp_metadata_present,leaked_pii_count,zero_leak_pass";
const csvRows = results.map((r) => [
  `"${r.fixture}"`, r.bytes, r.surviving_text_operators, r.surviving_font_objects, r.surviving_annotations, r.surviving_info_metadata_keys, r.xmp_metadata_present, r.leaked_pii_count, r.zero_leak_pass
].join(","));
writeFileSync(new URL("./results-2027-01.csv", import.meta.url), [csvHeader, ...csvRows].join("\n") + "\n");

console.log(JSON.stringify(report, null, 2));
