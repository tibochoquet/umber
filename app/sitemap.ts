import type { MetadataRoute } from "next";
import { getPublishedCases } from "../lib/data/case-studies";
import { studies } from "../lib/data/studies";
import { products } from "../content/products";
import { SITE_URL } from "../lib/site-url";
import { localeHref, localeTag, locales } from "../lib/i18n";

// Draft cases are excluded by getPublishedCases() itself, the same filter
// that keeps them off the marquee/grid and 404s their own page — one
// source of truth for what's actually live.
//
// Elke tweetalige pagina staat er twee keer in, Nederlands en Engels, en
// allebei verwijzen ze via `alternates.languages` naar elkaar. Dat is
// wat een zoekmachine nodig heeft om ze als dezelfde pagina in twee
// talen te lezen in plaats van als twee concurrenten.
export default function sitemap(): MetadataRoute.Sitemap {
  // No per-page "last changed" data exists in the content model yet, so
  // every entry uses build time rather than a fabricated per-case date.
  const lastModified = new Date();

  const languagesFor = (path: string) =>
    Object.fromEntries([
      ...locales.map((l) => [localeTag[l], `${SITE_URL}${localeHref(l, path)}`]),
      ["x-default", `${SITE_URL}${localeHref("nl", path)}`],
    ]);

  /** Eén pad, twee talen, met hreflang over en weer. */
  function bilingual(
    path: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
  ): MetadataRoute.Sitemap {
    const languages = languagesFor(path);
    return locales.map((lang) => ({
      url: `${SITE_URL}${localeHref(lang, path)}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  }

  /** Alleen Nederlands: de juridische pagina's en de bol-landingspagina. */
  function dutchOnly(
    path: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
  ): MetadataRoute.Sitemap {
    return [{ url: `${SITE_URL}${path}`, lastModified, changeFrequency, priority }];
  }

  return [
    ...bilingual("/", "monthly", 1),
    ...bilingual("/studies", "monthly", 0.7),
    ...bilingual("/shop", "weekly", 0.9),
    ...dutchOnly("/bol", "monthly", 0.8),
    ...dutchOnly("/privacy", "yearly", 0.3),
    ...dutchOnly("/voorwaarden", "yearly", 0.3),
    ...getPublishedCases().flatMap((c) => bilingual(`/work/${c.slug}`, "monthly", 0.8)),
    ...studies.flatMap((study) => bilingual(`/studies/${study.slug}`, "yearly", 0.5)),
    ...products.flatMap((product) => bilingual(`/shop/${product.slug}`, "weekly", 0.9)),
  ];
}
