// Pulls the text out of the book so every fact on the shop pages can be
// traced back to a page of the PDF rather than to a guess. Run:
//   node scripts/book/extract-text.mjs <pdf> [outfile]
import fs from "node:fs";

const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");

const [src, out] = process.argv.slice(2);
if (!src) throw new Error("usage: extract-text.mjs <pdf> [outfile]");

const doc = await pdfjs.getDocument({
  data: new Uint8Array(fs.readFileSync(src)),
  useSystemFonts: true,
}).promise;

const pages = [];
for (let n = 1; n <= doc.numPages; n++) {
  const page = await doc.getPage(n);
  const content = await page.getTextContent();
  // Group items into lines by their y position, so headings and list
  // items stay separate lines instead of running together.
  const rows = new Map();
  for (const item of content.items) {
    if (!item.str) continue;
    const y = Math.round(item.transform[5]);
    if (!rows.has(y)) rows.set(y, []);
    rows.get(y).push([item.transform[4], item.str]);
  }
  const text = [...rows.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([, parts]) => parts.sort((a, b) => a[0] - b[0]).map((p) => p[1]).join("").trim())
    .filter(Boolean)
    .join("\n");
  pages.push(`\n===== PAGE ${n} =====\n${text}`);
}

const all = `pages: ${doc.numPages}\n${pages.join("\n")}\n`;
if (out) fs.writeFileSync(out, all);
else process.stdout.write(all);
console.error(`extracted ${doc.numPages} pages`);
