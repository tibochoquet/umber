import type { Review } from "../../content/products";

/**
 * Renders nothing at all until a real review exists in the config.
 *
 * An empty reviews section with invented quotes is the single most
 * common lie on a product page, so this component cannot show one: it
 * has no placeholder state and no sample data. When the first buyer
 * writes something, it goes in content/products.ts and this appears.
 *
 * De band staat hier in het component en niet in de pagina eromheen:
 * omdat dit niets rendert zolang er geen review is, zou een band in de
 * pagina een lege gekleurde strook achterlaten.
 */
export default function Reviews({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="reviews" className="bg-shop-bg">
      <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="reviews" className="font-display text-[1.75rem] text-shop-heading sm:text-[2.125rem]">
          Wat lezers zeggen
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {reviews.map((review) => (
            <li key={`${review.name}-${review.quote.slice(0, 24)}`} className="border border-shop-border bg-shop-surface p-6">
              {review.rating !== undefined && (
                <p className="text-shop-small text-shop-muted">
                  <span aria-hidden="true">{"★".repeat(review.rating)}</span>
                  <span className="sr-only">{review.rating} van de 5 sterren</span>
                </p>
              )}
              <blockquote className="mt-2 text-shop-body text-shop-ink">{review.quote}</blockquote>
              <p className="mt-3 text-shop-small text-shop-muted">{review.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
