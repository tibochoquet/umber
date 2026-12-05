"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "../../content/products";
import { shopUi } from "../../lib/data/ui-shop";
import type { Locale } from "../../lib/i18n";

/**
 * Eight real pages out of the book, one at a time.
 *
 * They are images, not text, and they are the only pages that exist
 * outside the paid PDF — scripts/book/render-pages.mjs renders exactly
 * this list and nothing else. Chosen to answer the question someone
 * actually has ("what does an exercise look like?") rather than to
 * flatter the book: a chapter opener, a page of copyable prompts, a
 * before-and-after, and the prompt card.
 */
export default function PageViewer({ product, lang }: { product: Product; lang: Locale }) {
  const copy = shopUi[lang].viewer;
  const pages = product.preview;
  // Opens on a page with an exercise on it, not on the cover: the cover
  // is already six inches up the page in the hero, and the question this
  // section answers is what the inside looks like.
  const opening = Math.max(0, pages.findIndex((p) => p.src.includes("vraagrecept")));
  const [index, setIndex] = useState(opening);
  const page = pages[index];

  const go = (next: number) => setIndex((next + pages.length) % pages.length);

  return (
    <div>
      <div className="relative mx-auto max-w-[34rem]">
        <div className="relative overflow-hidden border border-shop-border bg-white shadow-[0_18px_44px_-28px_rgba(19,48,61,0.5)]">
          <Image
            key={page.src}
            src={page.src}
            alt={`${product.title}, pagina: ${page.caption}`}
            width={page.width}
            height={page.height}
            sizes="(min-width: 640px) 34rem, 92vw"
            // Not a copy-protection measure, which is not a thing that
            // works — it just stops a page being dragged out by accident.
            draggable={false}
            className="h-auto w-full select-none"
          />
          {/* Vast donker, niet bg-shop-ink: dit label ligt op de witte
              boekpagina en niet op de band eromheen, dus het moet juist
              niet meekleuren als de sectie donkerblauw is — dan zou het
              crème op wit worden. */}
          <span className="pointer-events-none absolute top-3 right-3 bg-[#13303d]/80 px-2 py-1 text-xs font-semibold tracking-wide text-white uppercase">
            {copy.badge}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="flex min-h-12 min-w-12 items-center justify-center border border-shop-border bg-shop-surface px-4 text-shop-small font-medium text-shop-ink transition-colors hover:bg-shop-bg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-shop-coral-ink"
          >
            <span aria-hidden="true">←</span>
            <span className="sr-only">{copy.previous}</span>
          </button>

          <p aria-live="polite" className="text-center text-shop-small text-shop-muted">
            {page.caption}
            <span className="sr-only">, </span>
            <span className="mt-0.5 block text-sm">
              {index + 1} van {pages.length}
            </span>
          </p>

          <button
            type="button"
            onClick={() => go(index + 1)}
            className="flex min-h-12 min-w-12 items-center justify-center border border-shop-border bg-shop-surface px-4 text-shop-small font-medium text-shop-ink transition-colors hover:bg-shop-bg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-shop-coral-ink"
          >
            <span aria-hidden="true">→</span>
            <span className="sr-only">{copy.next}</span>
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {pages.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-current={i === index}
            className={`h-16 w-12 overflow-hidden border transition-opacity ${
              i === index ? "border-shop-heading opacity-100" : "border-shop-border opacity-60 hover:opacity-90"
            } focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-shop-coral-ink`}
          >
            <Image src={p.src} alt="" width={p.width} height={p.height} sizes="48px" className="h-full w-full object-cover object-top" />
            <span className="sr-only">Pagina {i + 1}: {p.caption}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
