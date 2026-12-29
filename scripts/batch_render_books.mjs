#!/usr/bin/env node
/**
 * Batch-render full-bleed text-over-art 24-page KDP print PDFs for any range of
 * Bennie the Cat books (e.g. `npx tsx scripts/batch_render_books.mjs 1 10` or `1 250`).
 *
 * Usage:
 *   npx tsx scripts/batch_render_books.mjs [startBook=1] [endBook=10] [outDir=/home/ubuntu/bennie-print-pdfs]
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const publicDir = path.join(repoRoot, "apps", "web", "public");
const renderPy = path.join(repoRoot, "scripts", "render_kdp_pdf.py");

const startBook = Math.max(1, Number(process.argv[2] ?? 1));
const endBook = Math.min(250, Number(process.argv[3] ?? 10));
const outDir = path.resolve(process.argv[4] ?? "/home/ubuntu/bennie-print-pdfs");

fs.mkdirSync(outDir, { recursive: true });

// Dynamically import canon pipeline (requires tsx for extensionless TS imports)
let generateAutonomousBookPackage;
try {
  ({ generateAutonomousBookPackage } = await import(
    path.join(repoRoot, "packages", "canon", "src", "bookPipeline.ts")
  ));
} catch (err) {
  console.error(
    "ERROR: Run this script with tsx so TypeScript modules resolve:\n  npx tsx scripts/batch_render_books.mjs 1 10"
  );
  process.exit(1);
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bennie-batch-"));
const pageSizeTag = process.env.BENNIE_PAGE_SIZE || "8.625x8.75";
let rendered = 0;

try {
  for (let n = startBook; n <= endBook; n++) {
    const pkg = generateAutonomousBookPackage(n);
    const jsonPath = path.join(tmpDir, `book-${String(n).padStart(3, "0")}.json`);
    fs.writeFileSync(jsonPath, JSON.stringify(pkg), "utf8");
    const safeSlug = slugify(pkg.title);
    const pdfPath = path.join(
      outDir,
      `${String(n).padStart(3, "0")}-${safeSlug}-${pageSizeTag}-KDP-Print.pdf`
    );
    const out = execFileSync("python3", [renderPy, jsonPath, publicDir, pdfPath], {
      encoding: "utf8",
      env: process.env,
    }).trim();
    rendered++;
    console.log(`[${rendered}/${endBook - startBook + 1}] ${out}`);
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log(`DONE: Rendered ${rendered} text-over-art 24-page KDP print PDFs into ${outDir}`);
