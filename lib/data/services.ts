import type { Service } from "../types";
import type { Locale } from "../i18n";

// All three get equal structural weight in Diensten.tsx (same heading
// size, same description slot, same grid columns) — tier still orders
// them, it just no longer also shrinks or misaligns them.
//
// Per-deliverable pricing, not hourly: charging by the hour works against
// selling speed through AI (the faster the work, the less it earns).
// "In overleg" / "By arrangement" is a complete answer, not a placeholder —
// custom work is quoted per project, not priced in advance.
//
// De bedragen zijn in beide talen gelijk; alleen de schrijfwijze verschilt
// (€1.000 tegenover €1,000).
export const servicesByLocale: Record<Locale, Service[]> = {
  nl: [
    {
      tier: "primary",
      titel: "AI-productcontent",
      omschrijving:
        "Video's en beelden voor webshops en merken: content gemaakt om te verkopen, niet om mooi te staan.",
      priceLabel: "Vanaf €150 per productset",
      priceNote:
        "10 beelden plus één video van 10 tot 15 seconden, geleverd in web- en socialformaten. Meer producten, formaten of varianten in overleg.",
      terms: [
        "2 feedbackrondes inbegrepen; werk buiten de afspraak wordt vooraf geoffreerd.",
        "50% vooraf, de rest bij levering in 1 tot 2 weken; bronbestanden op aanvraag.",
      ],
      cta: {
        tekst:
          "Verkoop je op bol? Daar staan je producten vaak naast tien anderen met dezelfde leveranciersfoto.",
        label: "Voor verkopers op bol",
        href: "/bol",
      },
    },
    {
      tier: "secondary",
      titel: "Websites en landingspagina's",
      omschrijving:
        "Snelle, doordachte sites en landingspagina's die opgewassen zijn tegen de content die ze dragen.",
      priceLabel: "Vanaf €1.000 per landingspagina",
      priceNote:
        "Eén pagina, responsive, gebouwd en live gezet, tekst en beeld inbegrepen. Meerdere pagina's in overleg.",
      terms: [
        "2 feedbackrondes inbegrepen; werk buiten de afspraak wordt vooraf geoffreerd.",
        "50% vooraf, de rest bij levering in 2 tot 3 weken; de broncode gaat over bij de laatste betaling.",
      ],
    },
    {
      tier: "onRequest",
      titel: "Apps, documenten en AI op maat",
      omschrijving: "Voor vraagstukken die niet in een standaardhokje passen.",
      priceLabel: "In overleg",
      priceNote: "Per project bepaald, zodra ik weet wat je nodig hebt",
      terms: [
        "2 feedbackrondes inbegrepen; werk buiten de afspraak wordt vooraf geoffreerd.",
        "50% vooraf, de rest bij levering.",
      ],
    },
  ],

  en: [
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
      cta: {
        tekst:
          "Selling on bol? Your products often sit next to ten others using the same supplier photo.",
        label: "For sellers on bol (in Dutch)",
        href: "/bol",
      },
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
  ],
};
