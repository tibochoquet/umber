import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocalisedProduct } from "../../../../content/products-i18n";
import { shopUi } from "../../../../lib/data/ui-shop";
import { site } from "../../../../lib/data/site";
import { isLocale, localeHref } from "../../../../lib/i18n";
import { stripe } from "../../../../lib/shop/stripe";
import { createDownloadToken } from "../../../../lib/shop/tokens";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: isLocale(lang) ? shopUi[lang].thanks.metaTitle : "Umber",
    // Nothing to index: it only means anything with a session id on it.
    robots: { index: false, follow: false },
  };
}

export const dynamic = "force-dynamic";

/**
 * Shown after Stripe sends the buyer back.
 *
 * The page checks with Stripe that the session really was paid before it
 * offers a download — landing here is not proof of anything on its own,
 * and the mail (sent by the webhook) stays the real delivery. The button
 * here is a convenience for the person who is still at their desk.
 */
export default async function BedanktPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = shopUi[lang].thanks;
  const { session_id: sessionId } = await searchParams;

  let downloadUrl: string | null = null;
  let email: string | null = null;
  let title: string | null = null;

  if (sessionId) {
    try {
      const session = await stripe().checkout.sessions.retrieve(sessionId);
      const product = getLocalisedProduct(lang, session.metadata?.productSlug ?? "");
      if (session.payment_status === "paid" && product) {
        downloadUrl = `/api/download/${createDownloadToken(session.id, product.slug)}`;
        email = session.customer_details?.email ?? null;
        title = product.title;
      }
    } catch {
      // Falls through to the "check your mail" version of the page,
      // which is the honest answer when we cannot reach Stripe.
    }
  }

  return (
    <div className="bg-shop-bg text-shop-ink">
      <div className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
        <h1 className="font-display text-[2.25rem] leading-tight text-shop-heading sm:text-[2.75rem]">
          {copy.heading}
        </h1>

        {downloadUrl ? (
          <>
            <p className="mt-5 text-shop-lead text-shop-ink">
              {title ? copy.paidWith.replace("{title}", title) : copy.paid}
            </p>
            <p className="mt-4 text-shop-body text-shop-muted">
              {email ? copy.alsoByMailTo.replace("{email}", email) : copy.alsoByMail}
            </p>
            <a
              href={downloadUrl}
              className="mt-8 inline-flex min-h-[3.5rem] items-center justify-center bg-shop-heading px-7 text-[1.125rem] font-semibold text-shop-contrast transition-colors hover:bg-shop-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-shop-coral-ink"
            >
              {copy.download}
            </a>
          </>
        ) : (
          <>
            <p className="mt-5 text-shop-lead text-shop-ink">{copy.checkMail}</p>
            <p className="mt-4 text-shop-body text-shop-muted">
              {copy.pendingBody}
            </p>
          </>
        )}

        <div className="mt-12 border-t border-shop-border pt-8">
          <h2 className="text-[1.125rem] font-semibold text-shop-ink">{copy.noMailHeading}</h2>
          <p className="mt-3 text-shop-body text-shop-muted">
            {copy.noMailPrefix}{" "}
            <Link
              href={localeHref(lang, "/shop/link-kwijt")}
              className="text-shop-heading underline underline-offset-4"
            >
              {copy.lostLink}
            </Link>{" "}
            {copy.noMailMiddle}{" "}
            <a href={`mailto:${site.email}`} className="text-shop-heading underline underline-offset-4">
              {site.email}
            </a>
            {copy.noMailSuffix}
          </p>
        </div>
      </div>
    </div>
  );
}
