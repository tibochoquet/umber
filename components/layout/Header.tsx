"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "../ui/Container";
import LogoLockupHorizontal from "../ui/LogoLockupHorizontal";
import { useActiveSection } from "../../lib/hooks/useActiveSection";
import { ui } from "../../lib/data/ui";
import { localeHref, localeShort, otherLocale, splitLocale, type Locale } from "../../lib/i18n";

// Root-relative rather than bare "#work": the nav is in the layout, so
// on /studies and /work/... a bare fragment pointed at a section that
// isn't on the page and did nothing at all.
//
// De ankers blijven in elke taal gelijk; alleen het label wisselt. De
// id's waar ze naar wijzen staan in de secties zelf en zijn technisch,
// dus die vertalen we niet mee.
export default function Header({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false);
  const copy = ui[lang];
  // Drives the active-state highlight below via the shared
  // IntersectionObserver hook.
  const active = useActiveSection(copy.nav.map((item) => item.href.replace("/#", "")));

  // De taalknop wijst naar dezelfde pagina in de andere taal. Het kale
  // pad komt uit de URL, niet uit de route-parameter: met de rewrite in
  // proxy.ts kan de router het pad met én zonder taalvoorvoegsel
  // teruggeven, en splitLocale vangt allebei af.
  const pathname = usePathname() ?? "/";
  const [, barePath] = splitLocale(pathname);
  const target = otherLocale(lang);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg">
      <Container wide className="flex items-center justify-between py-5">
        <Link href={localeHref(lang, "/")} className="text-ink">
          <LogoLockupHorizontal className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 text-xs tracking-[0.1em] text-ink uppercase lg:flex">
          {copy.nav.map((item) => {
            const isActive = active === item.href.replace("/#", "");
            return (
              <a
                key={item.href}
                href={localeHref(lang, item.href)}
                aria-current={isActive ? "true" : undefined}
                className={`transition-colors hover:text-accent-strong ${isActive ? "text-accent-strong" : ""}`}
              >
                {item.label}
              </a>
            );
          })}

          {/* De zichtbare tekst is "EN" of "NL"; de uitleg staat erachter
              en is alleen voor een schermlezer. Als aria-label zou het
              die zichtbare tekst vervangen, en dan klopt de naam niet
              meer met wat er staat — WCAG 2.5.3, en axe valt erover. */}
          <Link
            href={localeHref(target, barePath)}
            hrefLang={target}
            className="border-l border-border pl-8 text-ink-faint transition-colors hover:text-accent-strong"
          >
            {localeShort[target]}
            <span className="sr-only"> — {copy.switchLanguage}</span>
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 p-2 lg:hidden"
        >
          <span className="sr-only">{copy.menuLabel}</span>
          <span className="h-px w-6 bg-ink transition-transform" />
          <span className="h-px w-6 bg-ink transition-opacity" />
          <span className="h-px w-6 bg-ink transition-transform" />
        </button>
      </Container>

      {open && (
        <nav
          id="mobile-nav"
          className="flex flex-col gap-1 bg-bg px-6 pt-2 pb-6 lg:hidden"
        >
          {copy.nav.map((item) => (
            <a
              key={item.href}
              href={localeHref(lang, item.href)}
              onClick={() => setOpen(false)}
              className="py-3 text-sm tracking-[0.1em] text-ink uppercase hover:text-accent-strong"
            >
              {item.label}
            </a>
          ))}

          <Link
            href={localeHref(target, barePath)}
            hrefLang={target}
            onClick={() => setOpen(false)}
            className="mt-2 border-t border-border py-3 text-sm tracking-[0.1em] text-ink-faint uppercase hover:text-accent-strong"
          >
            {localeShort[target]}
            <span className="sr-only"> — {copy.switchLanguage}</span>
          </Link>
        </nav>
      )}
    </header>
  );
}
