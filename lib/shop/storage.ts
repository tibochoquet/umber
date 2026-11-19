import { get, put } from "@vercel/blob";
import { env } from "./env";

/**
 * The book itself and the order ledger both live in a private Vercel
 * Blob store. "Private" is the literal access mode: the file has no
 * public URL at all, and the download route reads it server-side and
 * streams it to the buyer. Nothing about the real file ever reaches the
 * browser, so there is no link to pass around.
 */

/** Streams the product file. Returns null if it was never uploaded. */
export async function readProductFile(fileKey: string) {
  const result = await get(fileKey, { access: "private", token: env.blobToken() });
  if (!result || result.statusCode !== 200) return null;
  return { stream: result.stream, size: result.blob.size, contentType: result.blob.contentType };
}

/** The whole file in memory. Only used when stamping is switched on. */
export async function readProductBytes(fileKey: string): Promise<Uint8Array | null> {
  const result = await get(fileKey, { access: "private", token: env.blobToken() });
  if (!result || result.statusCode !== 200) return null;
  return new Uint8Array(await new Response(result.stream).arrayBuffer());
}

// ---------------------------------------------------------------------
// The order ledger. One small JSON object per paid Checkout session.
//
// This is what makes delivery idempotent: Stripe retries a webhook until
// it gets a 2xx, and a retry must not send a second email. The ledger
// entry is written before the email goes out and checked before it is
// sent, so the same session is only ever delivered once.
// ---------------------------------------------------------------------

export interface OrderRecord {
  sessionId: string;
  productSlug: string;
  email: string;
  /** The optional second address the buyer gave for a gift. */
  giftEmail: string | null;
  amountCents: number;
  currency: string;
  createdAt: string;
  /**
   * When the buyer's mail actually went out, or null while it hasn't.
   * This is the difference between "we know about this order" and "the
   * buyer has their book", and the webhook needs both: the first makes
   * retries safe, the second decides whether a retry should try the
   * mail again. Written as null first, filled in after Resend accepts.
   */
  mailedAt: string | null;
}

const orderKey = (sessionId: string) => `orders/${sessionId}.json`;

/** The ledger entry for a session, or null if there is none. */
export async function readOrder(sessionId: string): Promise<OrderRecord | null> {
  try {
    const result = await get(orderKey(sessionId), { access: "private", token: env.blobToken() });
    if (!result || result.statusCode !== 200) return null;
    return JSON.parse(await new Response(result.stream).text()) as OrderRecord;
  } catch {
    // Throws BlobNotFoundError when there is no such object, which is
    // the ordinary case for a first delivery.
    return null;
  }
}

export async function recordOrder(order: OrderRecord): Promise<void> {
  await put(orderKey(order.sessionId), JSON.stringify(order, null, 2), {
    access: "private",
    token: env.blobToken(),
    contentType: "application/json",
    // Two webhook retries can land at the same moment; without this the
    // second would be stored under a suffixed key and look like a new
    // order rather than the duplicate it is.
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

/**
 * Stamps the moment the buyer's mail was accepted by Resend. Called
 * after the send, never before: an order whose mail hasn't gone out
 * must stay re-sendable on Stripe's next retry.
 */
export async function markMailed(sessionId: string): Promise<void> {
  const order = await readOrder(sessionId);
  if (!order) return;
  await recordOrder({ ...order, mailedAt: new Date().toISOString() });
}
