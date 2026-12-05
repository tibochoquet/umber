import type { Product, SalePeriod } from "../../content/products";
import type { Locale } from "../i18n";

/**
 * What the product costs right now.
 *
 * This is the only place a price is decided, and it is only ever called
 * on the server — /api/checkout resolves the amount at the moment the
 * Stripe session is created, so a price sent up from the browser is
 * never trusted and never even read. The sale window is wall-clock time
 * with an explicit offset in the config, so the price falls back to the
 * list price on its own when the sale ends. No deploy is needed.
 */
export interface ActivePrice {
  /** What the buyer pays, in cents, including VAT. */
  cents: number;
  /** The list price, in cents. Equal to `cents` outside a sale. */
  listCents: number;
  onSale: boolean;
  /** Set only while a sale is running. */
  sale: SalePeriod | null;
  /** Set when a sale is configured but has not started yet, so the page
   *  can announce it in one quiet line instead of pretending it is live. */
  upcoming: SalePeriod | null;
}

function within(sale: SalePeriod, now: Date): boolean {
  return now >= new Date(sale.startsAt) && now <= new Date(sale.endsAt);
}

export function activePrice(product: Product, now: Date = new Date()): ActivePrice {
  const sale = product.sale;
  if (sale && within(sale, now)) {
    return { cents: sale.priceCents, listCents: product.priceCents, onSale: true, sale, upcoming: null };
  }
  const upcoming = sale && now < new Date(sale.startsAt) ? sale : null;
  return { cents: product.priceCents, listCents: product.priceCents, onSale: false, sale: null, upcoming };
}

// Nederlands blijft de standaard: de mail na een bestelling en de
// webhook draaien buiten een pagina om en hebben geen taal bij zich.
const intlLocale: Record<Locale, string> = { nl: "nl-NL", en: "en-GB" };

/** "€ 19,95" (nl) of "€19.95" (en) — de munt blijft de euro. */
export function formatPrice(cents: number, currency: string = "EUR", lang: Locale = "nl"): string {
  return new Intl.NumberFormat(intlLocale[lang], { style: "currency", currency }).format(cents / 100);
}

/** "30 november" / "vrijdag 27 november", of "30 November" / "Friday 27 November". */
export function formatSaleDate(iso: string, withWeekday = false, lang: Locale = "nl"): string {
  return new Intl.DateTimeFormat(intlLocale[lang], {
    weekday: withWeekday ? "long" : undefined,
    day: "numeric",
    month: "long",
    timeZone: "Europe/Amsterdam",
  }).format(new Date(iso));
}

/** JSON-LD wants a date the offer is good until, not a timestamp. */
export function priceValidUntil(price: ActivePrice, product: Product): string {
  const iso = price.onSale && price.sale ? price.sale.endsAt : product.sale?.startsAt;
  const date = iso ? new Date(iso) : new Date(Date.now() + 1000 * 60 * 60 * 24 * 365);
  return date.toISOString().slice(0, 10);
}
