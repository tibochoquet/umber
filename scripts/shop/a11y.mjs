// axe-core over the shop routes, at phone and desktop width.
//   node scripts/shop/a11y.mjs [baseUrl]
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const routes = ["/shop", "/shop/gewoon-beginnen-met-ai", "/shop/link-kwijt", "/shop/bedankt", "/"];
const browser = await chromium.launch();
let total = 0;

for (const route of routes) {
  for (const width of [390, 1280]) {
    // axe needs a real context it can open a scratch page in.
    const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 } });
    const page = await context.newPage();
    await page.goto(base + route, { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(1200);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    if (violations.length) {
      console.log(`\n${route} @ ${width}`);
      for (const v of violations) {
        total += v.nodes.length;
        console.log(`  [${v.impact}] ${v.id}: ${v.help}`);
        for (const n of v.nodes.slice(0, 3)) console.log(`      ${n.html.slice(0, 120)}`);
      }
    }
    await context.close();
  }
}
await browser.close();
console.log(total === 0 ? "\naxe: no violations" : `\naxe: ${total} node(s) with violations`);
process.exit(total ? 1 : 0);
