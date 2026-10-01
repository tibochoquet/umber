import type { Case } from "../../types";

// Bron: SOURCE TEXT uit de content-vulprompt. Geen enkel feit toegevoegd
// dat daar niet in staat. `year` is niet uit de SOURCE TEXT (die geeft geen
// datum) maar uit de bestandsnaam/-datum van het aangeleverde
// `_THE_FIRST_SHOT_TRAILER.mp4` (gewijzigd 2026-01-08) plus een LinkedIn-
// video-upload op 10 januari 2026 in Rich_Media.csv, twee dagen later — dus
// zelfde bron-firewall, alleen dan voor de datum i.p.v. de inhoud.
// status: "complete" — Outcome hieronder is nu echt, rechtstreeks van jou.
export const theFirstShot: Case = {
  title: "The First Shot",
  slug: "the-first-shot",
  year: 2026,
  medium: "film",
  role: ["Concept & story", "AI-generated visuals, sound and voice"],
  solo: true,
  client: null,
  tools: ["Claude", "ChatGPT", "Kling 01", "Kling 2.5", "Kling 2.6", "Google Nano Banana", "Suno", "ElevenLabs v3"],
  summary:
    "A one-minute AI-generated film about how fear and inherited instincts for conflict create violence even when there is no real enemy.",
  // summary is 132 chars — under the ~140 floor a search snippet wants.
  // Same claim, one clause added, purely for <meta description>; the
  // on-page summary above is untouched.
  metaDescription:
    "A one-minute AI-generated short film about how fear and inherited instincts for conflict create violence and division even when there is no real enemy to fight.",
  video: "/video/the-first-shot.mp4",
  // Art-directed cover rather than a frame lifted from the video: the
  // crystalline forest and one of the native creatures the film's humans
  // fire on. Old poster.jpg left in place, unreferenced. Doubles as the
  // <video>'s poster frame.
  poster: "/assets/the-first-shot/cover-hero.webp",
  // Stills from the film itself, in running order.
  gallery: [
    {
      src: "/assets/the-first-shot/gallery/still-06.webp",
      alt: "Still: three figures in pressure suits walking out of the smoke, captioned \"The war was never theirs\".",
      span: "full",
      ratio: 1.778,
    },
    {
      src: "/assets/the-first-shot/gallery/still-02.webp",
      alt: "Still: a shallow turquoise channel running through the alien forest, mist over the water.",
      span: "half",
      ratio: 1.778,
    },
    {
      src: "/assets/the-first-shot/gallery/still-03.webp",
      alt: "Still: a gloved hand on a rifle, captioned \"So we made them our enemy\".",
      span: "half",
      ratio: 1.778,
    },
    {
      src: "/assets/the-first-shot/gallery/still-04.webp",
      alt: "Still: a crystalline creature rearing over a soldier as muzzle flashes light the ground.",
      span: "wide",
      ratio: 1.778,
    },
  ],
  liveUrl: null,
  credits: [],
  tier: "supporting",
  // Taken off the site on request. Draft rather than deleted: the
  // content, the gallery and the trailer are all intact, so putting it
  // back is one word. status: "draft" keeps it out of Selected Work, out
  // of the sitemap, and 404s /work/the-first-shot.
  status: "draft",
  body: {
    context:
      "The first film project built entirely with AI-generated moving image. A one-minute cinematic piece about how fear and learned instincts for conflict create violence even without a real enemy. On an unfamiliar planet, humans fire first while the native creatures only react in self-defense. The piece asks whether conflict is something we find, or something we bring with us.",
    approach:
      "AI tools carry every stage of production: Claude and ChatGPT for the story, Kling (versions 01, 2.5 and 2.6) and Google Nano Banana for the moving image, Suno for the score, ElevenLabs v3 for voice. It marks the first time working professionally with AI-generated moving images: treating AI as a creative partner in the storytelling itself, not a shortcut around it.",
    outcome:
      "The project became less about producing visually impressive AI shots and more about directing AI-generated imagery toward a consistent narrative and visual language: using cinematic composition, pacing, atmosphere and storytelling to carry a theme connected to real-world conflict and war. With more experience, the focus next time would be on character consistency, emotional development, and using sound design to make the shift from peaceful curiosity to violence land harder.",
  },
};
