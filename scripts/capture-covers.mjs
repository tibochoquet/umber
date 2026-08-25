#!/usr/bin/env node
// Repeatable capture of case-study cover screenshots so they can be
// regenerated whenever one of these live sites changes.
//
// Usage:
//   npm install          (playwright is a devDependency)
//   npx playwright install chromium   (one-time browser binary download)
//   node scripts/capture-covers.mjs
//
// Writes source-material/screenshots/<slug>.png. Nothing else — no
// crawling, no subpages, exactly the four sites listed below.

import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "source-material", "screenshots");

const SITES = [
  { slug: "daily-pet-goods", url: "https://daily-pet-goods.vercel.app" },
  { slug: "saveur-savoir", url: "https://saveursavoir.nl" },
  { slug: "magic-halloween", url: "https://magic-halloween-props.vercel.app" },
  { slug: "between-real-made", url: "https://betweenrealandmade.nl" },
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

// Generic decline/reject/"necessary only" text patterns across common
// consent-management platforms (Cookiebot, OneTrust, Complianz, CookieYes,
// Osano, custom banners) in English and Dutch, since two of the four sites
// are .nl. This is a heuristic, not a per-site integration, and it only
// looks at the main document (not banners rendered inside an iframe) — if
// nothing matches, or a known banner container is still visible after
// trying, the site is skipped and reported rather than shipping a
// screenshot with a banner in frame.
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
  // Give a late-loading CMP script a moment to inject its banner.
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

async function capture(browser, { slug, url }) {
  const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: DEVICE_SCALE_FACTOR });
  console.log(`\n== ${slug} (${url}) ==`);

  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {
    console.log("  networkidle wait timed out, proceeding anyway");
  });
  await page.evaluate(() => document.fonts.ready).catch(() => {});

  const dismissed = await tryDismissConsent(page);
  console.log(`  consent banner: ${dismissed ? "found and dismissed (decline/necessary-only)" : "none matched"}`);

  if (await bannerStillVisible(page)) {
    console.log("  SKIPPED — a consent banner is still visible and could not be confirmed dismissed.");
    await page.close();
    return { slug, status: "skipped", reason: "consent banner could not be confirmed dismissed" };
  }

  await page.addStyleTag({ content: DISABLE_ANIMATIONS_CSS });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const outPath = path.join(OUT_DIR, `${slug}.png`);
  await page.screenshot({ path: outPath, fullPage: false });
  console.log(`  saved: ${outPath}`);

  await page.close();
  return { slug, status: "captured", path: outPath };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  const results = [];

  for (const site of SITES) {
    try {
      results.push(await capture(browser, site));
    } catch (err) {
      console.log(`  ERROR capturing ${site.slug}: ${err.message}`);
      results.push({ slug: site.slug, status: "error", reason: err.message });
    }
  }

  await browser.close();

  console.log("\n--- summary ---");
  for (const r of results) console.log(`${r.slug}: ${r.status}${r.reason ? " — " + r.reason : ""}`);

  const failed = results.filter((r) => r.status !== "captured");
  if (failed.length > 0) {
    console.log(`\n${failed.length} site(s) not captured cleanly — see above.`);
    process.exitCode = 1;
  }
}

main();
