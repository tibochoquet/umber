import Image from "next/image";
import Link from "next/link";
import { getProduct } from "../../content/products";
import { activePrice, formatPrice, formatSaleDate } from "../../lib/shop/pricing";
import { shopUi } from "../../lib/data/ui-shop";
import { localeHref, type Locale } from "../../lib/i18n";

/**
 * One block on the home page for the book.
 *
 * Not a pop-up and not a site-wide banner: it sits in the flow, after
 * the work and before the process, where a visitor who has just seen
 * what Umber makes is most likely to want something they can have right
 * now. The price is resolved on the server at render time, same as
 * everywhere else.
 */
export default function BookFeature({ lang }: { lang: Locale }) {
  const copy = shopUi[lang].feature;
  const priceCopy = shopUi[lang].price;
  const product = getProduct("gewoon-beginnen-met-ai");
  if (!product) return null;
  const price = activePrice(product);

  return (
    <section id="boek" className="bg-bg-raised px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-16">
        <Link
          href={localeHref(lang, `/shop/${product.slug}`)}
          className="group block justify-self-center lg:justify-self-start"
        >
          <Image
            src={product.coverImage}
            alt={priceCopy.coverAlt.replace("{title}", product.title)}
            width={1100}
            height={1557}
            sizes="(min-width: 1024px) 17rem, 15rem"
            className="h-auto w-[15rem] shadow-[0_28px_60px_-28px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-editorial group-hover:scale-[1.03] lg:w-full"
          />
        </Link>

        <div>
          <p className="text-micro tracking-[0.15em] text-accent uppercase">{copy.eyebrow}</p>
          <h2 className="mt-4 text-h2 text-ink">{product.title}</h2>
          <p className="mt-2 text-lead text-ink-muted">{product.subtitle}</p>
          <p className="mt-5 max-w-xl text-body text-ink-muted">{product.promise}</p>

          <p className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-2">
            {price.onSale && <span className="text-small text-ink-faint line-through">{formatPrice(price.listCents, "EUR", lang)}</span>}
            <span className="text-h3 text-ink">{formatPrice(price.cents, "EUR", lang)}</span>
            <span className="text-small text-ink-faint">{priceCopy.inclVat}</span>
            {price.onSale && price.sale && (
              <span className="bg-accent px-2.5 py-1 text-micro font-semibold tracking-wide text-accent-ink uppercase">
                {priceCopy.saleUntil
                  .replace("{label}", price.sale.label)
                  .replace("{date}", formatSaleDate(price.sale.endsAt, false, lang))}
              </span>
            )}
          </p>

          {price.upcoming && (
            <p className="mt-2 text-small text-ink-faint">
              {priceCopy.upcoming
                .replace("{label}", price.upcoming.label)
                .replace("{date}", formatSaleDate(price.upcoming.startsAt, true, lang))
                .replace("{price}", formatPrice(price.upcoming.priceCents, "EUR", lang))}
            </p>
          )}

          <Link
            href={localeHref(lang, `/shop/${product.slug}`)}
            className="group mt-8 inline-flex min-h-12 items-center gap-2 border border-border-strong px-6 text-small tracking-[0.1em] text-ink uppercase transition-colors hover:border-accent-strong hover:text-accent-strong"
          >
            {copy.view}
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
