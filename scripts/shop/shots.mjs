import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "/private/tmp/claude-501/-Users-tibochoquet-daily-pet-goods/32b8d565-186e-441a-9f8c-14234d6db662/scratchpad";
const b = await chromium.launch({ channel: "chrome" });
const targets = [
  ["product", "/shop/gewoon-beginnen-met-ai"],
  ["shop", "/shop"],
  ["home", "/#boek"],
];
for (const [name, path] of targets) {
  for (const width of [390, 1280]) {
    const p = await b.newPage({ viewport: { width, height: width === 390 ? 844 : 900 } });
    await p.goto(base + path, { waitUntil: "load", timeout: 60000 });
    await p.waitForTimeout(1000);
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 55)); }
      window.scrollTo(0, 0);
    });
    if (path.includes("#")) await p.evaluate(() => document.querySelector("#boek")?.scrollIntoView());
    await p.waitForTimeout(1800);
    const full = !path.includes("#");
    await p.screenshot({ path: `${out}/${name}-${width}.png`, fullPage: full });
    await p.close();
    console.log(name, width, "ok");
  }
}
await b.close();
