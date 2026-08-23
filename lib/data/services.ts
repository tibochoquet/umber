import type { Service } from "../types";

// All three get equal structural weight in Diensten.tsx (same heading
// size, same description slot, same grid columns) — tier still orders
// them, it just no longer also shrinks or misaligns them.
//
// Per-deliverable pricing, not hourly: charging by the hour works against
// selling speed through AI (the faster the work, the less it earns).
// priceLabel/priceNote are TODO for primary/secondary — real figures and
// package contents needed, see CONTENT-TODO.md. onRequest's "By
// arrangement" is already a complete answer, not a placeholder — custom
// work is quoted per project, not priced in advance.
export const services: Service[] = [
  {
    tier: "primary",
    titel: "AI Product Content",
    omschrijving:
      "Videos and images for webshops and brands: content made to sell, not just to look good.",
    priceLabel: "TODO",
    priceNote: "TODO",
  },
  {
    tier: "secondary",
    titel: "Websites & Landing Pages",
    omschrijving: "Fast, considered sites and landing pages that live up to the content they carry.",
    priceLabel: "TODO",
    priceNote: "TODO",
  },
  {
    tier: "onRequest",
    titel: "Apps, Documents & Custom AI Solutions",
    omschrijving: "For problems that don't fit a standard box.",
    priceLabel: "By arrangement",
    priceNote: "Scoped and quoted per project.",
  },
];
