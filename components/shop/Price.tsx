import { formatPrice, formatSaleDate, type ActivePrice } from "../../lib/shop/pricing";
import { shopUi } from "../../lib/data/ui-shop";
import type { Locale } from "../../lib/i18n";

/**
 * The price, and only what is true about it.
 *
 * Before the sale starts it says one quiet line about it. During the
 * sale it strikes through the real former price — which the book has
 * genuinely been sold at since launch — and names the day it ends.
 * There is no countdown, no stock figure and no "x people bought this":
 * none of that would be a fact.
 */
export default function Price({
  price,
  lang,
  size = "large",
}: {
  price: ActivePrice;
  lang: Locale;
  size?: "large" | "small";
}) {
  const copy = shopUi[lang].price;
  const big = size === "large";

  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        {price.onSale && (
          <span className={`text-shop-muted line-through ${big ? "text-xl" : "text-shop-small"}`}>
            {formatPrice(price.listCents, "EUR", lang)}
          </span>
        )}
        <span
          className={`font-semibold text-shop-heading ${big ? "text-[2.25rem] leading-none sm:text-[2.75rem]" : "text-xl"}`}
        >
          {formatPrice(price.cents, "EUR", lang)}
        </span>
        <span className={`text-shop-muted ${big ? "text-shop-small" : "text-sm"}`}>{copy.inclVat}</span>
      </p>

      {price.onSale && price.sale && (
        <p className="mt-2 inline-flex items-center gap-2 bg-shop-yellow px-3 py-1.5 text-shop-small font-semibold text-shop-badge-ink">
          {copy.saleUntil.replace("{label}", price.sale.label).replace("{date}", formatSaleDate(price.sale.endsAt, false, lang))}
        </p>
      )}

      {price.upcoming && (
        <p className="mt-2 text-shop-small text-shop-muted">
          {copy.upcoming
            .replace("{label}", price.upcoming.label)
            .replace("{date}", formatSaleDate(price.upcoming.startsAt, true, lang))
            .replace("{price}", formatPrice(price.upcoming.priceCents, "EUR", lang))}
        </p>
      )}
    </div>
  );
}
