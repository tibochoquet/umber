import type { Case } from "../../types";

// Bron: uitsluitend de SOURCE TEXT uit de content-vulprompt. Dit is de
// EERSTE prototype-scène uit het CMD-afstudeerproject, expliciet iets
// anders dan de latere, volledige "Between Real and Made"-ervaring
// (zie case-studies/between-real-and-made.ts) — dus geen feiten van die
// site hierin gemengd, alleen een liveUrl-verwijzing zoals gevraagd.
// video/poster ontbreken omdat source-material/video/music-prototype.mp4
// nooit is aangeleverd — vandaar status: "draft", ondanks dat de Outcome
// hieronder wel echte inhoud heeft (geen TODO nodig).
export const musicPrototype: Case = {
  title: "Music Prototype",
  slug: "music-prototype",
  year: "TODO",
  medium: "film",
  role: ["Concept & story", "AI-generated visuals & music", "Editing", "Sound design"],
  solo: true,
  client: null,
  tools: ["Suno", "Nano Banana", "Kling 2.5", "Sora 2"],
  summary:
    "A late-night practice scene, the first prototype for a graduation project on AI's future role in music — the music keeps playing after he stops.",
  video: null,
  poster: "TODO: still frame from music-prototype video, once source-material/video/music-prototype.mp4 is supplied.",
  gallery: [],
  liveUrl: "https://betweenrealandmade.nl",
  credits: [],
  tier: "lead",
  status: "draft",
  body: {
    context:
      "Part of a CMD graduation project researching how artificial intelligence might reshape the future of music and the role of the musician. This is the first audiovisual prototype from that research: a short scene of a musician practicing late at night, where the music keeps playing even after he stops.",
    approach:
      "Built with generative AI — Suno for the music, Nano Banana and Kling 2.5 for the visuals, Sora 2 for additional generation — combined with manual editing and sound design. Tested with users afterwards.",
    outcome:
      "User testing showed the strongest elements were the idea of AI taking over the music, and the atmosphere of the scene. The story and its emotional weight need strengthening, and the guitar performance needs tighter synchronisation with the generated music.",
  },
};
