"use client";

import { usePathname } from "next/navigation";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import Button from "../ui/Button";
import { localeHref, splitLocale, type Locale } from "../../lib/i18n";

/**
 * De tekst van de 404, als client-component.
 *
 * not-found.tsx krijgt geen route-parameters, en de taal uit een header
 * lezen met `headers()` zou werken maar maakt élke pagina van de site
 * dynamisch: die ene aanroep haalt de hele routeboom uit de statische
 * generatie. De URL in de adresbalk zegt hetzelfde en kost niets.
 */
const copy: Record<Locale, { heading: string; body: string; work: string; contact: string }> = {
  nl: {
    heading: "Deze pagina bestaat niet.",
    body: "Je volgde een kapotte link, of de pagina is verhuisd. Hier kun je verder.",
    work: "Bekijk het werk",
    contact: "Neem contact op",
  },
  en: {
    heading: "This page doesn't exist.",
    body: "You've followed a broken link, or the page moved. Here's where to go instead.",
    work: "See the work",
    contact: "Get in touch",
  },
};

export default function NotFoundContent() {
  const [lang] = splitLocale(usePathname() ?? "/");
  const text = copy[lang];

  return (
    <Container className="max-w-3xl py-32">
      <Eyebrow>404</Eyebrow>
      <h1 className="mt-6 text-4xl sm:text-5xl">{text.heading}</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{text.body}</p>
      <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
        <Button href={localeHref(lang, "/#work")}>{text.work}</Button>
        <Button href={localeHref(lang, "/#contact")}>{text.contact}</Button>
      </div>
    </Container>
  );
}
