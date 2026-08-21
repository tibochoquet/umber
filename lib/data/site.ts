// Centrale plek voor site-brede copy en config. Duidelijk gemarkeerde
// placeholders staan hieronder en in README.md.

export const site = {
  naam: "Umber",

  // Leeg = geen video, statische hero-fallback wordt getoond. Zet hier een
  // pad naar een videobestand in /public/video/ zodra dat beschikbaar is.
  heroVideoSrc: null as string | null,
  // Leeg = geen posterbeeld, de hero toont dan gewoon de merkkleur (bg-bg) +
  // typografie. Zet hier een pad naar een echte poster-/stilstaand beeld
  // zodra dat beschikbaar is. Nooit een placeholder-asset met zichtbare
  // tekst hier invullen — dat leest als een bug (zie README.md).
  heroPosterSrc: null as string | null,

  hero: {
    eyebrow: "AI creative technologist",
    titel: "Content en producten die verkopen — niet alleen mooi ogen.",
    intro:
      "Ik maak AI-productcontent en de sites en apps waar die content op leeft. Zelf run ik ook een webshop — dus ik weet wat converteert, niet alleen wat er goed uitziet.",
    ctaPrimair: "Start een project",
  },

  over: {
    eyebrow: "Aanpak",
    titel: "Ik verkoop zelf, dus ik maak content die verkoopt.",
    tekst: [
      "De meeste AI-content is gemaakt om te imponeren, niet om te converteren. Ik run zelf een webshop — elke techniek die ik voor klanten inzet, heb ik eerst op mijn eigen producten getest.",
      "Full-stack creatief: ik lever de content én de site of app waar hij op leeft. Geen overdracht tussen bureaus, één iemand die het geheel begrijpt.",
    ],
  },

  aiLessen: {
    eyebrow: "Binnenkort · op aanvraag",
    titel: "AI-lessen",
    tekst:
      "Praktijkgerichte lessen over AI-content en -tools voor teams die het zelf willen leren doen. Nog in ontwikkeling — interesse? Laat het weten via het contactformulier.",
  },

  contact: {
    eyebrow: "Contact",
    titel: "Laten we een project starten.",
    tekst: "Vertel kort waar je hulp bij zoekt — ik reageer persoonlijk.",
    email: "hallo@umber.studio",
  },

  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};
