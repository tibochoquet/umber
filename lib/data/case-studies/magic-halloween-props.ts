import type { Case } from "../../types";

// Bron: geharvest van magic-halloween-props.vercel.app (zie
// source-material/harvest/magic-halloween-props/). Klantnaam en KvK-nummer
// staan letterlijk op de /about-pagina van de site zelf. `year` van jou
// bevestigd (2026).
// status: "complete" — Outcome hieronder is nu echt, rechtstreeks van jou.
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
    "A niche e-commerce site for premium Halloween animatronics (zombies, witches, clowns and more), imported and stocked in the Netherlands.",
  // summary is 136 chars — under the ~140 floor a search snippet wants.
  // This is the same claim with one clause added, purely for <meta
  // description>; the on-page summary above is untouched.
  metaDescription:
    "A niche e-commerce site for premium Halloween animatronics (zombies, witches, clowns and more), imported and stocked in the Netherlands for haunted houses.",
  video: null,
  // Cover is a live capture of the site itself (scripts/capture-covers.mjs)
  // rather than a staged product shot — old poster.jpg left in place,
  // unreferenced, in case you want it back.
  poster: "/assets/magic-halloween-props/cover-1920.webp",
  gallery: [
    {
      src: "/assets/magic-halloween-props/cover-1920.webp",
      alt: "Homepage of Magic Halloween Props, showing a glowing-eyed animatronic clown prop reaching toward the camera against a dark haunted-house backdrop.",
    },
    {
      src: "/assets/magic-halloween-props/shop-1920.webp",
      alt: "Shop page of Magic Halloween Props, showing the full animatronics collection with category filters for zombies, witches, clowns and more.",
    },
    {
      src: "/assets/magic-halloween-props/product-1920.webp",
      alt: "Product photo of the Terrifying Witch animatronic, a hooded figure with glowing red eyes on a dark teal-lit background.",
      aspect: "square",
    },
  ],
  liveUrl: "https://magic-halloween-props.vercel.app",
  credits: [],
  // Carousel line-up is now Daily Pet Goods / Between Real and Made /
  // Magic Halloween Props specifically — see lib/data/case-studies/index.ts.
  tier: "lead",
  status: "complete",
  body: {
    context:
      "An e-commerce site for All Season Toys (Slegers import vof), a Dutch company selling premium animatronics for Halloween, haunted houses, escape rooms and professional displays. Rather than a general Halloween store, it's built around one clear niche (animatronics specifically) for customers who already know what they're looking for.",
    approach:
      "A product-first catalogue built around categories like zombies, witches, monsters and skeletons, with stock held in the Netherlands and clear, direct pricing as the core pitch: no middlemen, physical stock, personal contact. Because the products are highly visual, the site combines an exciting Halloween atmosphere with clear product information and easy navigation.",
    outcome:
      "The project underlined the value of strong positioning: a focused shopping experience for a specific niche, rather than trying to be a general Halloween store. With more time, the commercial side would go further: stronger product demonstrations, seasonal campaigns, limited-time promotions, and content built specifically around the Halloween buying season.",
  },
};
