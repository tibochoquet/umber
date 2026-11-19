import { createHmac, timingSafeEqual } from "node:crypto";
import { env } from "./env";

/**
 * Download links are signed, not stored. A link carries the Stripe
 * session id, the product and an expiry, plus an HMAC over all three, so
 * the server can tell a real link from a guessed one without a database.
 *
 * The signature alone is not what authorises the download: the route
 * also asks Stripe whether that session is actually paid. A token is a
 * claim about which order this is, Stripe is the proof that it was paid.
 */
const TTL_DAYS = 60;

export interface DownloadClaim {
  /** Stripe Checkout session id. */
  s: string;
  /** Product slug. */
  p: string;
  /** Expiry, epoch seconds. */
  e: number;
}

const b64url = (b: Buffer) => b.toString("base64url");

function sign(payload: string): string {
  return b64url(createHmac("sha256", env.downloadSecret()).update(payload).digest());
}

/**
 * `issuedAt` (epoch seconds) is what the sixty days are counted from.
 * The webhook passes the Checkout session's own creation time, which
 * makes the token byte-for-byte identical on every retry — that is what
 * lets the buyer's mail carry an idempotency key, so a second attempt
 * cannot become a second mail. Left out, it counts from now, which is
 * what "Link kwijt?" wants: a fresh sixty days each time it is asked.
 */
export function createDownloadToken(
  sessionId: string,
  productSlug: string,
  ttlDays = TTL_DAYS,
  issuedAt = Math.floor(Date.now() / 1000),
): string {
  const claim: DownloadClaim = {
    s: sessionId,
    p: productSlug,
    e: issuedAt + ttlDays * 24 * 60 * 60,
  };
  const payload = b64url(Buffer.from(JSON.stringify(claim)));
  return `${payload}.${sign(payload)}`;
}

export function readDownloadToken(token: string): DownloadClaim | null {
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  // Length has to match before timingSafeEqual will look at the bytes.
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;

  try {
    const claim = JSON.parse(Buffer.from(payload, "base64url").toString()) as DownloadClaim;
    if (!claim.s || !claim.p || typeof claim.e !== "number") return null;
    if (claim.e * 1000 < Date.now()) return null;
    return claim;
  } catch {
    return null;
  }
}

export const DOWNLOAD_TTL_DAYS = TTL_DAYS;
