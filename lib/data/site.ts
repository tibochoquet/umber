// Central place for site-wide copy and config. Clearly marked
// placeholders are noted below and in README.md.

export const site = {
  naam: "Umber",

  // A mix of AI-generated clips, played back-to-back in a random order
  // that reshuffles on every visit — see components/sections/Hero.tsx.
  // heroPosterSrc is a frame from alien-forest.mp4, shown before the
  // shuffle picks a starting clip and as the static prefers-reduced-motion
  // fallback.
  heroVideoClips: [
    "/video/header-mix/alien-forest.mp4",
    "/video/header-mix/alien-cry.mp4",
    "/video/header-mix/riverbank.mp4",
    "/video/header-mix/aerial-river.mp4",
    "/video/header-mix/train-night.mp4",
    "/video/header-mix/jazz-bar.mp4",
    "/video/header-mix/nightclub.mp4",
    "/video/header-mix/guitar-ai.mp4",
  ] as string[],
  heroPosterSrc: "/assets/hero-poster.jpg" as string | null,

  hero: {
    eyebrow: "AI creative technologist",
    titel: "Content and products that sell — not just look good.",
    intro:
      "I make AI product content and the sites and apps that content lives on. I also run my own webshop — so I know what converts, not just what looks good.",
    ctaPrimair: "Start a project",
  },

  over: {
    eyebrow: "Approach",
    titel: "I sell my own products, so I make content that sells.",
    tekst: [
      "Most AI content is made to impress, not to convert. I run my own webshop — every technique I use for clients, I've tested on my own products first.",
      "Full-stack creative: I deliver the content and the site or app it lives on. No handoff between agencies, one person who understands the whole thing.",
    ],
  },

  // Short version of over.tekst[0]'s core claim, surfaced right under the
  // hero instead of staying buried on the About section further down —
  // it's the one argument that separates this from every other AI
  // showreel. Same words, just the load-bearing clause on its own.
  proof: "I run my own webshop — every technique I use for clients, I've tested on my own products first.",

  // Demoted from a homepage nav item + band to one line at the bottom of
  // the Services page — a nav link to something still in development cost
  // more trust than the interest it generated. Phrased as an inquiry
  // ("tell me if..."), not an offer.
  aiLessen:
    "Also weighing hands-on AI lessons for teams — nothing scheduled yet, but tell me if that's something you'd want.",

  contact: {
    eyebrow: "Contact",
    titel: "Let's start a project.",
    tekst: "Tell me briefly what you need help with — I'll reply personally.",
    // hello@umber.studio was never a real inbox — swapped for the address
    // that's actually checked. Domain email can replace this later if
    // umber.studio ever becomes a real, monitored address.
    email: "tibo.choquet@gmail.com",
    phone: "0614026769",
    responseTime: "Within 24 hours",
    // TODO (Tibo): the only one you didn't cover — what you actually need
    // from a lead before starting (budget range, timeline, examples of
    // what they want, brand assets, etc). See CONTENT-TODO.md.
    whatIAsk: "TODO — what you need from a lead before starting",
  },

  // A general project-minimum figure for the Contact section — separate
  // from the per-service "From — €X" slots on the Services page
  // (lib/data/services.ts). Both point at the same €100/h rate: every
  // project's scope differs too much for a fixed number, so both send
  // people to get in touch for a real quote rather than promising a fixed
  // starting price.
  pricing: {
    startingAt: "€100/hour — every project's different, so get in touch for a real quote.",
  },

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tibo-choquet-078400279/" },
    { label: "Instagram", href: "https://www.instagram.com/tibochoquet/" },
  ],
};
