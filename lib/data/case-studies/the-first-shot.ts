import type { Case } from "../../types";

// Bron: uitsluitend de SOURCE TEXT uit de content-vulprompt (geen eigen
// site om te scrapen). Geen enkel feit toegevoegd dat daar niet in staat.
// video/poster ontbreken omdat source-material/video/the-first-shot.mp4
// nooit is aangeleverd — vandaar status: "draft".
export const theFirstShot: Case = {
  title: "The First Shot",
  slug: "the-first-shot",
  year: "TODO",
  medium: "film",
  role: ["Concept & story", "AI-generated visuals, sound and voice"],
  solo: true,
  client: null,
  tools: ["Claude", "ChatGPT", "Kling 01", "Kling 2.5", "Kling 2.6", "Google Nano Banana", "Suno", "ElevenLabs v3"],
  summary:
    "A one-minute AI-generated film about how fear and inherited instincts for conflict create violence even when there is no real enemy.",
  video: null,
  poster: "TODO: still frame from the-first-shot video, once source-material/video/the-first-shot.mp4 is supplied.",
  gallery: [],
  liveUrl: null,
  credits: [],
  tier: "lead",
  status: "draft",
  body: {
    context:
      "The first film project built entirely with AI-generated moving image. A one-minute cinematic piece about how fear and learned instincts for conflict create violence even without a real enemy. On an unfamiliar planet, humans fire first while the native creatures only react in self-defense — the piece asks whether conflict is something we find, or something we bring with us.",
    approach:
      "AI tools carry every stage of production: Claude and ChatGPT for the story, Kling (versions 01, 2.5 and 2.6) and Google Nano Banana for the moving image, Suno for the score, ElevenLabs v3 for voice. It marks the first time working professionally with AI-generated moving images — treating AI as a creative partner in the storytelling itself, not a shortcut around it.",
    outcome:
      "TODO: What actually came of this — has it screened anywhere, what was the audience or peer reaction, what would you change now that you know more about AI video tools?",
  },
};
