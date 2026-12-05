import type { Case } from "../types";
import type { Locale } from "../i18n";
import { getCaseBySlug, getLeadCases, getPublishedCases, getSupportingCases } from "./case-studies";
import { casesNl } from "./case-studies/nl";

/**
 * Engels is de bron, Nederlands ligt eroverheen — zelfde opzet als bij de
 * studies. Ontbreekt een case in de Nederlandse laag, dan blijft hij
 * Engels staan in plaats van te verdwijnen.
 *
 * Alleen gepubliceerde cases zijn vertaald; concepten renderen toch niet.
 */
function fileKey(src: string): string {
  return src.split("/").pop()?.replace(/\.[a-z0-9]+$/i, "") ?? src;
}

function translate(c: Case, lang: Locale): Case {
  if (lang === "en") return c;
  const copy = casesNl[c.slug];
  if (!copy) return c;

  return {
    ...c,
    summary: copy.summary,
    metaDescription: copy.metaDescription ?? copy.summary,
    role: copy.role,
    body: { ...c.body, context: copy.context, approach: copy.approach, outcome: copy.outcome },
    gallery: c.gallery.map((image) => {
      const alt = copy.alts[fileKey(image.src)];
      return alt ? { ...image, alt } : image;
    }),
  };
}

export function getCases(lang: Locale): Case[] {
  return getPublishedCases().map((c) => translate(c, lang));
}

export function getCase(lang: Locale, slug: string): Case | undefined {
  const found = getCaseBySlug(slug);
  return found ? translate(found, lang) : undefined;
}

export function getLeadCasesFor(lang: Locale): Case[] {
  return getLeadCases().map((c) => translate(c, lang));
}

export function getSupportingCasesFor(lang: Locale): Case[] {
  return getSupportingCases().map((c) => translate(c, lang));
}
