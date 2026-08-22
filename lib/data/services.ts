import type { Service } from "../types";

// All three get equal structural weight in Diensten.tsx (same heading
// size, same description slot) — tier still orders them, it just no
// longer also shrinks them.
//
// One flat €100/h rate across all three — scope varies too much per
// project for a fixed "from" price, so this is deliberately a rate, not
// an estimate. The fuller "get in touch for a real quote" framing lives
// once on Contact (site.ts pricing.startingAt) rather than repeating it
// on every row here.
export const services: Service[] = [
  {
    tier: "primary",
    titel: "AI Product Content",
    omschrijving:
      "Videos and images for webshops and brands — content made to sell, not just to look good.",
    vanafPrijs: "€100/hour",
  },
  {
    tier: "secondary",
    titel: "Websites & Landing Pages",
    omschrijving: "Fast, considered sites and landing pages that live up to the content they carry.",
    vanafPrijs: "€100/hour",
  },
  {
    tier: "onRequest",
    titel: "Apps, Documents & Custom AI Solutions",
    // "By arrangement" already lives in the "03 — By arrangement" label
    // (Diensten.tsx) — stating it again here duplicated the phrase.
    omschrijving: "For problems that don't fit a standard box.",
    vanafPrijs: "€100/hour",
  },
];
