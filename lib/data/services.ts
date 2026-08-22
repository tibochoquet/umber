import type { Service } from "../types";

// All three get equal structural weight in Diensten.tsx (same heading
// size, same description slot) — tier still orders them, it just no
// longer also shrinks them.
export const services: Service[] = [
  {
    tier: "primary",
    titel: "AI Product Content",
    omschrijving:
      "Videos and images for webshops and brands — content made to sell, not just to look good.",
    // TODO (Tibo): real starting price — see CONTENT-TODO.md.
    vanafPrijs: "TODO",
  },
  {
    tier: "secondary",
    titel: "Websites & Landing Pages",
    omschrijving: "Fast, considered sites and landing pages that live up to the content they carry.",
    vanafPrijs: "TODO",
  },
  {
    tier: "onRequest",
    titel: "Apps, Documents & Custom AI Solutions",
    // "By arrangement" already lives in the "03 — By arrangement" label
    // (Diensten.tsx) — stating it again here duplicated the phrase.
    omschrijving: "For problems that don't fit a standard box.",
    vanafPrijs: "TODO",
  },
];
