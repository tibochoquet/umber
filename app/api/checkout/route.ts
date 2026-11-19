import { NextResponse } from "next/server";
import { getProduct } from "../../../content/products";
import { activePrice, formatPrice, formatSaleDate } from "../../../lib/shop/pricing";
import { stripe } from "../../../lib/shop/stripe";
import { SITE_URL } from "../../../lib/site-url";

export const runtime = "nodejs";

/**
 * Starts a Checkout session.
 *
 * The browser sends a slug and nothing else. The amount is looked up
 * here, from the config, at this moment — a price posted from the client
 * is never read, so a tampered request simply buys the book at whatever
 * it genuinely costs right now.
 */
export async function POST(request: Request) {
  let slug: unknown;
  try {
    ({ slug } = await request.json());
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  const product = typeof slug === "string" ? getProduct(slug) : undefined;
  if (!product) {
    return NextResponse.json({ error: "Dit product bestaat niet." }, { status: 404 });
  }

  const price = activePrice(product);
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL;

  try {
    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      allowed_payment_method_types: ["ideal", "card"],
      locale: "nl",
      // The Stripe account is shared with another shop, so by default
      // its name and logo would sit above an Umber book. These settings
      // dress this one session instead, leaving the other shop's own
      // checkout exactly as it was. The colours and face are the shop
      // pages' own (--color-shop-bg, --color-shop-heading, Inter).
      //
      // The logo is given as a URL, not as an uploaded Stripe File:
      // file ids do not cross between test and live mode, so the file
      // version had to be re-uploaded on every switch and a stale id
      // would have failed the session — and a sale must never hang on
      // a logo. SITE_URL rather than `origin`, because a preview
      // deployment's own URL sits behind Vercel's login and Stripe
      // could not fetch it. scripts/shop/make-logo.mjs renders it.
      branding_settings: {
        display_name: "Umber Studio",
        background_color: "#fdfaf3",
        button_color: "#0b4f6c",
        font_family: "inter",
        border_style: "rectangular",
        logo: { type: "url", url: `${SITE_URL}/shop/umber-lockup.png` },
      },
      // The buyer's address is how the download link reaches them, so it
      // is collected by Stripe rather than asked for twice.
      customer_creation: "always",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: product.currency,
            unit_amount: price.cents,
            // Stripe shows this exact amount as the total. The price in
            // the config is inclusive of VAT and nothing is added on top.
            tax_behavior: "inclusive",
            product_data: {
              name: product.title,
              description: product.subtitle,
              images: [`${origin}${product.coverImage}`],
            },
          },
        },
      ],
      // The checkbox that has to be ticked before the pay button works.
      // Immediate delivery of a digital file means the buyer gives up
      // the 14-day right of withdrawal, and they have to say so.
      consent_collection: { terms_of_service: "required" },
      custom_text: {
        terms_of_service_acceptance: {
          message: `Ik wil direct toegang tot het boek en ik weet dat ik daardoor mijn herroepingsrecht verlies. Ik ga akkoord met de [algemene voorwaarden](${origin}/voorwaarden).`,
        },
        submit: {
          message: "Je krijgt het boek direct na je betaling per mail, als PDF.",
        },
      },
      custom_fields: [
        {
          key: "gift_email",
          label: { type: "custom", custom: "Cadeau? E-mailadres van de ontvanger" },
          type: "text",
          optional: true,
        },
      ],
      metadata: {
        productSlug: product.slug,
        // Written down so the webhook reports what was actually charged
        // even if the sale window has closed by the time it runs.
        priceLabel: formatPrice(price.cents),
        onSale: String(price.onSale),
      },
      success_url: `${origin}/shop/bedankt?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop/${product.slug}`,
    });

    if (!session.url) {
      return NextResponse.json({ error: "Afrekenen lukt nu niet." }, { status: 502 });
    }
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[checkout] failed", error);
    return NextResponse.json(
      { error: "Afrekenen lukt nu niet. Probeer het zo nog eens, of mail me." },
      { status: 500 },
    );
  }
}

/** Only used by the dev-time self-check in scripts/shop/check.mjs. */
export async function GET() {
  const product = getProduct("gewoon-beginnen-met-ai");
  if (!product) return NextResponse.json({ error: "no product" }, { status: 404 });
  const price = activePrice(product);
  return NextResponse.json({
    slug: product.slug,
    cents: price.cents,
    onSale: price.onSale,
    saleEnds: price.sale ? formatSaleDate(price.sale.endsAt) : null,
  });
}
