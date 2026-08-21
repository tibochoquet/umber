import type { Case } from "../../types";

// Bron: SOURCE TEXT uit de content-vulprompt. School-project, geen echte
// klant — client: null. `year` uit de bestandsdatum van het aangeleverde
// "_CHIHIRO_TIBO_LUNA_TESSA_HUGO_FINAL.mp4" (2025-10-30), bevestigd door
// een LinkedIn-video-upload op 2 november 2025 in Rich_Media.csv.
// status blijft "draft": Outcome is nog een echte TODO-vraag, geen feit.
// Video is 2:47 en weegt na compressie ~40MB, dus nog boven de 25MB-grens
// uit de brief — zie HARVEST-REPORT.md, langer clip dan de rest.
export const musicVideoChihiro: Case = {
  title: "Chihiro — Music Video",
  slug: "music-video-chihiro",
  year: 2025,
  medium: "film",
  role: ["Editing", "Sound design"],
  solo: false,
  client: null,
  tools: [],
  summary:
    "A school project reinterpreting Billie Eilish's \"Chihiro\" as an original music video, shot in a single 7am-to-2am day.",
  video: "/video/music-video-chihiro.mp4",
  poster: "/assets/music-video-chihiro/poster.jpg",
  gallery: [],
  liveUrl: null,
  credits: [
    { name: "Hugo Bernard", role: "Director" },
    { name: "Luna Duret", role: "DoP / Production" },
    { name: "Tessa Melleraud de Villars", role: "Artistic Direction / Production Supervision" },
    { name: "Victor Grolleau", role: "Actor" },
    { name: "Clémence Crouïgneau", role: "Actor" },
  ],
  tier: "supporting",
  status: "draft",
  body: {
    context:
      "A school assignment: pick a song and build an original music video around it. The team chose to reinterpret Billie Eilish's \"Chihiro\" with its own visual language and atmosphere.",
    approach:
      "Covered writing, planning, shooting and editing as a team, with a single shoot day running from 7am to 2am.",
    outcome:
      "TODO: What came of this — grade, screening, audience reaction, what the edit or sound design would look like with more time?",
  },
};
