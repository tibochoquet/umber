// Renders a handful of real pages of the book to webp, for the "Kijk in
// het boek" viewer on the product page.
//
// Only the pages listed in PAGES are ever rendered, and they are chosen
// to show how the book works rather than to give it away: a cover, a
// chapter opener, a page with a copyable prompt on it, and the prompt
// card. The whole book must never exist as public images.
//
// pdf.js runs inside the Playwright browser (no node-canvas needed) off
// a tiny local static server, which is also why the PDF never has to be
// base64'd through an evaluate() argument.
//
//   node scripts/book/render-pages.mjs <pdf> <outdir>
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright";

const [src, outDir] = process.argv.slice(2);
if (!src || !outDir) throw new Error("usage: render-pages.mjs <pdf> <outdir>");

// page number in the PDF -> slug used in the filename and the caption
const PAGES = [
  [1, "omslag"],
  [8, "hoofdstuk-1"],
  [10, "vraagrecept"],
  [13, "doorvragen"],
  [31, "foto-herstellen"],
  [33, "opdracht-herstellen"],
  [45, "uitnodiging"],
  [67, "promptkaart"],
];

const ROOT = path.resolve(".");
const MIME = { ".mjs": "text/javascript", ".js": "text/javascript", ".pdf": "application/pdf", ".html": "text/html" };

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (pathname === "/") {
    // The renderer page has to be served over http from this same
    // origin: on about:blank the document origin is opaque and the
    // browser refuses to dynamically import pdf.js over http.
    res.writeHead(200, { "content-type": "text/html" });
    res.end("<!doctype html><meta charset=utf-8><body style='margin:0'><canvas id=c></canvas></body>");
    return;
  }
  const rel = pathname.slice(1);
  const file = path.resolve(ROOT, rel);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) {
    res.writeHead(404).end("no");
    return;
  }
  res.writeHead(200, { "content-type": MIME[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const origin = `http://127.0.0.1:${server.address().port}`;

fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1800 } });
await page.goto(origin, { waitUntil: "load" });

const pdfUrl = `${origin}/${path.relative(ROOT, path.resolve(src))}`;
const libUrl = `${origin}/node_modules/pdfjs-dist/build/pdf.min.mjs`;
const workerUrl = `${origin}/node_modules/pdfjs-dist/build/pdf.worker.min.mjs`;

await page.evaluate(
  async ([lib, worker, pdf]) => {
    const pdfjs = await import(lib);
    pdfjs.GlobalWorkerOptions.workerSrc = worker;
    window.__doc = await pdfjs.getDocument({ url: pdf, useSystemFonts: true }).promise;
  },
  [libUrl, workerUrl, pdfUrl],
);

const manifest = [];
for (const [number, slug] of PAGES) {
  // 1100px wide is what the viewer shows it at on a 2x screen; rendering
  // at exactly that avoids both a soft upscale and a pointless 4MB file.
  const dataUrl = await page.evaluate(async (n) => {
    const p = await window.__doc.getPage(n);
    const base = p.getViewport({ scale: 1 });
    const viewport = p.getViewport({ scale: 1100 / base.width });
    const canvas = document.getElementById("c");
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await p.render({ canvasContext: ctx, viewport }).promise;
    return canvas.toDataURL("image/webp", 0.88);
  }, number);

  const file = path.join(outDir, `p${String(number).padStart(2, "0")}-${slug}.webp`);
  fs.writeFileSync(file, Buffer.from(dataUrl.split(",")[1], "base64"));
  const { width, height } = await page.evaluate(() => {
    const c = document.getElementById("c");
    return { width: c.width, height: c.height };
  });
  manifest.push({ page: number, slug, src: `/shop/boek/${path.basename(file)}`, width, height });
  console.log(`p${number} ${slug} ${(fs.statSync(file).size / 1024).toFixed(0)}kB ${width}x${height}`);
}

fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
await browser.close();
server.close();
