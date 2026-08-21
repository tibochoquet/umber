import type { Case } from "../../types";

// Bron: geharvest van saveursavoir.nl (zie
// source-material/harvest/saveursavoir/). "Saveur & Savoir" is de
// brandnaam op de site zelf, gebouwd op Shopify (winkelwagen-cookie
// expliciet genoemd in de cookieverklaring); geen aparte persoonsnaam
// gevonden op contact-/voorwaardenpagina's.
export const saveurSavoir: Case = {
  title: "Saveur & Savoir",
  slug: "saveur-savoir",
  year: "TODO",
  medium: "web",
  role: ["Design", "Development"],
  solo: true,
  client: "Saveur & Savoir",
  tools: ["Shopify"],
  summary:
    "A site for a France-focused brand combining French recipes, translation and coaching services, and a small shop of French products.",
  video: null,
  poster: "/assets/saveur-savoir/poster.jpg",
  gallery: [],
  liveUrl: "https://saveursavoir.nl",
  credits: [],
  tier: "supporting",
  status: "complete",
  body: {
    context:
      "A site built around a passion for French language and culture: French recipes (with a traditional and a Netherlands-adapted version of ingredients), translation and subtitling services between French and Dutch, French coaching and lessons, a blog, and a small Shopify-powered shop for French ingredients and products.",
    approach:
      "Structured around four offerings — services, recipes, shop and blog — with recipes designed to work both authentically and with Dutch-available substitute ingredients, and the shop scoped to grow alongside them.",
    outcome: "TODO: What actually came of this — traffic, orders, client feedback, what you'd build differently now?",
  },
};
