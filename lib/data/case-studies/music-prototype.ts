import type { Case } from "../../types";

// Bron: SOURCE TEXT uit de content-vulprompt. Dit is de EERSTE prototype-
// scène uit het CMD-afstudeerproject, expliciet iets anders dan de latere,
// volledige "Between Real and Made"-ervaring (zie between-real-and-made.ts)
// — dus geen feiten van die site hierin gemengd, alleen een liveUrl-
// verwijzing zoals gevraagd. `year` uit de bestandsdatum van het
// aangeleverde "Eerste Prototype Af.mp4" (2026-03-10), bevestigd door een
// LinkedIn-video-upload op 11 maart 2026 in Rich_Media.csv.
// status: "complete" — video nu aanwezig, en de Outcome was al echt.
export const musicPrototype: Case = {
  title: "Music Prototype",
  slug: "music-prototype",
  year: 2026,
  medium: "film",
  role: ["Concept & story", "AI-generated visuals & music", "Editing", "Sound design"],
  solo: true,
  client: null,
  tools: ["Suno", "Nano Banana", "Kling 2.5", "Sora 2"],
  summary:
    "A late-night practice scene, the first prototype for a graduation project on AI's future role in music: the music keeps playing after he stops.",
  video: "/video/music-prototype.mp4",
  // Swapped the tight hands-on-guitar crop for a wider designated still
  // (source-material/covers/music-prototype-still.png, "filmstill-
  // prototype01" — found alongside the project's other files) that keeps
  // the room, the desk and the lyrics sheet in frame instead of just the
  // instrument. Center-crop to 16:9 worked cleanly since the subject
  // already sits mid-frame. Old poster.jpg left in place, unreferenced.
  poster: "/assets/music-prototype/poster-1920.webp",
  gallery: [],
  liveUrl: "https://betweenrealandmade.nl",
  credits: [],
  // Carousel line-up is now Daily Pet Goods / Between Real and Made /
  // Magic Halloween Props specifically — see lib/data/case-studies/index.ts.
  tier: "supporting",
  status: "complete",
  body: {
    context:
      "Part of a CMD graduation project researching how artificial intelligence might reshape the future of music and the role of the musician. This is the first audiovisual prototype from that research: a short scene of a musician practicing late at night, where the music keeps playing even after he stops.",
    approach:
      "Built with generative AI (Suno for the music, Nano Banana and Kling 2.5 for the visuals, Sora 2 for additional generation), combined with manual editing and sound design. Tested with users afterwards.",
    outcome:
      "User testing showed the strongest elements were the idea of AI taking over the music, and the atmosphere of the scene. The story and its emotional weight need strengthening, and the guitar performance needs tighter synchronisation with the generated music.",
  },
};
