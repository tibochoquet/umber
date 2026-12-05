import type { Locale } from "../i18n";

// Central place for site-wide copy and config. Clearly marked
// placeholders are noted below and in README.md.
//
// Wat niet van taal afhangt staat in `site`, de teksten staan per taal in
// `siteCopy`. Nederlands is de hoofdtaal: die versie is geschreven, de
// Engelse is de oorspronkelijke tekst van de site.
export const site = {
  naam: "Umber",

  // The person behind Umber — named explicitly since the whole site speaks
  // in first person ("I make", "I run", "one person who understands the
  // whole thing") without ever stating who "I" is anywhere but the email
  // address. Rendered as a signature line in Over.tsx.
  persoonNaam: "Tibo Choquet",

  // The brand film: a single 18s seamless loop, muted by default —
  // Hero.tsx starts it at a random point on every load/reload and offers
  // a fullscreen-with-sound option. heroPosterSrc is a frame from this
  // clip (the sculpture-gallery scene), shown before the video's first
  // frame is ready and as the static prefers-reduced-motion fallback.
  heroVideoSrc: "/video/hero.mp4" as string,
  heroPosterSrc: "/assets/hero-poster.jpg" as string | null,

  email: "tibo@umberstudio.nl",

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tibo-choquet-078400279/" },
    { label: "Instagram", href: "https://www.instagram.com/umberstudio.nl/" },
  ],
};

export interface SiteCopy {
  hero: { eyebrow: string; titel: string; intro: string; ctaPrimair: string };
  over: { eyebrow: string; titel: string; tekst: string[] };
  /** Short version of over.tekst[0]'s core claim, surfaced right under the
   *  hero instead of staying buried on the About section further down —
   *  it's the one argument that separates this from every other AI
   *  showreel. Same words, just the load-bearing clause on its own. */
  proof: string;
  contact: {
    eyebrow: string;
    titel: string;
    tekst: string;
    responseTime: string;
    whatIAsk: string;
  };
}

export const siteCopy: Record<Locale, SiteCopy> = {
  nl: {
    hero: {
      // Vakterm, en zo staat het ook op LinkedIn — niet vertaald.
      eyebrow: "AI creative technologist",
      // De komma is functioneel: Hero.tsx splitst de zin daarop en zet het
      // eerste deel enorm groot. Een vertaling zonder komma breekt die
      // opmaak.
      titel: "Content en producten die verkopen, niet alleen mooi staan.",
      intro:
        "Ik maak AI-productcontent en de sites en apps waar die content op staat. Ik heb zelf een webshop, dus ik weet wat verkoopt en niet alleen wat er goed uitziet.",
      ctaPrimair: "Start een project",
    },

    over: {
      eyebrow: "Werkwijze",
      titel: "Ik verkoop mijn eigen producten, dus ik maak content die verkoopt.",
      tekst: [
        "De meeste AI-content is gemaakt om indruk te maken, niet om te verkopen. Wat ik aan klanten lever, test ik eerst in mijn eigen webshop.",
        "Full-stack creative: ik lever de content én de site of app waar hij op staat. Geen overdracht tussen bureaus, maar één iemand die het geheel overziet.",
      ],
    },

    proof: "Wat ik aan klanten lever, test ik eerst in mijn eigen webshop.",

    contact: {
      eyebrow: "Contact",
      titel: "Laten we beginnen.",
      tekst: "Vertel kort waar je hulp bij nodig hebt. Ik antwoord zelf.",
      responseTime: "Antwoord binnen 24 uur",
      whatIAsk:
        "Stuur wat je hebt: wat het product of project is, een link naar je shop of merk, wanneer het klaar moet zijn en een richtbedrag. Productfoto's helpen, maar zijn niet nodig om te beginnen. Je hoort binnen één werkdag van me.",
    },
  },

  en: {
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

    proof: "I test what I sell to clients on my own webshop first.",

    contact: {
      eyebrow: "Contact",
      titel: "Let's start a project.",
      tekst: "Tell me briefly what you need help with. I'll reply personally.",
      responseTime: "Replies within 24 hours",
      whatIAsk:
        "Send whatever you have: what the product or project is, a link to your shop or brand, when you need it, and a rough budget. Product photos help but aren't required to start. You'll hear back within one working day.",
    },
  },
};
