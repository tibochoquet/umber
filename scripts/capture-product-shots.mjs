#!/usr/bin/env node
// Repeatable capture of webshop product-page screenshots for the three
// case studies that sell physical products — a shop/listing page plus a
// close-up of a single product photo, so visitors can see what the shop
// experience and the product photography actually look like, not just
// the homepage.
//
// Usage:
//   npm install          (playwright is a devDependency)
//   npx playwright install chromium   (one-time browser binary download)
//   node scripts/capture-product-shots.mjs
//
// Writes source-material/screenshots/<slug>-shop.png (full viewport) and
// source-material/screenshots/<slug>-product.png (cropped to just the
// largest product image found on the page, not the whole viewport).

import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "source-material", "screenshots");

const TARGETS = [
  {
    slug: "daily-pet-goods",
    shopUrl: "https://daily-pet-goods.vercel.app/shop",
    productUrl: "https://daily-pet-goods.vercel.app/products/hondenmand-sambo",
  },
  {
    slug: "saveur-savoir",
    shopUrl: "https://saveursavoir.nl/webshop",
    productUrl: "https://saveursavoir.nl/webshop/bonne-maman-kastanjecreme-met-vanille",
  },
  {
    slug: "magic-halloween-props",
    shopUrl: "https://magic-halloween-props.vercel.app/shop",
    productUrl: "https://magic-halloween-props.vercel.app/products/halloween-pop-terrifying-witch",
  },
];

const VIEWPORT = { width: 1600, height: 1000 };
const DEVICE_SCALE_FACTOR = 2;

const DISABLE_ANIMATIONS_CSS = `
  *, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    scroll-behavior: auto !important;
  }
`;

// Same heuristic as capture-covers.mjs — see that file for the full
// rationale. Duplicated rather than shared: two small, independent
// scripts, not worth a shared module for this much code.
const DECLINE_PATTERNS = [
  /decline/i,
  /reject all/i,
  /reject non-essential/i,
  /^reject$/i,
  /only necessary/i,
  /necessary only/i,
  /essential only/i,
  /alleen noodzakelijk/i,
  /alleen functionele/i,
  /weiger/i,
  /afwijzen/i,
  /niet akkoord/i,
];

const KNOWN_BANNER_SELECTORS = [
  "#CybotCookiebotDialog",
  "#onetrust-banner-sdk",
  ".cmplz-cookiebanner",
  "#cookiescript_injected",
  "[id*='cookie-banner']",
  "[class*='cookie-banner']",
  "[id*='cookie-consent']",
  "[class*='cookie-consent']",
  "[id*='cookiebanner']",
];

async function tryDismissConsent(page) {
  await page.waitForTimeout(1500);
  const candidates = await page.$$("button, a, [role=button], input[type=button]");
  for (const el of candidates) {
    const text = ((await el.innerText().catch(() => "")) || "").trim();
    if (!text || text.length > 60) continue;
    if (!DECLINE_PATTERNS.some((re) => re.test(text))) continue;
    if (!(await el.isVisible().catch(() => false))) continue;
    await el.click({ timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(800);
    return true;
  }
  return false;
}

async function bannerStillVisible(page) {
  for (const sel of KNOWN_BANNER_SELECTORS) {
    const el = await page.$(sel);
    if (el && (await el.isVisible().catch(() => false))) return true;
  }
  return false;
}

async function prepPage(browser, url) {
  const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: DEVICE_SCALE_FACTOR });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {
    console.log("  networkidle wait timed out, proceeding anyway");
  });
  await page.evaluate(() => document.fonts.ready).catch(() => {});

  const dismissed = await tryDismissConsent(page);
  console.log(`  consent banner: ${dismissed ? "found and dismissed" : "none matched"}`);

  if (await bannerStillVisible(page)) {
    console.log("  SKIPPED — a consent banner is still visible and could not be confirmed dismissed.");
    await page.close();
    return null;
  }

  await page.addStyleTag({ content: DISABLE_ANIMATIONS_CSS });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  return page;
}

async function captureShop(browser, { slug, shopUrl }) {
  console.log(`\n== ${slug} shop (${shopUrl}) ==`);
  const page = await prepPage(browser, shopUrl);
  if (!page) return { slug, part: "shop", status: "skipped" };

  const outPath = path.join(OUT_DIR, `${slug}-shop.png`);
  await page.screenshot({ path: outPath, fullPage: false });
  console.log(`  saved: ${outPath}`);
  await page.close();
  return { slug, part: "shop", status: "captured", path: outPath };
}

async function captureProduct(browser, { slug, productUrl }) {
  console.log(`\n== ${slug} product (${productUrl}) ==`);
  const page = await prepPage(browser, productUrl);
  if (!page) return { slug, part: "product", status: "skipped" };

  // Find the largest image on the page (the main product photo) rather
  // than a hardcoded selector, so this keeps working if the featured
  // product ever changes. Scroll it fully into view first and re-measure
  // afterward — the initial layout position can sit partly below the
  // fold (confirmed on saveur-savoir: a 696px-tall image starting at
  // y=626 in a 1000px viewport clipped to just its top third before this
  // fix), and clip coordinates are relative to the current viewport.
  const found = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll("img"));
    let best = null;
    let bestArea = 0;
    for (const img of imgs) {
      const r = img.getBoundingClientRect();
      const area = r.width * r.height;
      if (area > bestArea && r.width > 150 && r.height > 150) {
        best = img;
        bestArea = area;
      }
    }
    if (!best) return false;
    best.scrollIntoView({ block: "center", inline: "center" });
    return true;
  });

  if (!found) {
    console.log("  SKIPPED — no product image found on the page.");
    await page.close();
    return { slug, part: "product", status: "skipped", reason: "no product image found" };
  }

  await page.waitForTimeout(200);

  const box = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll("img"));
    let best = null;
    let bestArea = 0;
    for (const img of imgs) {
      const r = img.getBoundingClientRect();
      const area = r.width * r.height;
      if (area > bestArea && r.width > 150 && r.height > 150) {
        best = { x: r.x, y: r.y, width: r.width, height: r.height };
        bestArea = area;
      }
    }
    return best;
  });

  if (!box || box.y < 0 || box.y + box.height > 1000) {
    console.log(`  SKIPPED — product image still not fully within the viewport after scrolling (${JSON.stringify(box)}).`);
    await page.close();
    return { slug, part: "product", status: "skipped", reason: "image not fully in viewport" };
  }

  const outPath = path.join(OUT_DIR, `${slug}-product.png`);
  await page.screenshot({ path: outPath, clip: box });
  console.log(`  saved: ${outPath} (clip ${Math.round(box.width)}x${Math.round(box.height)})`);
  await page.close();
  return { slug, part: "product", status: "captured", path: outPath };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  const results = [];

  for (const target of TARGETS) {
    try {
      results.push(await captureShop(browser, target));
    } catch (err) {
      console.log(`  ERROR capturing ${target.slug} shop: ${err.message}`);
      results.push({ slug: target.slug, part: "shop", status: "error", reason: err.message });
    }
    try {
      results.push(await captureProduct(browser, target));
    } catch (err) {
      console.log(`  ERROR capturing ${target.slug} product: ${err.message}`);
      results.push({ slug: target.slug, part: "product", status: "error", reason: err.message });
    }
  }

  await browser.close();

  console.log("\n--- summary ---");
  for (const r of results) console.log(`${r.slug} (${r.part}): ${r.status}${r.reason ? " — " + r.reason : ""}`);

  const failed = results.filter((r) => r.status !== "captured");
  if (failed.length > 0) {
    console.log(`\n${failed.length} capture(s) not clean — see above.`);
    process.exitCode = 1;
  }
}

main();
