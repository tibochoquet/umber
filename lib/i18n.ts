/**
 * Twee talen, en maar één daarvan staat in de URL.
 *
 * Nederlands is de hoofdtaal en draait op de kale paden (`/shop`), Engels
 * zit onder een voorvoegsel (`/en/shop`). Dat is een bewuste keuze: de
 * winkel verkoopt een Nederlandstalig boek en die links staan al in
 * verstuurde mails. Was Nederlands naar `/nl/...` verhuisd, dan had elke
 * bestaande link een omleiding nodig gehad.
 *
 * De routes zelf staan allemaal onder `app/[lang]/`. Het kale pad wordt
 * in `proxy.ts` intern naar `/nl/...` herschreven, zodat er precies één
 * boom met pagina's is in plaats van twee.
 */

export const locales = ["nl", "en"] as const;

export type Locale = (typeof locales)[number];

/** De taal die op de kale paden staat en dus geen voorvoegsel krijgt. */
export const defaultLocale: Locale = "nl";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Het publieke pad voor een taal. Nederlands houdt het pad zoals het is,
 * Engels krijgt `/en` ervoor. Geef altijd het kale pad mee (`/shop`),
 * nooit een pad dat al een taal draagt.
 */
export function localeHref(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean || "/";
  return `/en${clean}`;
}

/**
 * Haalt de taal en het kale pad uit een URL zoals de bezoeker hem ziet.
 * `/en/shop` wordt `["en", "/shop"]`, `/shop` wordt `["nl", "/shop"]`.
 *
 * Dit draait ook in de browser (de taalknop in de kop), dus het leest de
 * URL en niet de route-parameter.
 */
export function splitLocale(pathname: string): [Locale, string] {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] && isLocale(segments[0])) {
    const rest = `/${segments.slice(1).join("/")}`;
    return [segments[0], rest === "/" ? "/" : rest.replace(/\/$/, "")];
  }
  return [defaultLocale, pathname || "/"];
}

/** Welke taal de andere is — met twee talen is dat eenduidig. */
export const otherLocale = (locale: Locale): Locale => (locale === "nl" ? "en" : "nl");

/** Wat er in de taalknop staat. De naam van de taal in die taal zelf. */
export const localeLabel: Record<Locale, string> = {
  nl: "Nederlands",
  en: "English",
};

/** De korte vorm, voor de knop in de kop. */
export const localeShort: Record<Locale, string> = {
  nl: "NL",
  en: "EN",
};

/** Voor `hreflang` en `<html lang>`. */
export const localeTag: Record<Locale, string> = {
  nl: "nl-NL",
  en: "en",
};
