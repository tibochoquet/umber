import type { Case } from "../../types";

// Bron: geharvest van saveursavoir.nl (zie
// source-material/harvest/saveursavoir/). "Saveur & Savoir" is de
// brandnaam op de site zelf, gebouwd op Shopify (winkelwagen-cookie
// expliciet genoemd in de cookieverklaring); geen aparte persoonsnaam
// gevonden op contact-/voorwaardenpagina's — nog steeds niet opgelost, je
// Outcome-antwoord noemde er geen. `year` van jou bevestigd (2026).
// status: "complete" — Outcome hieronder is nu echt, rechtstreeks van jou.
export const saveurSavoir: Case = {
  title: "Saveur & Savoir",
  slug: "saveur-savoir",
  year: 2026,
  medium: "web",
  role: ["Design", "Development"],
  solo: true,
  client: "Saveur & Savoir",
  tools: ["Shopify"],
  summary:
    "An e-commerce site bringing French products to Dutch customers, balancing a distinct French identity with a familiar, accessible shopping experience.",
  video: null,
  // Art-directed cover now, in place of the live site capture. The
  // capture (cover-1920.webp) is untouched and still the first gallery
  // image below: that one is the site, this one is the case.
  poster: "/assets/saveur-savoir/cover-hero.webp",
  // Everything in this frame — the board, the wine, the bread, the
  // cheese — sits in its right third; the left is an empty counter. A
  // centred crop throws the subject away, so the right edge is what's
  // held on to when the card is narrower than 16:9.
  posterPosition: "100% 50%",
  gallery: [
    {
      src: "/assets/saveur-savoir/cover-1920.webp",
      alt: "Homepage of Saveur & Savoir, showing a French country table spread with wine, bread and cheese beside the headline \"Elke dag een vleugje Frankrijk bij u thuis.\"",
    },
    {
      src: "/assets/saveur-savoir/shop-1920.webp",
      alt: "Webshop page of Saveur & Savoir, showing category filters and a grid of French grocery products including jam, a recipe card and a herb mix.",
    },
    {
      src: "/assets/saveur-savoir/product-1920.webp",
      alt: "Product photo of a Bonne Maman crème de marrons (chestnut spread), showing the jar's gingham lid and embossed glass.",
      aspect: "square",
    },
  ],
  liveUrl: "https://saveursavoir.nl",
  credits: [],
  tier: "supporting",
  status: "complete",
  body: {
    context:
      "A site built around a passion for French language and culture: French recipes (with a traditional and a Netherlands-adapted version of ingredients), translation and subtitling services between French and Dutch, French coaching and lessons, a blog, and a small Shopify-powered shop for French ingredients and products, a dedicated platform where the products keep their French identity while staying accessible to Dutch customers.",
    approach:
      "Structured around four offerings (services, recipes, shop and blog), with recipes designed to work both authentically and with Dutch-available substitute ingredients, and the shop scoped to grow alongside them. The central tension throughout: keep the French identity front and centre without making discovery or checkout feel foreign.",
    outcome:
      "The project was as much about balancing branding, storytelling and usability as it was about the shop itself. With more time, the next step is developing the marketing and content strategy further: leaning into the origin and authenticity of the products through storytelling and targeted campaigns, to strengthen the brand and bring customers back.",
  },
};
