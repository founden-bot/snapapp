/**
 * Builds SnapApp Markup for VS Code (apps/app/vscode):
 * 1. Bundles src/extension.ts -> dist/extension.js (CommonJS, --external:vscode)
 * 2. Bundles src/webview.ts + apps/app/annotate/src -> media/webview.js (IIFE, zero CDN)
 * 3. Ensures 128x128 media/icon.png exists from SnapApp brand assets
 *
 * Usage: node apps/app/vscode/build.mjs
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../../..");
const distDir = join(here, "dist");
const mediaDir = join(here, "media");

const esbuildCandidates = [
  join(repoRoot, "engine/node_modules/.bin/esbuild"),
  join(repoRoot, ".attachments/outsider-tests/node_modules/.bin/esbuild"),
  join(repoRoot, "apps/app/node_modules/.bin/esbuild"),
];
const esbuildBin = esbuildCandidates.find((p) => existsSync(p));
if (!esbuildBin) {
  throw new Error("esbuild binary not found in workspace.");
}

const pkg = JSON.parse(readFileSync(join(here, "package.json"), "utf8"));
if (!pkg.name || !pkg.version || !pkg.publisher || !pkg.main) {
  throw new Error("package.json must define name, version, publisher, and main.");
}

mkdirSync(distDir, { recursive: true });
mkdirSync(mediaDir, { recursive: true });

// 1. Extension host bundle (Node CJS, external vscode)
execFileSync(
  esbuildBin,
  [
    join(here, "src/extension.ts"),
    "--bundle",
    "--platform=node",
    "--format=cjs",
    "--external:vscode",
    "--target=node18",
    "--tree-shaking=true",
    `--outfile=${join(distDir, "extension.js")}`,
  ],
  { stdio: "inherit" },
);

// 2. Webview bundle (browser IIFE bundling SnapApp Annotate engine locally)
execFileSync(
  esbuildBin,
  [
    join(here, "src/webview.ts"),
    "--bundle",
    "--platform=browser",
    "--format=iife",
    "--target=es2020",
    "--tree-shaking=true",
    "--minify",
    `--outfile=${join(mediaDir, "webview.js")}`,
  ],
  { stdio: "inherit" },
);

// 3. Brand icon (128x128 PNG)
const iconDest = join(mediaDir, "icon.png");
if (!existsSync(iconDest)) {
  const iconCandidates = [
    join(repoRoot, "apps/app/public/brand/icon-app-192.png"),
    join(repoRoot, "apps/app/public/brand/icon-app-512.png"),
  ];
  const srcIcon = iconCandidates.find((p) => existsSync(p));
  if (!srcIcon) {
    throw new Error("No SnapApp PNG icon found to copy into media/icon.png.");
  }
  cpSync(srcIcon, iconDest);
}

console.log(`SnapApp Markup for VS Code v${pkg.version} built cleanly:`);
for (const rel of ["dist/extension.js", "media/webview.js", "media/webview.css", "media/icon.png"]) {
  const bytes = statSync(join(here, rel)).size;
  console.log(`  ${rel}: ${(bytes / 1024).toFixed(1)} KB`);
}
