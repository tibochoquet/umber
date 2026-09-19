import type { Service } from "../types";

// All three get equal structural weight in Diensten.tsx (same heading
// size, same description slot, same grid columns) — tier still orders
// them, it just no longer also shrinks or misaligns them.
//
// Per-deliverable pricing, not hourly: charging by the hour works against
// selling speed through AI (the faster the work, the less it earns).
// onRequest's "By arrangement" is a complete answer, not a placeholder —
// custom work is quoted per project, not priced in advance.
export const services: Service[] = [
  {
    tier: "primary",
    titel: "AI Product Content",
    omschrijving:
      "Videos and images for webshops and brands: content made to sell, not just to look good.",
    priceLabel: "From €150 per product set",
    priceNote:
      "10 images + one 10–15 second video, delivered in web and social formats. More products, formats or variations by arrangement.",
    terms: [
      "2 rounds of feedback included; work outside scope is quoted before it starts.",
      "50% upfront, balance on delivery in 1–2 weeks; source files on request.",
    ],
  },
  {
    tier: "secondary",
    titel: "Websites & Landing Pages",
    omschrijving: "Fast, considered sites and landing pages that live up to the content they carry.",
    priceLabel: "From €1,000 per landing page",
    priceNote:
      "Single page, responsive, built and deployed, copy and imagery included. Multi-page sites by arrangement.",
    terms: [
      "2 rounds of feedback included; work outside scope is quoted before it starts.",
      "50% upfront, balance on delivery in 2–3 weeks; source code handed over on final payment.",
    ],
  },
  {
    tier: "onRequest",
    titel: "Apps, Documents & Custom AI Solutions",
    omschrijving: "For problems that don't fit a standard box.",
    priceLabel: "By arrangement",
    priceNote: "Scoped per project once I know what you need",
    terms: [
      "2 rounds of feedback included; work outside scope is quoted before it starts.",
      "50% upfront, balance on delivery.",
    ],
  },
];
