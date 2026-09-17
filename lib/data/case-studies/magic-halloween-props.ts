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
  // Art-directed cover now, in place of the live site capture. The
  // capture (cover-1920.webp) is untouched and still the first gallery
  // image below: that one is the site, this one is the case.
  poster: "/assets/magic-halloween-props/cover-hero.webp",
  // The animatronics themselves, shot the way the product pages show
  // them — full height against black, which is also how they read in a
  // haunted house.
  gallery: [
    {
      src: "/assets/magic-halloween-props/cover-1920.webp",
      alt: "Homepage of Magic Halloween Props, a headless horseman and two robed figures lit against a night graveyard scene.",
      span: "full",
      ratio: 1.6,
    },
    {
      src: "/assets/magic-halloween-props/gallery/prop-ghost-girl.webp",
      alt: "Animatronic prop: a ghost girl in a torn shift dress, arms outstretched.",
      span: "third",
      ratio: 0.805,
    },
    {
      src: "/assets/magic-halloween-props/gallery/prop-pumpkin-reaper.webp",
      alt: "Animatronic prop: a robed figure with a carved, lit pumpkin for a head.",
      span: "third",
      ratio: 0.805,
    },
    {
      src: "/assets/magic-halloween-props/gallery/prop-evil-clown.webp",
      alt: "Animatronic prop: a jester-collared evil clown in harlequin costume holding two puppets.",
      span: "third",
      ratio: 0.805,
    },
    {
      src: "/assets/magic-halloween-props/shop-1920.webp",
      alt: 'The "Horror Collectie" page, the animatronics lined up against the graveyard backdrop with prices.',
      span: "wide",
      ratio: 1.6,
    },
    {
      src: "/assets/magic-halloween-props/gallery/hero-collection.webp",
      alt: "Collection hero from the site: a wolf-girl, a terror clown, a nun and a popping pumpkin staged together in a graveyard outside a haunted house.",
      span: "full",
      ratio: 1.791,
    },
    {
      src: "/assets/magic-halloween-props/gallery/hero-riding-dead.webp",
      alt: "Section hero: the Riding Dead, a headless horseman animatronic on a skeletal horse in a misted wood.",
      span: "half",
      ratio: 1.791,
    },
    {
      src: "/assets/magic-halloween-props/gallery/hero-soul-reaper.webp",
      alt: "Premium animatronics hero: the Soul Reaper, a robed figure holding an open book, lit in a dark forest.",
      span: "half",
      ratio: 1.791,
    },
    {
      src: "/assets/magic-halloween-props/gallery/prop-crypt-creeper.webp",
      alt: "Animatronic prop: a hooded crypt creeper in draped burlap.",
      span: "third",
      ratio: 0.805,
    },
    {
      src: "/assets/magic-halloween-props/gallery/prop-butcher.webp",
      alt: "Animatronic prop: a butcher zombie in a bloodied apron holding a cleaver.",
      span: "third",
      ratio: 0.805,
    },
    {
      src: "/assets/magic-halloween-props/gallery/prop-reaper.webp",
      alt: "Animatronic prop: a grim reaper with a lit skull face and a wooden staff.",
      span: "third",
      ratio: 0.805,
    },
    {
      src: "/assets/magic-halloween-props/gallery/prop-crow-cage.webp",
      alt: "Animatronic prop: a lit iron birdcage with a crow inside.",
      span: "half",
      ratio: 0.805,
    },
    {
      src: "/assets/magic-halloween-props/gallery/prop-mummy.webp",
      alt: "Animatronic prop: a mummy wrapped in aged linen, arms raised.",
      span: "half",
      ratio: 0.805,
    },
    {
      src: "/assets/magic-halloween-props/product-1920.webp",
      alt: "Product page of Magic Halloween Props, showing one animatronic with its specifications.",
      span: "wide",
      ratio: 1,
    },
    {
      src: "/assets/magic-halloween-props/gallery/screen-mobile-home.webp",
      alt: "The homepage on a phone.",
      span: "third",
      ratio: 0.462,
    },
  ],
  liveUrl: "https://magichalloweenprops.nl",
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
