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

        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {products.map((product) => {
            const price = activePrice(product);
            return (
              <li key={product.slug} className="border border-shop-border bg-shop-surface">
                <Link href={`/shop/${product.slug}`} className="group block focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-shop-coral-ink">
                  <div className="overflow-hidden border-b border-shop-border bg-white">
                    <Image
                      src={product.coverImage}
                      alt={`Omslag van ${product.title}`}
                      width={1100}
                      height={1557}
                      priority
                      sizes="(min-width: 640px) 24rem, 92vw"
                      className="h-auto w-full transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-[1.5rem] leading-tight text-shop-heading group-hover:text-shop-coral-ink">
                      {product.title}
                    </h2>
                    <p className="mt-1 text-shop-body text-shop-ink">{product.subtitle}</p>
                    <p className="mt-3 text-shop-body text-shop-muted">{product.promise}</p>

                    <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      {price.onSale && (
                        <span className="text-shop-small text-shop-muted line-through">
                          {formatPrice(price.listCents)}
                        </span>
                      )}
                      <span className="text-[1.5rem] font-semibold text-shop-heading">{formatPrice(price.cents)}</span>
                      <span className="text-shop-small text-shop-muted">incl. btw</span>
                    </p>

                    {price.onSale && price.sale && (
                      <span className="mt-3 inline-block bg-shop-yellow px-3 py-1.5 text-shop-small font-semibold text-shop-ink">
                        {price.sale.label} — tot en met {formatSaleDate(price.sale.endsAt)}
                      </span>
                    )}
                    {price.upcoming && (
                      <span className="mt-3 block text-shop-small text-shop-muted">
                        {price.upcoming.label}-actie vanaf {formatSaleDate(price.upcoming.startsAt, true)}:{" "}
                        {formatPrice(price.upcoming.priceCents)}
                      </span>
                    )}

                    <span className="mt-5 inline-flex min-h-11 items-center text-shop-body font-semibold text-shop-heading underline underline-offset-4">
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
