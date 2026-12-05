import type { Metadata } from "next";
import { localeHref, localeTag, locales, type Locale } from "./i18n";
import { SITE_URL } from "./site-url";

/**
 * De canonical en de hreflang-verwijzingen voor één pagina.
 *
 * Geef altijd het kale pad mee, dus `/shop` en niet `/en/shop`: welke
 * voorvoegsels erbij horen rekent localeHref uit. `x-default` wijst naar
 * het Nederlands, want dat is de hoofdtaal en die staat op de kale URL.
 *
 * Alleen gebruiken voor pagina's die in beide talen bestaan. De
 * juridische pagina's zijn enkel Nederlands en zetten hun canonical zelf.
 */
export function localeAlternates(locale: Locale, path = "/"): Metadata["alternates"] {
  const languages = Object.fromEntries([
    ...locales.map((l) => [localeTag[l], `${SITE_URL}${localeHref(l, path)}`]),
    ["x-default", `${SITE_URL}${localeHref("nl", path)}`],
  ]);

  return {
    canonical: `${SITE_URL}${localeHref(locale, path)}`,
    languages,
  };
}
