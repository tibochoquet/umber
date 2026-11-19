// What can be verified without live Stripe keys, verified.
//
// The parts that genuinely need a real account (a card payment, a signed
// webhook from Stripe's own servers, a mail actually arriving) are
// listed at the end as the steps that are yours to run; everything else
// is checked here so a regression shows up before a deploy.
//
// Start from a fresh server: the rate limiter lives in the process's
// memory, so a second run in a row sees the first run's requests and
// the link-opnieuw checks come back 429.
//
//   node --env-file=.env.local scripts/shop/check.mjs [baseUrl]
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";

const base = process.argv[2] ?? "http://localhost:3000";
const results = [];
const check = async (name, fn) => {
  try {
    await fn();
    results.push(["pass", name]);
  } catch (error) {
    results.push(["FAIL", `${name} — ${error.message}`]);
  }
};

await check("GET /shop returns 200", async () => {
  const r = await fetch(`${base}/shop`);
  assert.equal(r.status, 200);
});

await check("product page renders the price and the list price", async () => {
  const html = await (await fetch(`${base}/shop/gewoon-beginnen-met-ai`)).text();
  assert.ok(html.includes("19,95"), "list price missing");
  assert.ok(html.includes("Black Friday"), "sale line missing");
});

await check("product page carries Product JSON-LD with an offer", async () => {
  const html = await (await fetch(`${base}/shop/gewoon-beginnen-met-ai`)).text();
  const match = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert.ok(match, "no json-ld");
  const data = JSON.parse(match[1]);
  assert.equal(data["@type"], "Product");
  assert.ok(data.offers.price, "no price in offer");
  assert.ok(data.offers.priceValidUntil, "no priceValidUntil");
});

await check("the free sample is a real PDF of 17 pages", async () => {
  const r = await fetch(`${base}/shop/gewoon-beginnen-met-ai-voorbeeld.pdf`);
  assert.equal(r.status, 200);
  const bytes = Buffer.from(await r.arrayBuffer());
  assert.ok(bytes.subarray(0, 4).toString() === "%PDF", "not a pdf");
  // Counted by loading it, not by grepping: pdf-lib writes its page
  // tree into compressed object streams, so /Type /Page is not findable
  // as plain text in the output.
  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.load(bytes);
  assert.equal(doc.getPageCount(), 17, `expected 17 pages, got ${doc.getPageCount()}`);
});

await check("the full book is NOT reachable under /public", async () => {
  for (const path of [
    "/gewoon-beginnen-met-ai.pdf",
    "/shop/gewoon-beginnen-met-ai.pdf",
    "/boeken/gewoon-beginnen-met-ai.pdf",
    "/private/book/gewoon-beginnen-met-ai.pdf",
  ]) {
    const r = await fetch(`${base}${path}`);
    assert.ok(r.status === 404, `${path} answered ${r.status}, it must be 404`);
  }
});

await check("checkout refuses an unknown product", async () => {
  const r = await fetch(`${base}/api/checkout`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ slug: "bestaat-niet" }),
  });
  assert.equal(r.status, 404);
});

await check("checkout ignores a price sent from the browser", async () => {
  // The route reads only `slug`. Posting a price must not change what is
  // charged, which is why the handler never looks at this field at all.
  const r = await fetch(`${base}/api/checkout`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ slug: "gewoon-beginnen-met-ai", priceCents: 1, amount: 1 }),
  });
  // With a placeholder key Stripe rejects the call: a 500 here means the
  // route got as far as talking to Stripe, never that it honoured the 1 cent.
  assert.ok([200, 500, 502].includes(r.status), `unexpected ${r.status}`);
  const body = await r.json();
  assert.ok(!JSON.stringify(body).includes('"1"'), "a client price leaked into the response");
});

await check("webhook rejects a request with no signature", async () => {
  const r = await fetch(`${base}/api/stripe/webhook`, { method: "POST", body: "{}" });
  assert.equal(r.status, 400);
});

await check("webhook rejects a forged signature", async () => {
  const payload = JSON.stringify({ id: "evt_1", type: "checkout.session.completed" });
  const t = Math.floor(Date.now() / 1000);
  const forged = createHmac("sha256", "not-the-secret").update(`${t}.${payload}`).digest("hex");
  const r = await fetch(`${base}/api/stripe/webhook`, {
    method: "POST",
    headers: { "content-type": "application/json", "stripe-signature": `t=${t},v1=${forged}` },
    body: payload,
  });
  assert.equal(r.status, 400);
});

await check("webhook accepts a correctly signed event (signature gate passes)", async () => {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  assert.ok(secret, "STRIPE_WEBHOOK_SECRET not set in this shell");
  // An event type the handler deliberately ignores: it proves the
  // signature check passed without needing Stripe, Blob or Resend.
  const payload = JSON.stringify({ id: "evt_test", type: "payment_intent.created", data: { object: {} } });
  const t = Math.floor(Date.now() / 1000);
  const signature = createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex");
  const r = await fetch(`${base}/api/stripe/webhook`, {
    method: "POST",
    headers: { "content-type": "application/json", "stripe-signature": `t=${t},v1=${signature}` },
    body: payload,
  });
  assert.equal(r.status, 200, `signed event was rejected with ${r.status}`);
});

await check("download refuses a made-up token", async () => {
  const r = await fetch(`${base}/api/download/nonsense.token`);
  assert.equal(r.status, 403);
  assert.ok((await r.text()).includes("Deze link werkt niet"), "no readable error page");
});

await check("download refuses a token signed with the wrong secret", async () => {
  const claim = Buffer.from(JSON.stringify({ s: "cs_test_x", p: "gewoon-beginnen-met-ai", e: 9e9 })).toString("base64url");
  const bad = createHmac("sha256", "wrong-secret").update(claim).digest("base64url");
  const r = await fetch(`${base}/api/download/${claim}.${bad}`);
  assert.equal(r.status, 403);
});

await check("download refuses a correctly signed but expired token", async () => {
  const secret = process.env.DOWNLOAD_SECRET;
  assert.ok(secret, "DOWNLOAD_SECRET not set in this shell");
  const claim = Buffer.from(
    JSON.stringify({ s: "cs_test_x", p: "gewoon-beginnen-met-ai", e: Math.floor(Date.now() / 1000) - 60 }),
  ).toString("base64url");
  const signature = createHmac("sha256", secret).update(claim).digest("base64url");
  const r = await fetch(`${base}/api/download/${claim}.${signature}`);
  assert.equal(r.status, 403);
});

await check("a valid token still has to be a paid Stripe session", async () => {
  const secret = process.env.DOWNLOAD_SECRET;
  assert.ok(secret, "DOWNLOAD_SECRET not set in this shell");
  const claim = Buffer.from(
    JSON.stringify({ s: "cs_test_not_a_real_session", p: "gewoon-beginnen-met-ai", e: 9e9 }),
  ).toString("base64url");
  const signature = createHmac("sha256", secret).update(claim).digest("base64url");
  const r = await fetch(`${base}/api/download/${claim}.${signature}`);
  // 502: we could not verify the session. Never 200 — a valid signature
  // alone must never be enough to get the file.
  assert.ok(r.status !== 200, "a signed token alone handed over the book");
  assert.ok([403, 502].includes(r.status), `unexpected ${r.status}`);
});

await check("link-opnieuw rejects a malformed address", async () => {
  const r = await fetch(`${base}/api/link-opnieuw`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "geen-adres" }),
  });
  assert.equal(r.status, 400);
});

await check("link-opnieuw says the same thing for any address", async () => {
  const say = async (email) => {
    const r = await fetch(`${base}/api/link-opnieuw`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return (await r.json()).message;
  };
  const a = await say(`niemand-${Date.now()}@voorbeeld.nl`);
  const b = await say(`ook-niemand-${Date.now()}@voorbeeld.nl`);
  assert.equal(a, b, "the answer differs per address, which leaks who bought");
  assert.ok(a?.includes("Als er een bestelling"), "unexpected wording");
});

await check("link-opnieuw rate limits a hammering caller", async () => {
  let limited = false;
  for (let i = 0; i < 9; i++) {
    const r = await fetch(`${base}/api/link-opnieuw`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: `spam${i}@voorbeeld.nl` }),
    });
    if (r.status === 429) limited = true;
  }
  assert.ok(limited, "never rate limited");
});

const failed = results.filter(([state]) => state === "FAIL");
for (const [state, name] of results) console.log(`${state === "pass" ? " ok " : "FAIL"}  ${name}`);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
