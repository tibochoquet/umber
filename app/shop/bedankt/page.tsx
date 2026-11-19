import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "../../../content/products";
import { stripe } from "../../../lib/shop/stripe";
import { createDownloadToken } from "../../../lib/shop/tokens";

export const metadata: Metadata = {
  title: "Bedankt voor je bestelling — Umber",
  // Nothing to index: it only means anything with a session id on it.
  robots: { index: false, follow: false },
};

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
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;

  let downloadUrl: string | null = null;
  let email: string | null = null;
  let title: string | null = null;

  if (sessionId) {
    try {
      const session = await stripe().checkout.sessions.retrieve(sessionId);
      const product = getProduct(session.metadata?.productSlug ?? "");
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
          Bedankt voor je bestelling
        </h1>

        {downloadUrl ? (
          <>
            <p className="mt-5 text-shop-lead text-shop-ink">
              Je betaling is gelukt{title ? ` en ${title} staat klaar` : ""}.
            </p>
            <p className="mt-4 text-shop-body text-shop-muted">
              Je krijgt het boek ook per mail{email ? `, op ${email}` : ""}. Zie je niets? Kijk dan even in je map
              ongewenste mail. De link in die mail blijft 60 dagen werken.
            </p>
            <a
              href={downloadUrl}
              className="mt-8 inline-flex min-h-[3.5rem] items-center justify-center bg-shop-heading px-7 text-[1.125rem] font-semibold text-white transition-colors hover:bg-shop-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-shop-coral-ink"
            >
              Download het boek nu (PDF)
            </a>
          </>
        ) : (
          <>
            <p className="mt-5 text-shop-lead text-shop-ink">Check je mail.</p>
            <p className="mt-4 text-shop-body text-shop-muted">
              Zodra je betaling binnen is, sturen we het boek naar het e-mailadres dat je hebt ingevuld. Dat is meestal
              binnen een minuut. Zie je niets? Kijk dan even in je map ongewenste mail.
            </p>
          </>
        )}

        <div className="mt-12 border-t border-shop-border pt-8">
          <h2 className="text-[1.125rem] font-semibold text-shop-ink">Geen mail gekregen?</h2>
          <p className="mt-3 text-shop-body text-shop-muted">
            Vraag een nieuwe link aan op{" "}
            <Link href="/shop/link-kwijt" className="text-shop-heading underline underline-offset-4">
              Link kwijt?
            </Link>{" "}
            of mail me op{" "}
            <a href="mailto:tibo@umberstudio.nl" className="text-shop-heading underline underline-offset-4">
              tibo@umberstudio.nl
            </a>
            . Ik antwoord zelf.
          </p>
        </div>
      </div>
    </div>
  );
}
