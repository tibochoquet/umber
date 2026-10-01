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
  // The shop and the recipes that sit alongside it — the recipes are
  // what carry the French identity the brief was built around, so they
  // belong in the case rather than being treated as filler content.
  gallery: [
    {
      src: "/assets/saveur-savoir/gallery/landscape-vosges.webp",
      alt: "Campaign photograph: a wide valley of forested hills and pasture in eastern France.",
      span: "full",
      ratio: 1.333,
    },
    {
      src: "/assets/saveur-savoir/cover-1920.webp",
      alt: 'Homepage of Saveur & Savoir, a French table spread of bread, cheese and wine beside the headline "Elke dag een vleugje Frankrijk bij u thuis."',
      span: "half",
      ratio: 1.6,
    },
    {
      src: "/assets/saveur-savoir/shop-1920.webp",
      alt: "Shop page of Saveur & Savoir, the French product range listed with prices.",
      span: "half",
      ratio: 1.6,
    },
    {
      src: "/assets/saveur-savoir/gallery/screen-services.webp",
      alt: 'The services page, "Voor een snufje Frankrijk in uw keuken", which sits alongside the shop.',
      span: "half",
      ratio: 1.6,
    },
    {
      src: "/assets/saveur-savoir/gallery/screen-recipes.webp",
      alt: "The recipe index, where each dish links through to the ingredients the shop stocks.",
      span: "half",
      ratio: 1.6,
    },
    {
      src: "/assets/saveur-savoir/gallery/recipe-tian.webp",
      alt: "Recipe photograph: a Provençal tian of sliced tomato and courgette in a terracotta dish.",
      span: "third",
      ratio: 1.333,
    },
    {
      src: "/assets/saveur-savoir/gallery/recipe-ratatouille.webp",
      alt: "Recipe photograph: ratatouille in a ceramic pot on a wooden table.",
      span: "third",
      ratio: 1.333,
    },
    {
      src: "/assets/saveur-savoir/gallery/recipe-stuffed-tomatoes.webp",
      alt: "Recipe photograph: stuffed tomatoes baked in a shallow dish, herbs scattered over.",
      span: "third",
      ratio: 1.333,
    },
    {
      src: "/assets/saveur-savoir/gallery/recipe-quiche.webp",
      alt: "Recipe photograph: a slice of quiche lorraine served with dressed green salad.",
      span: "third",
      ratio: 1.333,
    },
    {
      src: "/assets/saveur-savoir/gallery/recipe-courgette-soup.webp",
      alt: "Recipe photograph: courgette soup finished with cream and smoked salmon, bread alongside.",
      span: "third",
      ratio: 1.333,
    },
    {
      src: "/assets/saveur-savoir/gallery/recipe-pain-perdu.webp",
      alt: "Recipe photograph: pain perdu dusted with sugar and topped with strawberries and blueberries.",
      span: "third",
      ratio: 1.333,
    },
    {
      src: "/assets/saveur-savoir/gallery/cheese-board.webp",
      alt: "Product photograph: two cut French cheeses on a plate with a bread basket behind.",
      span: "half",
      ratio: 1.333,
    },
    {
      src: "/assets/saveur-savoir/product-1920.webp",
      alt: "Product page of Saveur & Savoir, showing one item with its description and price.",
      span: "half",
      ratio: 1.333,
    },
    {
      src: "/assets/saveur-savoir/gallery/screen-mobile-home.webp",
      alt: "The homepage on a phone.",
      span: "third",
      ratio: 0.462,
    },
  ],
  liveUrl: "https://saveursavoir.nl",
  credits: [],
  // Promoted into the carousel. With The First Shot and Music Prototype
  // taken down this is the fourth case Selected Work leads on, rather
  // than a smaller tile in the row under the main line-up.
  tier: "lead",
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
