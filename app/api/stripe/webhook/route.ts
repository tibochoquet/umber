import type Stripe from "stripe";
import { NextResponse } from "next/server";
import { getProduct } from "../../../../content/products";
import { env } from "../../../../lib/shop/env";
import { sendBuyerEmail, sendOwnerNotification } from "../../../../lib/shop/mail";
import { formatPrice } from "../../../../lib/shop/pricing";
import { markMailed, readOrder, recordOrder } from "../../../../lib/shop/storage";
import { stripe } from "../../../../lib/shop/stripe";
import { createDownloadToken, DOWNLOAD_TTL_DAYS } from "../../../../lib/shop/tokens";
import { SITE_URL } from "../../../../lib/site-url";

export const runtime = "nodejs";
// The signature is computed over the exact bytes Stripe sent, so this
// route must never be served from a cache or have its body re-encoded.
export const dynamic = "force-dynamic";

/**
 * The only place the book is ever delivered.
 *
 * A successful redirect back to /shop/bedankt proves nothing — a visitor
 * can type that URL. Delivery hangs entirely off this webhook, after the
 * signature has been checked.
 *
 * Stripe retries a webhook until it gets a 2xx, so this has to be safe
 * to run twice, and the ledger is what makes it so. What it records is
 * not "this session was seen" but "this session's mail went out"
 * (`mailedAt`): the entry is written before the send and stamped after
 * it. A retry of an order that was already mailed does nothing; a retry
 * of an order whose mail failed tries the mail again. Keying off the
 * entry's mere existence would be worse than useless — one Resend
 * outage would leave a paying buyer with no mail at all and every retry
 * answering "already delivered".
 */
export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "no signature" }, { status: 400 });
  }

  const raw = await request.text();

  let event: Stripe.Event;
  try {
    event = await stripe().webhooks.constructEventAsync(raw, signature, env.stripeWebhookSecret());
  } catch (error) {
    console.error("[webhook] bad signature", error);
    return NextResponse.json({ error: "bad signature" }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed") {
    // Acknowledged, deliberately ignored. Returning 2xx stops Stripe
    // retrying an event this endpoint has no opinion about.
    return NextResponse.json({ received: true });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  if (session.payment_status !== "paid") {
    console.warn("[webhook] session completed but not paid", session.id, session.payment_status);
    return NextResponse.json({ received: true });
  }

  const slug = session.metadata?.productSlug;
  const product = slug ? getProduct(slug) : undefined;
  if (!product) {
    // Het Stripe-account is gedeeld met dailypetgoods.nl, en Stripe
    // stuurt elk endpoint alle events van het account. Een sessie
    // zonder productSlug komt dus van die andere winkel: er is niets
    // mis, het is alleen niet van ons. Een sessie die wel een slug
    // draagt die hier niet bestaat is wel een echte fout, en blijft
    // daarom als fout gelogd.
    if (slug) console.error("[webhook] unknown product on session", session.id, slug);
    else console.info("[webhook] session belongs to the other shop on this account", session.id);
    return NextResponse.json({ received: true });
  }

  const email = session.customer_details?.email ?? session.customer_email;
  if (!email) {
    console.error("[webhook] no email on session", session.id);
    return NextResponse.json({ received: true });
  }

  try {
    const existing = await readOrder(session.id);
    if (existing?.mailedAt) {
      console.info("[webhook] already delivered, skipping", session.id);
      return NextResponse.json({ received: true, duplicate: true });
    }

    const giftField = session.custom_fields?.find((f) => f.key === "gift_email");
    const giftRaw = giftField?.text?.value?.trim() ?? "";
    const giftEmail = giftRaw && giftRaw.includes("@") && giftRaw !== email ? giftRaw : null;

    const amountCents = session.amount_total ?? product.priceCents;

    // Written before the mail goes out, so a paid order is on record
    // even if everything after this fails — which is what "Link kwijt?"
    // reads. On a retry the first entry is kept: its createdAt is when
    // the order actually came in.
    if (!existing) {
      await recordOrder({
        sessionId: session.id,
        productSlug: product.slug,
        email,
        giftEmail,
        amountCents,
        currency: session.currency ?? product.currency,
        createdAt: new Date().toISOString(),
        mailedAt: null,
      });
    }

    const origin = process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL;
    // Counted from the order, not from this attempt, so every retry
    // builds the same link — see the note on the idempotency key below.
    const token = createDownloadToken(session.id, product.slug, DOWNLOAD_TTL_DAYS, session.created);

    // The ledger above is the first guard against a double delivery, but
    // it can only be as good as the moment it is read: a retry landing a
    // second after the stamp was written has been seen to read the entry
    // as it was before. The idempotency key closes that door at Resend's
    // end — same order, same mail, sent once, however often this runs.
    await sendBuyerEmail({
      to: giftEmail ? [email, giftEmail] : [email],
      title: product.title,
      downloadUrl: `${origin}/api/download/${token}`,
      idempotencyKey: `boek-${session.id}`,
    });

    // Only now is the order done. If this stamp itself fails, a retry
    // sends the mail a second time — a duplicate mail is a far smaller
    // problem than a buyer who never got one.
    await markMailed(session.id);

    // The buyer has their book; a failed notification to me must not
    // turn that into a 500 and another delivery attempt.
    try {
      await sendOwnerNotification({
        title: product.title,
        email,
        giftEmail,
        amountLabel: formatPrice(amountCents, (session.currency ?? "eur").toUpperCase()),
        sessionId: session.id,
      });
    } catch (error) {
      console.error("[webhook] owner notification failed", session.id, error);
    }

    return NextResponse.json({ received: true, delivered: true });
  } catch (error) {
    console.error("[webhook] delivery failed", session.id, error);
    // 500 so Stripe retries. The ledger makes that safe.
    return NextResponse.json({ error: "delivery failed" }, { status: 500 });
  }
}
