import type { Case } from "../../types";

// Bron: uitsluitend de SOURCE TEXT uit de content-vulprompt. School-
// project, geen echte klant — client: null.
// video/poster ontbreken omdat source-material/video/music-video-chihiro.mp4
// nooit is aangeleverd — vandaar status: "draft".
export const musicVideoChihiro: Case = {
  title: "Chihiro — Music Video",
  slug: "music-video-chihiro",
  year: "TODO",
  medium: "film",
  role: ["Editing", "Sound design"],
  solo: false,
  client: null,
  tools: [],
  summary:
    "A school project reinterpreting Billie Eilish's \"Chihiro\" as an original music video, shot in a single 7am-to-2am day.",
  video: null,
  poster: "TODO: still frame from music-video-chihiro video, once source-material/video/music-video-chihiro.mp4 is supplied.",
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
