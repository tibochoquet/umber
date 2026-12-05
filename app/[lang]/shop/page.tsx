import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducts } from "../../../content/products-i18n";
import { activePrice, formatPrice, formatSaleDate } from "../../../lib/shop/pricing";
import { shopUi } from "../../../lib/data/ui-shop";
import { isLocale, localeHref } from "../../../lib/i18n";
import { localeAlternates } from "../../../lib/metadata";
import { site } from "../../../lib/data/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: "Shop — Umber",
    description: shopUi[lang].index.metaDescription,
    alternates: localeAlternates(lang, "/shop"),
  };
}

export default async function ShopPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = shopUi[lang].index;
  const bookCopy = shopUi[lang].price;
  const feature = shopUi[lang].feature;
  const products = getProducts(lang);

  return (
    <div className="bg-shop-bg text-shop-ink">
      <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="font-display text-[2.25rem] leading-tight text-shop-heading sm:text-[3rem]">{copy.title}</h1>
        <p className="mt-4 max-w-xl text-shop-lead text-shop-muted">
          {copy.intro}
        </p>

        {/* Een kaart is zo hoog als hij moet zijn en niet hoger: het
            omslag staat in een vak van vaste hoogte met de hele kaft
            erin (object-contain, geen bijsnijden), zodat drie boeken
            naast elkaar in één oogopslag te zien zijn in plaats van één
            boek dat niet eens in beeld past. De belofte van het boek
            staat op de boekpagina zelf — hier alleen wat je nodig hebt
            om te kiezen. */}
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const price = activePrice(product);
            return (
              <li key={product.slug} className="border border-shop-border bg-shop-surface">
                <Link
                  href={localeHref(lang, `/shop/${product.slug}`)}
                  className="group flex h-full flex-col focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-shop-coral-ink"
                >
                  <div className="flex h-48 items-center justify-center border-b border-shop-border bg-shop-bg p-5 sm:h-56">
                    <Image
                      src={product.coverImage}
                      alt={bookCopy.coverAlt.replace("{title}", product.title)}
                      width={1100}
                      height={1557}
                      priority
                      sizes="160px"
                      className="h-full w-auto rounded-[2px] shadow-[0_12px_26px_-14px_rgba(19,48,61,0.6)] transition-transform duration-500 ease-editorial group-hover:-translate-y-1"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-[1.375rem] leading-tight text-shop-heading group-hover:text-shop-coral-ink">
                      {product.title}
                    </h2>
                    <p className="mt-1 text-shop-body text-shop-muted">{product.subtitle}</p>

                    <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      {price.onSale && (
                        <span className="text-shop-small text-shop-muted line-through">
                          {formatPrice(price.listCents, "EUR", lang)}
                        </span>
                      )}
                      <span className="text-[1.375rem] font-semibold text-shop-heading">{formatPrice(price.cents, "EUR", lang)}</span>
                      <span className="text-sm text-shop-muted">{bookCopy.inclVat}</span>
                    </p>

                    {price.onSale && price.sale && (
                      <span className="mt-3 inline-block self-start bg-shop-yellow px-3 py-1.5 text-sm font-semibold text-shop-badge-ink">
                        {bookCopy.saleUntil
                          .replace("{label}", price.sale.label)
                          .replace("{date}", formatSaleDate(price.sale.endsAt, false, lang))}
                      </span>
                    )}
                    {price.upcoming && (
                      <span className="mt-3 block text-sm text-shop-muted">
                        {bookCopy.upcoming
                          .replace("{label}", price.upcoming.label)
                          .replace("{date}", formatSaleDate(price.upcoming.startsAt, true, lang))
                          .replace("{price}", formatPrice(price.upcoming.priceCents, "EUR", lang))}
                      </span>
                    )}

                    {/* mt-auto: de knop zakt naar de onderkant van de
                        kaart, zodat hij bij elk boek op dezelfde hoogte
                        staat ook als de ene titel twee regels pakt. */}
                    <span className="mt-auto inline-flex min-h-11 items-center pt-4 text-shop-body font-semibold text-shop-heading underline underline-offset-4">
                      {feature.view}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* One quiet line instead of empty placeholder cards for books
            that do not exist yet. */}
        <p className="mt-12 border-t border-shop-border pt-8 text-shop-body text-shop-muted">
          {copy.morePrefix}{" "}
          <a href={`mailto:${site.email}`} className="text-shop-heading underline underline-offset-4">
            {site.email}
          </a>
          {copy.moreSuffix}
        </p>
      </div>
    </div>
  );
}
