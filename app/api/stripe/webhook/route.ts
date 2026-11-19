import type Stripe from "stripe";
import { NextResponse } from "next/server";
import { getProduct } from "../../../../content/products";
import { env } from "../../../../lib/shop/env";
import { sendBuyerEmail, sendOwnerNotification } from "../../../../lib/shop/mail";
import { formatPrice } from "../../../../lib/shop/pricing";
import { alreadyDelivered, recordOrder } from "../../../../lib/shop/storage";
import { stripe } from "../../../../lib/shop/stripe";
import { createDownloadToken } from "../../../../lib/shop/tokens";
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
 * signature has been checked, and happens exactly once per session: the
 * ledger entry is written first and checked before any mail goes out, so
 * Stripe's retries (which are guaranteed, and normal) cannot send a
 * buyer the same book twice.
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
    console.error("[webhook] unknown product on session", session.id, slug);
    return NextResponse.json({ received: true });
  }

  const email = session.customer_details?.email ?? session.customer_email;
  if (!email) {
    console.error("[webhook] no email on session", session.id);
    return NextResponse.json({ received: true });
  }

  try {
    if (await alreadyDelivered(session.id)) {
      console.info("[webhook] already delivered, skipping", session.id);
      return NextResponse.json({ received: true, duplicate: true });
    }

    const giftField = session.custom_fields?.find((f) => f.key === "gift_email");
    const giftRaw = giftField?.text?.value?.trim() ?? "";
    const giftEmail = giftRaw && giftRaw.includes("@") && giftRaw !== email ? giftRaw : null;

    const amountCents = session.amount_total ?? product.priceCents;

    // Written before the mail is sent. If the mail then fails, the order
    // is still on record and the buyer can use "Link kwijt?" — far
    // better than a crash here causing a retry that delivers twice.
    await recordOrder({
      sessionId: session.id,
      productSlug: product.slug,
      email,
      giftEmail,
      amountCents,
      currency: session.currency ?? product.currency,
      createdAt: new Date().toISOString(),
    });

    const origin = process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL;
    const downloadUrl = `${origin}/api/download/${createDownloadToken(session.id, product.slug)}`;

    await sendBuyerEmail({
      to: giftEmail ? [email, giftEmail] : [email],
      title: product.title,
      downloadUrl,
    });

    await sendOwnerNotification({
      title: product.title,
      email,
      giftEmail,
      amountLabel: formatPrice(amountCents, (session.currency ?? "eur").toUpperCase()),
      sessionId: session.id,
    });

    return NextResponse.json({ received: true, delivered: true });
  } catch (error) {
    console.error("[webhook] delivery failed", session.id, error);
    // 500 so Stripe retries. The ledger makes that safe.
    return NextResponse.json({ error: "delivery failed" }, { status: 500 });
  }
}
