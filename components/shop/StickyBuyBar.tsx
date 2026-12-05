"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "../../lib/shop/pricing";
import BuyButton from "./BuyButton";
import type { Locale } from "../../lib/i18n";

/**
 * A buy bar that sticks to the bottom on a phone, once the hero's own
 * button has scrolled out of sight. Hidden from lg up, where the second
 * button at the foot of the page does the same job without covering
 * anything.
 */
export default function StickyBuyBar({
  slug,
  cents,
  listCents,
  lang,
}: {
  slug: string;
  cents: number;
  listCents: number;
  lang: Locale;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("koop-hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-shop-border bg-shop-surface px-4 py-3 shadow-[0_-8px_24px_-16px_rgba(19,48,61,0.4)] transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      // Out of the tab order while it is off-screen, so a keyboard user
      // never lands on a button they cannot see. React 19 takes `inert`
      // as a real boolean; an empty string reads as false and warns.
      aria-hidden={!visible}
      inert={!visible}
    >
      {/* The button already states the amount, so the bar does not
          repeat it — at 390px a second price squeezed the button until
          its own label was clipped. The former price appears only while
          there is genuinely one to strike through. */}
      <div className="mx-auto flex max-w-5xl items-center gap-3">
        {cents !== listCents && (
          <span className="shrink-0 text-sm text-shop-muted line-through">{formatPrice(listCents, "EUR", lang)}</span>
        )}
        <BuyButton slug={slug} cents={cents} lang={lang} className="min-w-0 flex-1" />
      </div>
    </div>
  );
}
