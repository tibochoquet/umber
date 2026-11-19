import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../../content/products";
import { activePrice, formatPrice, formatSaleDate, priceValidUntil } from "../../../lib/shop/pricing";
import { SITE_URL } from "../../../lib/site-url";
import BookMockup, { TabletMockup } from "../../../components/shop/BookMockup";
import BuyButton from "../../../components/shop/BuyButton";
import Faq from "../../../components/shop/Faq";
import PageViewer from "../../../components/shop/PageViewer";
import Price from "../../../components/shop/Price";
import Reviews from "../../../components/shop/Reviews";
import StickyBuyBar from "../../../components/shop/StickyBuyBar";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Niet gevonden — Umber", robots: { index: false, follow: true } };

  return {
    title: `${product.title} — ${product.subtitle}`,
    description: product.description,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.title} — ${product.subtitle}`,
      description: product.description,
      url: `${SITE_URL}/shop/${product.slug}`,
      images: [{ url: product.coverImage, width: 1100, height: 1557, alt: `Omslag van ${product.title}` }],
    },
  };
}

// Reused by every section heading on the page.
const H2 = "font-display text-[1.75rem] leading-tight text-shop-heading sm:text-[2.125rem]";
const SECTION = "border-t border-shop-border py-12 sm:py-16";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  // Server-side, at render time. The buy button only ever carries this
  // as a label; /api/checkout works it out again when it makes the session.
  const price = activePrice(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: `${SITE_URL}${product.coverImage}`,
    brand: { "@type": "Brand", name: "Umber Studio" },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/shop/${product.slug}`,
      priceCurrency: product.currency.toUpperCase(),
      price: (price.cents / 100).toFixed(2),
      priceValidUntil: priceValidUntil(price, product),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <div className="bg-shop-bg text-shop-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto w-full max-w-5xl px-5 pb-28 sm:px-8 lg:pb-16">
        {/* 1 — Hero */}
        <section className="pt-10 sm:pt-16">
          <Link
            href="/shop"
            className="inline-flex min-h-11 items-center text-shop-small text-shop-muted underline underline-offset-4 hover:text-shop-heading"
          >
            ← Terug naar de shop
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_minmax(0,22rem)] lg:items-start lg:gap-14">
            <div>
              <h1 className="font-display text-[2.25rem] leading-[1.1] text-shop-heading sm:text-[3rem]">
                {product.title}
              </h1>
              <p className="mt-3 text-shop-lead text-shop-ink">{product.subtitle}</p>
              <p className="mt-5 max-w-xl text-shop-body text-shop-muted">{product.promise}</p>

              <div id="koop-hero" className="mt-8">
                <Price price={price} />
                <BuyButton slug={product.slug} cents={price.cents} className="mt-5" />
                <p className="mt-3 text-shop-small text-shop-muted">
                  Direct na betaling in je mailbox · PDF · betaal met iDEAL
                </p>
                <p className="mt-4">
                  <a
                    href="#voorbeeld"
                    className="inline-flex min-h-11 items-center text-shop-body font-medium text-shop-heading underline underline-offset-4 hover:text-shop-coral-ink"
                  >
                    Bekijk eerst gratis een voorbeeld
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:pt-4">
              <BookMockup product={product} priority />
            </div>
          </div>
        </section>

        {/* 2 — Is dit iets voor jou? */}
        <section className={SECTION} aria-labelledby="voor-wie">
          <h2 id="voor-wie" className={H2}>
            Is dit iets voor jou?
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">
            <div>
              <h3 className="text-[1.125rem] font-semibold text-shop-ink">Ja, als je dit herkent</h3>
              <ul className="mt-4 space-y-3">
                {product.forYou.map((line) => (
                  <li key={line} className="flex gap-3 text-shop-body text-shop-muted">
                    <span aria-hidden="true" className="mt-[0.35em] h-2 w-2 shrink-0 rounded-full bg-shop-heading" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[1.125rem] font-semibold text-shop-ink">Nee, dit boek is niet voor je als</h3>
              <ul className="mt-4 space-y-3">
                {product.notForYou.map((line) => (
                  <li key={line} className="flex gap-3 text-shop-body text-shop-muted">
                    <span aria-hidden="true" className="mt-[0.35em] h-2 w-2 shrink-0 rounded-full bg-shop-border" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3 — Wat je leert */}
        <section className={SECTION} aria-labelledby="wat-je-leert">
          <h2 id="wat-je-leert" className={H2}>
            Wat je leert
          </h2>
          <p className="mt-3 max-w-xl text-shop-body text-shop-muted">
            Negen korte hoofdstukken. Elk hoofdstuk eindigt met iets wat je zelf hebt gemaakt.
          </p>
          <ol className="mt-8 divide-y divide-shop-border border-y border-shop-border">
            {product.chapters.map((chapter) => (
              <li key={chapter.number} className="flex gap-5 py-5">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-shop-yellow text-[1.0625rem] font-bold text-shop-ink"
                >
                  {chapter.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.125rem] font-semibold text-shop-ink">{chapter.title}</h3>
                  <p className="mt-1 text-shop-body text-shop-muted">{chapter.summary}</p>
                  <p className="mt-1 text-shop-small text-shop-muted">Tijd: {chapter.time}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 4 — Kijk in het boek */}
        <section className={SECTION} aria-labelledby="kijk-in-het-boek">
          <h2 id="kijk-in-het-boek" className={H2}>
            Kijk in het boek
          </h2>
          <p className="mt-3 max-w-xl text-shop-body text-shop-muted">
            Acht echte pagina&apos;s uit het boek. Zo ziet een opdracht eruit.
          </p>
          <div className="mt-8">
            <PageViewer product={product} />
          </div>
        </section>

        {/* 5 — Gratis voorbeeld */}
        <section className={SECTION} aria-labelledby="voorbeeld" id="voorbeeld">
          <div className="border border-shop-border bg-shop-surface p-6 sm:p-10">
            <h2 id="voorbeeld" className={H2}>
              Lees eerst gratis een stuk
            </h2>
            <p className="mt-3 max-w-xl text-shop-body text-shop-muted">
              Het voorbeeld is 17 pagina&apos;s: de inleiding en het hele eerste hoofdstuk. Je hoeft geen e-mailadres
              achter te laten, je kunt het meteen openen.
            </p>
            <a
              href={product.samplePath}
              download
              className="mt-6 inline-flex min-h-[3.5rem] items-center justify-center border-2 border-shop-heading px-7 text-[1.125rem] font-semibold text-shop-heading transition-colors hover:bg-shop-heading hover:text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-shop-coral-ink"
            >
              Download het gratis voorbeeld (PDF)
            </a>
          </div>
        </section>

        {/* 6 — Wat zit erin */}
        <section className={SECTION} aria-labelledby="wat-zit-erin">
          <h2 id="wat-zit-erin" className={H2}>
            Wat zit erin
          </h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-start">
            <div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-shop-border pb-6">
                <div>
                  <dt className="text-shop-small text-shop-muted">Omvang</dt>
                  <dd className="mt-1 text-[1.125rem] font-semibold text-shop-ink">{product.pages} pagina&apos;s</dd>
                </div>
                <div>
                  <dt className="text-shop-small text-shop-muted">Bestand</dt>
                  <dd className="mt-1 text-[1.125rem] font-semibold text-shop-ink">{product.format}</dd>
                </div>
                <div>
                  <dt className="text-shop-small text-shop-muted">Lezen op</dt>
                  <dd className="mt-1 text-[1.125rem] font-semibold text-shop-ink">
                    Tablet, telefoon, computer of uitgeprint
                  </dd>
                </div>
                <div>
                  <dt className="text-shop-small text-shop-muted">Taal</dt>
                  <dd className="mt-1 text-[1.125rem] font-semibold text-shop-ink">Nederlands</dd>
                </div>
              </dl>
              <ul className="mt-6 space-y-3">
                {product.extras.map((line) => (
                  <li key={line} className="flex gap-3 text-shop-body text-shop-muted">
                    <span aria-hidden="true" className="mt-[0.35em] h-2 w-2 shrink-0 rounded-full bg-shop-heading" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <TabletMockup
                src={product.preview[2].src}
                alt={`${product.title} op een tablet: ${product.preview[2].caption}`}
              />
              <p className="mt-4 text-center text-shop-small text-shop-muted">
                Veel lezers leggen het boek op een tablet naast zich.
              </p>
            </div>
          </div>
        </section>

        {/* 7 — Wat heb je nodig */}
        <section className={SECTION} aria-labelledby="wat-nodig">
          <h2 id="wat-nodig" className={H2}>
            Wat heb je nodig
          </h2>
          <ul className="mt-6 max-w-2xl space-y-3">
            {product.requirements.map((line) => (
              <li key={line} className="flex gap-3 text-shop-body text-shop-muted">
                <span aria-hidden="true" className="mt-[0.35em] h-2 w-2 shrink-0 rounded-full bg-shop-heading" />
                {line}
              </li>
            ))}
          </ul>
        </section>

        {/* 8 — Veelgestelde vragen */}
        <section className={SECTION} aria-labelledby="vragen">
          <h2 id="vragen" className={H2}>
            Veelgestelde vragen
          </h2>
          <div className="mt-8">
            <Faq items={product.faq} />
          </div>
        </section>

        {/* 9 — Garantie */}
        <section className={SECTION} aria-labelledby="garantie">
          <div className="border-l-4 border-shop-yellow bg-shop-surface p-6 sm:p-8">
            <h2 id="garantie" className={H2}>
              Niet tevreden? Geld terug
            </h2>
            <p className="mt-3 max-w-xl text-shop-body text-shop-muted">
              Mail me binnen 14 dagen en je krijgt je geld terug. Je hoeft niet uit te leggen waarom. Dit doe ik
              vrijwillig, naast de wettelijke regels die in de{" "}
              <Link href="/voorwaarden" className="text-shop-heading underline underline-offset-4">
                algemene voorwaarden
              </Link>{" "}
              staan.
            </p>
          </div>
        </section>

        {/* 10 — Over de maker. Elke zin hier is door Tibo na te kijken,
            zie README ("Teksten om na te lopen"). */}
        <section className={SECTION} aria-labelledby="over-de-maker">
          <h2 id="over-de-maker" className={H2}>
            Wie dit boek maakte
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-shop-body text-shop-muted">
            <p>
              Ik ben Tibo, van Umber Studio. Ik werk elke dag met AI: voor video, voor websites en voor foto&apos;s.
            </p>
            <p>
              Ik maakte deze gids omdat uitleg over AI voor beginners onnodig ingewikkeld is. Alles in het boek heb ik
              zelf gedaan voordat het erin kwam: de schermafbeeldingen en de voorbeeldantwoorden komen uit echte
              gesprekken met de app.
            </p>
          </div>
        </section>

        {/* 11 — Reviews. Verschijnt pas als er echte reviews zijn. */}
        <Reviews reviews={product.reviews} />

        {/* 12 — Tweede koopknop */}
        <section className={SECTION} aria-labelledby="koop">
          <h2 id="koop" className={H2}>
            Gewoon beginnen
          </h2>
          <p className="mt-3 max-w-xl text-shop-body text-shop-muted">
            Je krijgt het boek direct na je betaling per mail. De downloadlink blijft 60 dagen werken.
          </p>
          <div className="mt-6">
            <Price price={price} />
            <BuyButton slug={product.slug} cents={price.cents} className="mt-5" />
            <p className="mt-3 text-shop-small text-shop-muted">
              Direct na betaling in je mailbox · PDF · betaal met iDEAL
            </p>
            {price.onSale && price.sale && (
              <p className="mt-2 text-shop-small text-shop-muted">
                Daarna is de prijs weer {formatPrice(price.listCents)}, vanaf{" "}
                {formatSaleDate(price.sale.endsAt)}.
              </p>
            )}
          </div>
        </section>
      </div>

      <StickyBuyBar slug={product.slug} cents={price.cents} listCents={price.listCents} />
    </div>
  );
}
