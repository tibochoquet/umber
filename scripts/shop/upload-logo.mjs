// Puts the Umber lockup on the Checkout page, so a book bought here
// doesn't appear under another shop's name.
//
//   node --env-file=.env.local scripts/shop/upload-logo.mjs
//
// Checkout's header image comes from the Stripe account's own branding,
// and this account is shared with another shop. A Checkout Session can
// override it per order (branding_settings), but only with a Stripe
// File — and file ids do not cross between test and live mode, so run
// this once per mode and put the id it prints in STRIPE_BRAND_LOGO_FILE.
//
// The logo itself is not a separate asset: it is read straight out of
// the React component the site's own header uses, so the two can never
// drift apart.
import fs from "node:fs";
import Stripe from "stripe";
import { chromium } from "playwright";

const INK = "#13303d";
const OUT = "/tmp/umber-lockup.png";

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

const bytes = fs.readFileSync(OUT);
console.log(`logo gerenderd: ${(bytes.length / 1024).toFixed(0)} KB`);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const file = await stripe.files.create({
  purpose: "business_logo",
  file: { data: bytes, name: "umber-lockup.png", type: "image/png" },
});

console.log(`modus: ${process.env.STRIPE_SECRET_KEY.startsWith("sk_test") ? "test" : "live"}`);
console.log(`\nSTRIPE_BRAND_LOGO_FILE=${file.id}`);
