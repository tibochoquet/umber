// Lighthouse, mobile preset, against a production build.
//   npm run build && PORT=3001 npm start
//   node scripts/shop/lighthouse.mjs http://localhost:3001/shop/gewoon-beginnen-met-ai
import { chromium } from "playwright";
import lighthouse from "lighthouse";

const url = process.argv[2] ?? "http://localhost:3001/shop/gewoon-beginnen-met-ai";
const browser = await chromium.launch({ args: ["--remote-debugging-port=9222"] });
const port = 9222;

const result = await lighthouse(url, {
  port,
  output: "json",
  logLevel: "error",
  formFactor: "mobile",
  screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 2, disabled: false },
  throttlingMethod: "simulate",
  onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
});

const { categories, audits } = result.lhr;
console.log(url);
for (const [key, c] of Object.entries(categories)) {
  console.log(`  ${key.padEnd(16)} ${Math.round((c.score ?? 0) * 100)}`);
}
console.log("\n  failing audits:");
for (const [id, a] of Object.entries(audits)) {
  if (a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== "informative") {
    console.log(`   [${(a.score * 100).toFixed(0).padStart(3)}] ${id}: ${a.title}`);
  }
}
await browser.close();
