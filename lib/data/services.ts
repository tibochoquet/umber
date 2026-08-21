import type { Service } from "../types";

// Deliberate hierarchy: the primary service (AI product content) gets the
// most visual weight in Diensten.tsx — this is not a flat list of equal
// items, exactly as the brief asks.
export const services: Service[] = [
  {
    tier: "primary",
    titel: "AI Product Content",
    omschrijving:
      "Videos and images for webshops and brands — content made to sell, not just to look good.",
  },
  {
    tier: "secondary",
    titel: "Websites & Landing Pages",
    omschrijving: "Fast, considered sites and landing pages that live up to the content they carry.",
  },
  {
    tier: "onRequest",
    titel: "Apps, Documents & Custom AI Solutions",
    omschrijving: "By arrangement — for problems that don't fit a standard box.",
  },
];
