import type { Case } from "../../types";

// Bron: eigen, geverifieerde kennis van dit project (gebouwd en beheerd
// in een eerdere sessie van dezelfde reeks werk), aangevuld met de harvest
// in source-material/harvest/daily-pet-goods/. Eigen webshop, geen klant.
// `year` uit Positions.csv (LinkedIn-export): "Daily Lifegoods, Small
// Business Owner ... Started On: Mar 2026". Outcome (van jou) corrigeerde
// een aanname in approach: dit is geen vervanging van bol.com maar een
// tweede, directe kanaal ERNAAST — aangepast.
// status: "complete" — Outcome hieronder is nu echt, rechtstreeks van jou.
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
    "A direct-to-consumer webshop for premium pet products, built as a second channel alongside bol.com for more control over pricing and promotions.",
  video: null,
  // Cover deliberately stays the lifestyle photo, not a site capture — see
  // scripts/capture-covers.mjs's commit message for why. The site capture
  // is here instead, leading the gallery.
  poster: "/assets/daily-pet-goods/poster.jpg",
  gallery: [
    {
      src: "/assets/daily-pet-goods/site-screenshot-1920.webp",
      alt: 'Homepage of the Daily Pet Goods webshop, showing a golden retriever and a cat in a living room beside the headline "Dagelijkse essentials waar ze dol op zijn."',
    },
    {
      src: "/assets/daily-pet-goods/shop-1920.webp",
      alt: "Shop page of Daily Pet Goods, showing the product collection with price tags overlaid on a living-room lifestyle photo of a dog bed and feeding bowls.",
    },
    {
      src: "/assets/daily-pet-goods/product-1920.webp",
      alt: "Product photo of the Hondenmand Sambo, a grey velvet dog bed with black metal legs, on a plain white background.",
      aspect: "square",
    },
  ],
  liveUrl: "https://daily-pet-goods.vercel.app",
  credits: [],
  // Promoted to lead/"main projects" carousel, first in the running
  // order — it's the direct proof of the "I run my own webshop" claim
  // surfaced on the homepage (Proof.tsx), so it leads.
  tier: "lead",
  status: "complete",
  body: {
    context:
      "A dedicated webshop for premium pet products (elevated feeding bowls, dog beds, travel accessories, and seasonal cooling mats and pools for dogs and cats), built alongside the brand's existing presence on bol.com, to open a direct sales channel with more control over customer experience, pricing, discounts and promotions than a marketplace allows.",
    approach:
      "Built as a full webshop with a real cart and checkout, category and product pages, and Dutch product content and blog writing throughout, able to offer exclusive deals and campaigns directly to customers in a way the bol.com listing can't.",
    outcome:
      "The project became as much about the business model as the design: the site isn't just a place to sell products, but a way to build a more direct relationship with customers and create room for repeat purchases and retention. With more time, the next step is developing the conversion strategy further: targeted promotions, email marketing, personalised offers.",
  },
};
