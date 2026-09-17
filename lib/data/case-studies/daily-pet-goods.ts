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
  // Sequenced rather than listed: the campaign frame that sets the tone,
  // then the shop it drives traffic to, then the range, then the product
  // photography and the detail and sizing shots that sit on the product
  // pages. Everything here is work made for the shop — the lifestyle and
  // campaign frames are generated, the screens are the live site.
  gallery: [
    {
      src: "/assets/daily-pet-goods/gallery/living-room-bed.webp",
      alt: "Campaign photograph: a golden retriever asleep in the grey velvet Sambo bed in a sunlit living room, with a second dog on a sofa bed behind it.",
      span: "full",
      ratio: 1.791,
    },
    {
      src: "/assets/daily-pet-goods/site-screenshot-1920.webp",
      alt: 'Homepage of the Daily Pet Goods webshop, a golden retriever and a cat sharing a bed in a sunlit living room beside the headline "Dagelijkse essentials waar ze dol op zijn."',
      span: "half",
      ratio: 1.6,
    },
    {
      src: "/assets/daily-pet-goods/shop-1920.webp",
      alt: 'Shop page, "Alles voor jouw huisdier", the full range listed over a living-room scene with a cat asleep beside a sofa bed.',
      span: "half",
      ratio: 1.6,
    },
    {
      src: "/assets/daily-pet-goods/gallery/screen-category-dogs.webp",
      alt: 'The dog category, "Eten wordt een ritueel", headed by a long-haired dachshund beside a feeding station.',
      span: "half",
      ratio: 1.6,
    },
    {
      src: "/assets/daily-pet-goods/gallery/screen-category-cats.webp",
      alt: "The cat category, a British shorthair curled on a sofa bed in a bright room, with the collection listed beneath.",
      span: "half",
      ratio: 1.6,
    },
    {
      src: "/assets/daily-pet-goods/gallery/range-flatlay.webp",
      alt: "The range laid out on a sideboard: a bed, a travel bag, bowls, a lead, brushes and toys, styled as a single flat-lay.",
      span: "wide",
      ratio: 1.791,
    },
    {
      src: "/assets/daily-pet-goods/gallery/feeding-stations-range.webp",
      alt: "The three feeding-station sizes lined up on a wooden floor with a long-haired dachshund sitting beside them.",
      span: "half",
      ratio: 1.791,
    },
    {
      src: "/assets/daily-pet-goods/product-1920.webp",
      alt: "Product photo of the Hondenmand Sambo, a grey velvet dog bed with black metal legs, on a plain white background.",
      span: "half",
      ratio: 1,
    },
    {
      src: "/assets/daily-pet-goods/gallery/bowl-size-system.webp",
      alt: "Sizing visual: a cat, a cocker spaniel and a golden retriever each sitting behind the bowl size meant for them, labelled 0.5L, 1L and 2L.",
      span: "third",
      ratio: 1,
    },
    {
      src: "/assets/daily-pet-goods/gallery/station-size-system.webp",
      alt: "Sizing visual: a chihuahua, a dachshund and a golden retriever each at the feeding station size meant for them, with the dimensions listed underneath.",
      span: "third",
      ratio: 1,
    },
    {
      src: "/assets/daily-pet-goods/gallery/wooden-bowl-kibble.webp",
      alt: "Product photo of the mango-wood bowl with its stainless steel insert, filled with kibble, on a plain white background.",
      span: "third",
      ratio: 1,
    },
    {
      src: "/assets/daily-pet-goods/gallery/screen-mobile-home.webp",
      alt: "The homepage on a phone: the hero, the category tiles and the start of the range.",
      span: "third",
      ratio: 0.462,
    },
    {
      src: "/assets/daily-pet-goods/gallery/screen-mobile-shop.webp",
      alt: "The shop on a phone: the product grid with prices, one column wide.",
      span: "third",
      ratio: 0.462,
    },
    {
      src: "/assets/daily-pet-goods/gallery/screen-blog.webp",
      alt: 'The blog, "Tips & gidsen over huisdierverzorging", which carries the care guides the product pages link out to.',
      span: "third",
      ratio: 1.6,
    },
    {
      src: "/assets/daily-pet-goods/gallery/garden-pool.webp",
      alt: "Campaign photograph: a dachshund lying on a blue cooling mat beside the folding paddling pool in a sunlit garden.",
      span: "full",
      ratio: 1.791,
    },
    {
      src: "/assets/daily-pet-goods/gallery/pomeranian-bowl.webp",
      alt: "Lifestyle photograph: a cream pomeranian eating from the mango-wood bowl on a kitchen floor.",
      span: "half",
      ratio: 1,
    },
    {
      src: "/assets/daily-pet-goods/gallery/donut-bed-retriever.webp",
      alt: "Product photo of the navy donut bed with a golden retriever curled up asleep in it.",
      span: "half",
      ratio: 1,
    },
    {
      src: "/assets/daily-pet-goods/gallery/car-seat-protector.webp",
      alt: "The back-seat protector fitted across a car's rear bench with a long-haired dachshund sitting on it.",
      span: "half",
      ratio: 1.791,
    },
    {
      src: "/assets/daily-pet-goods/gallery/living-room-sofa-bed.webp",
      alt: "Campaign photograph: the sofa bed and a feeding station in a bright living room, a cat asleep on the floor beside them.",
      span: "half",
      ratio: 1.791,
    },
    {
      src: "/assets/daily-pet-goods/gallery/steel-bowl-detail.webp",
      alt: "Detail shot of the stainless steel bowl insert, close enough to read the brushed finish.",
      span: "third",
      ratio: 1,
    },
    {
      src: "/assets/daily-pet-goods/gallery/velvet-fabric-detail.webp",
      alt: "Detail shot of the grey velvet upholstery and stitched seam on the Sambo bed.",
      span: "third",
      ratio: 1,
    },
    {
      src: "/assets/daily-pet-goods/gallery/cooling-mat-cat.webp",
      alt: "Product photo of the blue cooling mat with a British shorthair cat lying on it.",
      span: "third",
      ratio: 1,
    },
  ],
  liveUrl: "https://dailypetgoods.nl",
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
