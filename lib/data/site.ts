// Central place for site-wide copy and config. Clearly marked
// placeholders are noted below and in README.md.

export const site = {
  naam: "Umber",

  // Empty = no video, the static hero fallback is shown. Set a path to a
  // video file in /public/video/ once one is available.
  heroVideoSrc: null as string | null,
  // Empty = no poster image, the hero just shows the brand colour (bg-bg)
  // + typography. Set a path to a real poster/still image here once one
  // is available. Never fill this in with a placeholder asset that has
  // visible text baked in — that reads as a bug (see README.md).
  heroPosterSrc: null as string | null,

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

  aiLessen: {
    eyebrow: "Coming soon · on request",
    titel: "AI Lessons",
    tekst:
      "Hands-on lessons on AI content and tools for teams who want to learn to do it themselves. Still in development — interested? Let me know via the contact form.",
  },

  contact: {
    eyebrow: "Contact",
    titel: "Let's start a project.",
    tekst: "Tell me briefly what you need help with — I'll reply personally.",
    email: "hello@umber.studio",
  },

  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};
