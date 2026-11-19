import { formatPrice, formatSaleDate, type ActivePrice } from "../../lib/shop/pricing";

/**
 * The price, and only what is true about it.
 *
 * Before the sale starts it says one quiet line about it. During the
 * sale it strikes through the real former price — which the book has
 * genuinely been sold at since launch — and names the day it ends.
 * There is no countdown, no stock figure and no "x people bought this":
 * none of that would be a fact.
 */
export default function Price({ price, size = "large" }: { price: ActivePrice; size?: "large" | "small" }) {
  const big = size === "large";

  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        {price.onSale && (
          <span className={`text-shop-muted line-through ${big ? "text-xl" : "text-shop-small"}`}>
            {formatPrice(price.listCents)}
          </span>
        )}
        <span
          className={`font-semibold text-shop-heading ${big ? "text-[2.25rem] leading-none sm:text-[2.75rem]" : "text-xl"}`}
        >
          {formatPrice(price.cents)}
        </span>
        <span className={`text-shop-muted ${big ? "text-shop-small" : "text-sm"}`}>incl. btw</span>
      </p>

      {price.onSale && price.sale && (
        <p className="mt-2 inline-flex items-center gap-2 bg-shop-yellow px-3 py-1.5 text-shop-small font-semibold text-shop-ink">
          {price.sale.label} — tot en met {formatSaleDate(price.sale.endsAt)}
        </p>
      )}

      {price.upcoming && (
        <p className="mt-2 text-shop-small text-shop-muted">
          {price.upcoming.label}-actie vanaf {formatSaleDate(price.upcoming.startsAt, true)}:{" "}
          {formatPrice(price.upcoming.priceCents)}
        </p>
      )}
    </div>
  );
}
