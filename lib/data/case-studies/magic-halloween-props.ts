import type { Case } from "../../types";

// Bron: geharvest van magic-halloween-props.vercel.app (zie
// source-material/harvest/magic-halloween-props/). Klantnaam en KvK-nummer
// staan letterlijk op de /about-pagina van de site zelf. `year` van jou
// bevestigd (2026). status: "draft" tot Outcome ook echt is — was eerder
// per ongeluk "complete" met een letterlijke TODO-string in outcome, dat
// klopte niet met hoe de film-cases behandeld worden.
export const magicHalloweenProps: Case = {
  title: "Magic Halloween Props",
  slug: "magic-halloween-props",
  year: 2026,
  medium: "product",
  role: ["Design", "Development"],
  solo: true,
  client: "All Season Toys (Slegers import vof)",
  tools: ["Next.js"],
  summary:
    "An e-commerce site for premium Halloween animatronics — zombies, witches, clowns and more — imported and stocked in the Netherlands.",
  video: null,
  poster: "/assets/magic-halloween-props/poster.jpg",
  gallery: [],
  liveUrl: "https://magic-halloween-props.vercel.app",
  credits: [],
  tier: "supporting",
  status: "draft",
  body: {
    context:
      "An e-commerce site for All Season Toys (Slegers import vof), a Dutch company selling premium animatronics for Halloween, haunted houses, escape rooms and professional displays.",
    approach:
      "A product-first catalogue built around categories like zombies, witches, monsters and skeletons, with stock held in the Netherlands and clear, direct pricing as the core pitch — no middlemen, physical stock, personal contact.",
    outcome: "TODO: What actually came of this — traffic, orders, client feedback, what you'd build differently now?",
  },
};
