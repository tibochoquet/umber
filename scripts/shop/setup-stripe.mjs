// Sets up Stripe for the shop in one command. Needs STRIPE_SECRET_KEY in
// the environment (so: in .env.local), nothing else.
//
//   node --env-file=.env.local scripts/shop/setup-stripe.mjs
//   node --env-file=.env.local scripts/shop/setup-stripe.mjs https://umberstudio.nl/api/stripe/webhook
//
// It does three things and then stops:
//
//   1. Says which account and which mode the key belongs to, and refuses
//      to continue on a live key — this project is test-mode only until
//      Tibo swaps the keys himself.
//   2. Reports whether iDEAL and card are switched on for the account.
//      Checkout can only offer a payment method the account actually has,
//      so a missing iDEAL shows up here rather than at the till.
//   3. Creates the webhook endpoint for `checkout.session.completed` (and
//      only that event), or reuses the one that is already there, and
//      prints the signing secret. Stripe hands out that secret once, at
//      creation, which is why an existing endpoint can be reported but
//      never re-read: in that case it prints how to roll it instead.
import Stripe from "stripe";

// Live mode has to be asked for, never inferred from the key: the whole
// point of the guard below is that a live key cannot be used by accident.
const args = process.argv.slice(2);
const live = args.includes("--live");
const url = args.find((a) => a.startsWith("http")) ?? "https://umberstudio.nl/api/stripe/webhook";
const key = process.env.STRIPE_SECRET_KEY;

if (!key || key.includes("placeholder") || key === "sk_test_placeholder") {
  console.error("STRIPE_SECRET_KEY is not set to a real key. Put the test key in .env.local first.");
  process.exit(1);
}
if (key.startsWith("sk_live") && !live) {
  console.error("That is a live key. Pass --live if you mean it; otherwise use the key that starts with sk_test_.");
  process.exit(1);
}
if (!key.startsWith("sk_live") && live) {
  console.error("--live was passed but this is a test key.");
  process.exit(1);
}

const stripe = new Stripe(key);

const account = await stripe.accounts.retrieve();
console.log(`account   ${account.settings?.dashboard?.display_name ?? account.id} (${account.id})`);
console.log(`mode      ${live ? "LIVE — echt geld" : "test"}`);
console.log(`country   ${account.country}   default currency ${account.default_currency}`);

// Which payment methods the account can actually present. Checkout silently
// drops anything that isn't active, so this is worth saying out loud.
try {
  const configs = await stripe.paymentMethodConfigurations.list({ limit: 1 });
  const config = configs.data[0];
  if (config) {
    const state = (pm) => (pm?.available && pm?.display_preference?.value !== "off" ? "on" : "off");
    console.log(`ideal     ${state(config.ideal)}`);
    console.log(`card      ${state(config.card)}`);
  }
} catch (error) {
  console.log(`payment methods: could not read (${error.message})`);
}

const endpoints = await stripe.webhookEndpoints.list({ limit: 100 });
const existing = endpoints.data.find((e) => e.url === url);

if (existing) {
  console.log(`\nwebhook   already exists for ${url}`);
  console.log(`          id ${existing.id}, status ${existing.status}, events ${existing.enabled_events.join(", ")}`);
  console.log(`          Stripe only shows a signing secret at creation, so it cannot be read back here.`);
  console.log(`          If you don't have it, delete this endpoint and run the script again:`);
  console.log(`            node --env-file=.env.local -e "import('stripe').then(async (m)=>{await new m.default(process.env.STRIPE_SECRET_KEY).webhookEndpoints.del('${existing.id}')})"`);
  process.exit(0);
}

const created = await stripe.webhookEndpoints.create({
  url,
  enabled_events: ["checkout.session.completed"],
  description: "Umber shop — levert het boek na een betaalde checkout",
});

console.log(`\nwebhook   created for ${url}`);
console.log(`          id ${created.id}`);
console.log(`\nSTRIPE_WEBHOOK_SECRET=${created.secret}`);
