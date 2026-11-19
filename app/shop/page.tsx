import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products } from "../../content/products";
import { activePrice, formatPrice, formatSaleDate } from "../../lib/shop/pricing";

export const metadata: Metadata = {
  title: "Shop — Umber",
  description:
    "Praktische gidsen van Umber Studio. Nu: Gewoon beginnen met AI, de stap-voor-stapgids voor 60-plussers.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <div className="bg-shop-bg text-shop-ink">
      <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="font-display text-[2.25rem] leading-tight text-shop-heading sm:text-[3rem]">Shop</h1>
        <p className="mt-4 max-w-xl text-shop-lead text-shop-muted">
          Boeken die je meteen kunt gebruiken. Je koopt ze hier, je krijgt ze direct per mail.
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
                  href={`/shop/${product.slug}`}
                  className="group flex h-full flex-col focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-shop-coral-ink"
                >
                  <div className="flex h-48 items-center justify-center border-b border-shop-border bg-shop-bg p-5 sm:h-56">
                    <Image
                      src={product.coverImage}
                      alt={`Omslag van ${product.title}`}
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
                          {formatPrice(price.listCents)}
                        </span>
                      )}
                      <span className="text-[1.375rem] font-semibold text-shop-heading">{formatPrice(price.cents)}</span>
                      <span className="text-sm text-shop-muted">incl. btw</span>
                    </p>

                    {price.onSale && price.sale && (
                      <span className="mt-3 inline-block self-start bg-shop-yellow px-3 py-1.5 text-sm font-semibold text-shop-ink">
                        {price.sale.label} — tot en met {formatSaleDate(price.sale.endsAt)}
                      </span>
                    )}
                    {price.upcoming && (
                      <span className="mt-3 block text-sm text-shop-muted">
                        {price.upcoming.label}-actie vanaf {formatSaleDate(price.upcoming.startsAt, true)}:{" "}
                        {formatPrice(price.upcoming.priceCents)}
                      </span>
                    )}

                    {/* mt-auto: de knop zakt naar de onderkant van de
                        kaart, zodat hij bij elk boek op dezelfde hoogte
                        staat ook als de ene titel twee regels pakt. */}
                    <span className="mt-auto inline-flex min-h-11 items-center pt-4 text-shop-body font-semibold text-shop-heading underline underline-offset-4">
                      Bekijk het boek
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
          Er komen er meer bij. Wil je het weten? Mail me op{" "}
          <a href="mailto:tibo@umberstudio.nl" className="text-shop-heading underline underline-offset-4">
            tibo@umberstudio.nl
          </a>
          .
        </p>
      </div>
    </div>
  );
}
