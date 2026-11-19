import { NextResponse } from "next/server";
import { getProduct } from "../../../content/products";
import { sendBuyerEmail } from "../../../lib/shop/mail";
import { tooMany } from "../../../lib/shop/rate-limit";
import { stripe } from "../../../lib/shop/stripe";
import { createDownloadToken } from "../../../lib/shop/tokens";
import { SITE_URL } from "../../../lib/site-url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Sends a fresh download link to the address an order was placed with.
 *
 * It answers identically whether or not that address ever bought
 * anything. Saying "we don't know that address" would turn the form
 * into a way of checking who owns the book, and the honest answer the
 * buyer needs ("check your mail") is the same either way.
 */
const ALWAYS = "Als er een bestelling bij dit e-mailadres hoort, is er een nieuwe link onderweg. Kijk ook even in je map ongewenste mail.";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (tooMany(`ip:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ message: "Even wachten, je hebt het al een paar keer geprobeerd." }, { status: 429 });
  }

  let email: unknown;
  try {
    ({ email } = await request.json());
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  const address = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!address || !address.includes("@") || address.length > 320) {
    return NextResponse.json({ error: "Vul een geldig e-mailadres in." }, { status: 400 });
  }

  if (tooMany(`mail:${address}`, 3, 60 * 60 * 1000)) {
    return NextResponse.json({ message: ALWAYS });
  }

  try {
    const origin = process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL;
    // customer_creation: "always" on checkout means every purchase has a
    // Customer, so the address is enough to find the sessions again.
    const customers = await stripe().customers.list({ email: address, limit: 5 });

    for (const customer of customers.data) {
      const sessions = await stripe().checkout.sessions.list({ customer: customer.id, limit: 20 });
      for (const session of sessions.data) {
        if (session.payment_status !== "paid") continue;
        const product = getProduct(session.metadata?.productSlug ?? "");
        if (!product) continue;

        await sendBuyerEmail({
          to: [address],
          title: product.title,
          downloadUrl: `${origin}/api/download/${createDownloadToken(session.id, product.slug)}`,
          subjectPrefix: "Je nieuwe link: ",
        });
        // One mail is enough even if someone bought twice.
        return NextResponse.json({ message: ALWAYS });
      }
    }
  } catch (error) {
    // Logged, not surfaced: the caller gets the same sentence either way.
    console.error("[link-opnieuw] lookup failed", error);
  }

  return NextResponse.json({ message: ALWAYS });
}
