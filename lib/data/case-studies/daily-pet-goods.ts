import type { Case } from "../../types";

// Bron: eigen, geverifieerde kennis van dit project (gebouwd en beheerd
// in een eerdere sessie van dezelfde reeks werk), aangevuld met de harvest
// in source-material/harvest/daily-pet-goods/. Eigen webshop, geen klant.
// `year` uit Positions.csv (LinkedIn-export): "Daily Lifegoods, Small
// Business Owner ... Started On: Mar 2026". status: "draft" tot Outcome
// ook echt is — was eerder per ongeluk "complete" met een letterlijke
// TODO-string in outcome, dat klopte niet met hoe de film-cases behandeld
// worden.
export const dailyPetGoods: Case = {
  title: "Daily Pet Goods",
  slug: "daily-pet-goods",
  year: 2026,
  medium: "product",
  role: ["Design", "Development", "Content"],
  solo: true,
  client: null,
  tools: ["Next.js", "Tailwind CSS"],
  summary:
    "A direct-to-consumer webshop for premium pet products: elevated feeding bowls, beds, travel gear and seasonal cooling mats for dogs and cats.",
  video: null,
  poster: "/assets/daily-pet-goods/poster.jpg",
  gallery: [],
  liveUrl: "https://daily-pet-goods.vercel.app",
  credits: [],
  tier: "supporting",
  status: "draft",
  body: {
    context:
      "A direct-to-consumer webshop for premium pet products — elevated feeding bowls, dog beds, travel accessories, and seasonal cooling mats and pools for dogs and cats.",
    approach:
      "Built as a full webshop run directly rather than through a marketplace, with a real cart and checkout, category and product pages, and Dutch product content and blog writing throughout.",
    outcome: "TODO: What actually came of this — traffic, first sales, customer feedback, what you'd build differently now?",
  },
};
