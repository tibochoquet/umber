// Sets up Resend for the shop in one command. Needs RESEND_API_KEY in the
// environment (so: in .env.local), nothing else.
//
//   node --env-file=.env.local scripts/shop/setup-resend.mjs
//   node --env-file=.env.local scripts/shop/setup-resend.mjs umberstudio.nl
//
// It registers the domain in the EU region if it isn't there yet, asks
// Resend to check the DNS, and prints the records as a table you can copy
// into TransIP one row at a time. Run it again after adding the records:
// it only verifies, it never re-creates a domain that already exists.
const domain = process.argv[2] ?? "umberstudio.nl";
const key = process.env.RESEND_API_KEY;

if (!key || key.includes("placeholder")) {
  console.error("RESEND_API_KEY is not set to a real key. Put it in .env.local first.");
  process.exit(1);
}

async function api(path, init = {}) {
  const response = await fetch(`https://api.resend.com${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...init.headers },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${response.status} ${JSON.stringify(body)}`);
  return body;
}

const list = await api("/domains");
let entry = (list.data ?? []).find((d) => d.name === domain);

if (!entry) {
  // eu-west-1 keeps the mail (and therefore the buyers' addresses) inside
  // the EU, which is what the privacy page says happens.
  entry = await api("/domains", { method: "POST", body: JSON.stringify({ name: domain, region: "eu-west-1" }) });
  console.log(`domain    created: ${domain} (${entry.id}) in ${entry.region}`);
} else {
  console.log(`domain    already registered: ${domain} (${entry.id}) in ${entry.region}`);
}

// Asking Resend to verify is harmless before the records exist — it just
// reports "pending" — and saves a second run once they do.
await api(`/domains/${entry.id}/verify`, { method: "POST" }).catch(() => {});
const detail = await api(`/domains/${entry.id}`);

console.log(`status    ${detail.status}`);
console.log(`\nDNS records to add at TransIP (domain ${domain}):\n`);

for (const record of detail.records ?? []) {
  const name = record.name === domain ? "@" : record.name.replace(`.${domain}`, "");
  console.log(`  type      ${record.type}`);
  console.log(`  name      ${name}`);
  console.log(`  value     ${record.value}`);
  if (record.priority !== undefined && record.priority !== null) console.log(`  priority  ${record.priority}`);
  console.log(`  ttl       ${record.ttl ?? "auto"}   (status: ${record.status})`);
  console.log();
}

if (detail.status !== "verified") {
  console.log("Not verified yet. Add the records above, wait a few minutes, then run this script again.");
}
