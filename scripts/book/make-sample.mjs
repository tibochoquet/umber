// Builds the free sample from the real book: the cover, the contents,
// the whole "Voor je begint" part and the whole of chapter 1. That is
// pages 1 to 17, which is a complete, genuinely useful first chapter —
// not a teaser that stops halfway through an exercise.
//
//   node scripts/book/make-sample.mjs <pdf> <outfile>
import fs from "node:fs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const [src, out] = process.argv.slice(2);
if (!src || !out) throw new Error("usage: make-sample.mjs <pdf> <outfile>");

const FIRST = 1;
const LAST = 17;

const source = await PDFDocument.load(fs.readFileSync(src));
const sample = await PDFDocument.create();

const indices = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST - 1 + i);
const pages = await sample.copyPages(source, indices);
pages.forEach((p) => sample.addPage(p));

// A quiet footer line on every page but the cover, so a copy that gets
// passed around still says what it is and where the rest lives.
const font = await sample.embedFont(StandardFonts.Helvetica);
sample.getPages().forEach((page, i) => {
  if (i === 0) return;
  const { width } = page.getSize();
  const text = "Gratis voorbeeld · hoofdstuk 1 van 9 · het hele boek: umberstudio.nl/shop";
  const size = 7.5;
  page.drawText(text, {
    x: (width - font.widthOfTextAtSize(text, size)) / 2,
    y: 18,
    size,
    font,
    color: rgb(0.55, 0.55, 0.55),
  });
});

sample.setTitle("Gewoon beginnen met AI — gratis voorbeeld");
sample.setSubject("Voorbeeld: de inleiding en hoofdstuk 1 van de stap-voor-stapgids voor 60-plussers");
sample.setAuthor("Umber Studio");
sample.setCreator("Umber Studio");
sample.setProducer("Umber Studio");

fs.mkdirSync(out.replace(/\/[^/]+$/, ""), { recursive: true });
fs.writeFileSync(out, await sample.save());
console.log(`${out}: ${sample.getPageCount()} pages, ${(fs.statSync(out).size / 1048576).toFixed(2)}MB`);
