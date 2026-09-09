// Central place for site-wide copy and config. Clearly marked
// placeholders are noted below and in README.md.

export const site = {
  naam: "Umber",

  // The person behind Umber — named explicitly since the whole site speaks
  // in first person ("I make", "I run", "one person who understands the
  // whole thing") without ever stating who "I" is anywhere but the email
  // address. Rendered as a signature line in Over.tsx.
  persoonNaam: "Tibo Choquet",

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
    titel: "Content and products that sell, not just look good.",
    intro:
      "I make AI product content and the sites and apps that content lives on. I also run my own webshop, so I know what converts, not just what looks good.",
    ctaPrimair: "Start a project",
  },

  over: {
    eyebrow: "Approach",
    titel: "I sell my own products, so I make content that sells.",
    tekst: [
      "Most AI content is made to impress, not to convert. I test what I sell to clients on my own webshop first.",
      "Full-stack creative: I deliver the content and the site or app it lives on. No handoff between agencies, one person who understands the whole thing.",
    ],
  },

  // Short version of over.tekst[0]'s core claim, surfaced right under the
  // hero instead of staying buried on the About section further down —
  // it's the one argument that separates this from every other AI
  // showreel. Same words, just the load-bearing clause on its own.
  proof: "I test what I sell to clients on my own webshop first.",

  // Demoted from a homepage nav item + band to one line at the bottom of
  // the Services page — a nav link to something still in development cost
  // more trust than the interest it generated. Phrased as an inquiry
  // ("tell me if..."), not an offer.
  aiLessen:
    "Also weighing hands-on AI lessons for teams. Nothing scheduled yet, but tell me if that's something you'd want.",

  contact: {
    eyebrow: "Contact",
    titel: "Let's start a project.",
    tekst: "Tell me briefly what you need help with. I'll reply personally.",
    // hello@umber.studio was never a real inbox — swapped for the address
    // that's actually checked. Domain email can replace this later if
    // umber.studio ever becomes a real, monitored address.
    email: "tibo.choquet@gmail.com",
    phone: "0614026769",
    responseTime: "Within 24 hours",
    whatIAsk:
      "Send whatever you have: what the product or project is, a link to your shop or brand, when you need it, and a rough budget. Product photos help but aren't required to start. You'll hear back within one working day.",
  },

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tibo-choquet-078400279/" },
    { label: "Instagram", href: "https://www.instagram.com/tibochoquet/" },
  ],
};
