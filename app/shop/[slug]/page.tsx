import type { Metadata } from "next";
import Image from "next/image";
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

type Tone = "bg" | "cool" | "deep" | "warm";

const TONES: Record<Tone, string> = {
  bg: "bg-shop-bg",
  cool: "shop-band-cool bg-shop-bg",
  // Deze drie klassen staan in globals.css en zetten de shop-tokens
  // voor alles binnen de band opnieuw — zie de toelichting daar.
  deep: "shop-band-deep bg-shop-bg",
  warm: "shop-band-warm bg-shop-bg",
};

/**
 * Eén sectie, in een band die de hele breedte pakt, met de kolom van de
 * pagina erbinnen.
 *
 * Deze pagina is lang, en in één crèmekleur van boven tot onder las hij
 * als één muur tekst: je zag niet waar het ene onderwerp ophield. De
 * banden wisselen elkaar af — crème, wit, donkerblauw, warm — en geen
 * twee buren zijn hetzelfde, dus de scheiding is de kleur zelf en er is
 * geen streepje meer voor nodig.
 *
 * Niets binnen een band weet in welke band het staat: de kleuren komen
 * uit dezelfde tokens als altijd, alleen opnieuw gezet. Een sectie
 * verhuist dus van band door één woord hier te veranderen.
 */
function Band({
  tone = "bg",
  id,
  labelledBy,
  className = "",
  children,
}: {
  tone?: Tone;
  id?: string;
  labelledBy?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={TONES[tone]}>
      <div className={`mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20 ${className}`}>{children}</div>
    </section>
  );
}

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
    <div className="text-shop-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1 — Hero. De foto is de sectie, niet een plaatje erin: hij loopt
          van rand tot rand en het boek staat erin, met een lange schaduw
          naar rechtsonder die het licht uit het raam links volgt.

          Twee sluiers eroverheen, want tekst op een foto is nooit vanzelf
          leesbaar en deze lezer is 60-plus. Op een breed scherm loopt de
          sluier van links naar rechts: links, waar de tekst staat, is het
          vrijwel dicht, rechts blijft de kamer open en staat het boek. Op
          een telefoon kan dat niet naast elkaar, dus daar loopt dezelfde
          sluier van boven naar beneden: bovenin blijft de kamer te zien
          met het boek erin, onderin is het dicht en staat de tekst.
          Gemeten op de echte pixels achter elke regel, zie README. */}
      <section className="shop-band-photo relative isolate overflow-hidden bg-shop-bg">
        <Image
          src="/shop/woonkamer.webp"
          alt=""
          aria-hidden="true"
          fill
          priority
          quality={90}
          sizes="100vw"
          // Een smal scherm snijdt een liggende foto tot een strook, en in
          // het midden van deze foto zit niets dan muur: dan is het geen
          // kamer meer maar een beige vlak. Op een telefoon staat de
          // uitsnede daarom rechts, waar de kast, de lamp en de plant
          // staan — dat is wat de foto herkenbaar maakt. Vanaf lg is de
          // hele breedte in beeld en mag hij weer in het midden staan.
          className="object-cover object-[76%_58%] lg:object-[50%_72%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-shop-bg/0 via-shop-bg/45 via-[20%] to-shop-bg to-[31%] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-r from-shop-bg from-[50%] via-shop-bg/55 via-[68%] to-shop-bg/0 to-[82%] lg:block"
        />

        <div className="relative mx-auto w-full max-w-5xl px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-20 lg:min-h-[36rem]">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:items-center lg:gap-10">
            {/* Op een telefoon staat het boek boven de tekst (order-1), op
                een breed scherm ernaast. Alleen de volgorde in beeld
                wisselt; in de DOM blijft de tekst eerst, dus de
                tabvolgorde en wat een schermlezer voorleest veranderen
                niet. */}
            <div className="order-2 lg:order-1 lg:py-10">
              {/* De terugkoppeling hoort bij de tekst en niet bovenaan de
                  foto. Op een breed scherm staat hij daardoor gewoon
                  linksboven, op de dichte kant van de sluier. Op een
                  telefoon zou bovenaan betekenen: boven op de open kamer,
                  en daar viel hij precies op een donkergroen blad —
                  1.0:1, oftewel niet te zien. Hier staat hij op de dichte
                  onderhelft, bij de tekst waar hij bij hoort. */}
              <Link
                href="/shop"
                className="inline-flex min-h-11 items-center text-shop-small text-shop-muted underline underline-offset-4 hover:text-shop-heading"
              >
                ← Terug naar de shop
              </Link>

              <h1 className="mt-2 font-display text-[2.25rem] leading-[1.1] text-shop-heading sm:text-[3rem]">
                {product.title}
              </h1>
              <p className="mt-3 text-shop-lead text-shop-ink">{product.subtitle}</p>
              <p className="mt-5 max-w-xl text-shop-body text-shop-muted">{product.promise}</p>

              <div id="koop-hero" className="mt-7">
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

            <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
              <BookMockup
                product={product}
                priority
                elevated
                className="w-[56%] max-w-[13rem] sm:max-w-[15rem] lg:w-full lg:max-w-[17rem]"
                sizes="(min-width: 1024px) 17rem, 13rem"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Is dit iets voor jou? */}
      <Band tone="cool" labelledBy="voor-wie">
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
      </Band>

      {/* 3 — Wat je leert */}
      <Band tone="bg" labelledBy="wat-je-leert">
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
      </Band>

      {/* 4 — Kijk in het boek */}
      <Band tone="deep" labelledBy="kijk-in-het-boek">
        <h2 id="kijk-in-het-boek" className={H2}>
          Kijk in het boek
        </h2>
        <p className="mt-3 max-w-xl text-shop-body text-shop-muted">
          Acht echte pagina&apos;s uit het boek. Zo ziet een opdracht eruit.
        </p>
        <div className="mt-8">
          <PageViewer product={product} />
        </div>
      </Band>

      {/* 5 — Gratis voorbeeld */}
      <Band tone="warm" id="voorbeeld" labelledBy="voorbeeld-titel">
        <h2 id="voorbeeld-titel" className={H2}>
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
      </Band>

      {/* 6 — Wat zit erin */}
      <Band tone="cool" labelledBy="wat-zit-erin">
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
      </Band>

      {/* 7 — Wat heb je nodig */}
      <Band tone="bg" labelledBy="wat-nodig">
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
      </Band>

      {/* 8 — Veelgestelde vragen */}
      <Band tone="cool" labelledBy="vragen">
        <h2 id="vragen" className={H2}>
          Veelgestelde vragen
        </h2>
        <div className="mt-8">
          <Faq items={product.faq} />
        </div>
      </Band>

      {/* 9 — Over de maker. Elke zin hier is door Tibo na te kijken,
          zie README ("Teksten om na te lopen"). */}
      <Band tone="deep" labelledBy="over-de-maker">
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
      </Band>

      {/* 10 — Reviews. Verschijnt pas als er echte reviews zijn. */}
      <Reviews reviews={product.reviews} />

      {/* 11 — Tweede koopknop */}
      <Band tone="warm" labelledBy="koop">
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

        {/* Ruimte onder de laatste band, zodat de vaste koopbalk op een
            telefoon de knop erboven niet afdekt. Binnen de band, zodat
            het dezelfde kleur houdt. */}
        <div aria-hidden="true" className="h-16 lg:h-0" />
      </Band>

      <StickyBuyBar slug={product.slug} cents={price.cents} listCents={price.listCents} />
    </div>
  );
}
