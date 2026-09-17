#!/usr/bin/env node
// Writes each gallery image's own width/height into the case files, so
// the gallery shapes its boxes to the pictures instead of cropping the
// pictures into boxes. Re-run after adding or replacing gallery assets.
//
//   node scripts/set-gallery-ratios.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "lib", "data", "case-studies");

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  const full = path.join(dir, file);
  let src = fs.readFileSync(full, "utf8");
  let changed = 0;
  const entries = [...src.matchAll(/\{\n      src: "(\/assets\/[^"]+)",\n((?:      [^\n]*\n)*?)    \},/g)];
  for (const m of entries.reverse()) {
    const asset = path.join(root, "public", m[1]);
    if (!fs.existsSync(asset)) { console.log("  missing asset:", m[1]); continue; }
    const meta = await sharp(asset).metadata();
    const ratio = Math.round((meta.width / meta.height) * 1000) / 1000;
    let body = m[2].replace(/\n?      (?:aspect|ratio): [^\n]*\n/g, "\n").replace(/\n\n+/g, "\n");
    if (!body.endsWith("\n")) body += "\n";
    const rebuilt = `{\n      src: "${m[1]}",\n${body}      ratio: ${ratio},\n    },`;
    src = src.slice(0, m.index) + rebuilt + src.slice(m.index + m[0].length);
    changed++;
  }
  if (changed) { fs.writeFileSync(full, src); console.log(`${file}: ${changed} images`); }
}
