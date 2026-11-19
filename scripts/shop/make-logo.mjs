// Renders the Umber lockup for the Checkout page.
//
//   node scripts/shop/make-logo.mjs
//
// Checkout's header image comes from the Stripe account's own branding,
// and this account is shared with another shop. A Checkout Session can
// override it for itself (branding_settings) — see app/api/checkout.
//
// The image is referenced by URL rather than uploaded as a Stripe File:
// file ids do not cross between test and live mode, so the file version
// needed re-uploading on every switch, while a URL is the same in both.
// It therefore has to be a path this site actually serves in production.
//
// The logo is not a separate asset: it is read straight out of the React
// component the site's own header uses, so the two cannot drift apart.
import fs from "node:fs";
import { chromium } from "playwright";

const INK = "#13303d";
const OUT = "public/shop/umber-lockup.png";

const source = fs.readFileSync("components/ui/LogoLockupHorizontal.tsx", "utf8");
const svg = source
  .slice(source.indexOf("<svg"), source.lastIndexOf("</svg>") + 6)
  .replace(/\n\s*className=\{className\}/, "")
  .replace(/currentColor/g, INK);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 914, height: 240 } });
await page.setContent(
  `<body style="margin:0"><div style="width:914px;height:240px">${svg.replace("<svg", '<svg width="914" height="240"')}</div></body>`,
);
await page.locator("svg").first().screenshot({ path: OUT, omitBackground: true });
await browser.close();

console.log(`${OUT}: ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB`);
