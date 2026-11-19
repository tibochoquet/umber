// One real purchase, start to finish, in Stripe test mode.
//
//   node --env-file=.env.local scripts/shop/testkoop.mjs
//
// It creates a Checkout Session through the site's own API, pays it in a
// headless browser with the 4242 test card, sends Stripe's own
// checkout.session.completed event to the local webhook (signed with the
// endpoint's secret, because Stripe itself can only reach the production
// URL), and then fetches the book with a download token for that order.
//
// What each step proves:
//   - the price is the server's, not the browser's;
//   - the hosted page shows €19,95, iDEAL and card, and the consent box;
//   - the webhook delivers once and treats a retry as a retry;
//   - the download route hands over the real PDF for a paid session.
//
// Run it again after the mail domain is verified: step 3 answers 500
// while Resend refuses to send, and 200 once it accepts.
import { createHmac } from "node:crypto";
import Stripe from "stripe";
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const slug = "gewoon-beginnen-met-ai";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// 1 — a session, with a bogus price alongside it to prove it is ignored.
const created = await fetch(`${base}/api/checkout`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ slug, priceCents: 1 }),
});
const { url } = await created.json();
const sessionId = new URL(url).pathname.split("/").pop().split("#")[0];
console.log(`1. sessie aangemaakt: ${sessionId}`);

// 2 — pay it. Everything lives in Stripe's own element frame.
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1280, height: 1100 } })).newPage();
await page.goto(url, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(6000);
const form = page.frames().find((f) => f.url().includes("elements-inner"));
const shown = await form.locator("body").innerText();
console.log(`   pagina: 19,95 ${/19,95/.test(shown) ? "ja" : "NEE"} | iDEAL ${/iDEAL/i.test(shown) ? "ja" : "NEE"} | kaart ${/Kaart/i.test(shown) ? "ja" : "NEE"}`);

await form.fill("#linkAuthentication-emailInput", "tibo+shoptest@umberstudio.nl");
await form.getByText("Kaart", { exact: false }).first().click();
await page.waitForTimeout(3000);
await form.fill("#payment-numberInput", "4242424242424242");
await form.fill("#payment-expiryInput", "12 / 34");
await form.fill("#payment-cvcInput", "123");
await form.fill("#payment-nameInput", "Test Koper");
const consent = form.locator("#paymentForm-termsOfServiceConsentInput");
await consent.click({ force: true });
await page.waitForTimeout(1000);
console.log(`   voorwaarden aangevinkt: ${await consent.isChecked()}`);
await form.getByRole("button", { name: /Betalen/i }).first().click();
await page.waitForTimeout(15000);
await browser.close();

const session = await stripe.checkout.sessions.retrieve(sessionId);
console.log(`2. betaald: ${session.payment_status} | ${(session.amount_total / 100).toFixed(2)} ${session.currency.toUpperCase()} | ${session.customer_details?.email}`);
console.log(`   afstand herroepingsrecht vastgelegd: ${session.consent?.terms_of_service ?? "niet"}`);
if (session.payment_status !== "paid") process.exit(1);

// 3 — Stripe's own event, signed here because Stripe can only post to
// the production URL. The same event twice: the second is the retry.
const events = await stripe.events.list({ type: "checkout.session.completed", limit: 10 });
const event = events.data.find((e) => e.data.object.id === sessionId);
const payload = JSON.stringify(event);
const ts = Math.floor(Date.now() / 1000);
const signature = createHmac("sha256", process.env.STRIPE_WEBHOOK_SECRET).update(`${ts}.${payload}`).digest("hex");
for (const attempt of [1, 2]) {
  const response = await fetch(`${base}/api/stripe/webhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "stripe-signature": `t=${ts},v1=${signature}` },
    body: payload,
  });
  console.log(`3. webhook poging ${attempt}: HTTP ${response.status} ${JSON.stringify(await response.json())}`);
}

// 4 — the download, with a token for this order.
const claim = { s: sessionId, p: slug, e: Math.floor(Date.now() / 1000) + 60 * 24 * 3600 };
const body = Buffer.from(JSON.stringify(claim)).toString("base64url");
const token = `${body}.${createHmac("sha256", process.env.DOWNLOAD_SECRET).update(body).digest().toString("base64url")}`;
const download = await fetch(`${base}/api/download/${token}`);
const bytes = Buffer.from(await download.arrayBuffer());
console.log(`4. download: HTTP ${download.status} | ${download.headers.get("content-type")} | ${bytes.length} bytes | ${bytes.subarray(0, 5).toString("latin1")}`);
