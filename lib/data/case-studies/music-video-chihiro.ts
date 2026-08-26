import type { Case } from "../../types";

// Bron: SOURCE TEXT uit de content-vulprompt. School-project, geen echte
// klant — client: null. `year` uit de bestandsdatum van het aangeleverde
// "_CHIHIRO_TIBO_LUNA_TESSA_HUGO_FINAL.mp4" (2025-10-30), bevestigd door
// een LinkedIn-video-upload op 2 november 2025 in Rich_Media.csv. Verhaal/
// kleursysteem in context komt rechtstreeks van jouw eigen Outcome-
// antwoord — nieuwe info van de maker zelf, geen ander-sitebron.
// Video is 2:47 en weegt na compressie ~40MB, dus nog boven de 25MB-grens
// uit de brief — zie HARVEST-REPORT.md, langer clip dan de rest.
// status: "draft" — set back to draft at your request: a traditionally
// shot school project (real director, DoP, actors), not AI-generated
// work, doesn't fit the site's AI creative technologist positioning.
// Content below is untouched and still real; flip back to "complete" if
// you want it live again.
export const musicVideoChihiro: Case = {
  title: "Chihiro: Music Video",
  slug: "music-video-chihiro",
  year: 2025,
  medium: "film",
  role: ["Editing", "Sound design"],
  solo: false,
  client: null,
  tools: [],
  summary:
    "A school project reinterpreting Billie Eilish's \"Chihiro\" as a music video about memory, using colour to separate warm and difficult moments from the past.",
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
      "A school assignment: pick a song and build an original music video around it. The team reinterpreted Billie Eilish's \"Chihiro\" as the story of a girl reflecting on different memories, with the visual language shifting depending on how she experiences each one: yellow for warm, positive memories, blue for the more difficult and melancholic ones, letting the audience read the emotional shifts without anything being explained literally. The video closes on the yellow gradually turning to blue, as positive memories become tangled with harder emotions in hindsight.",
    approach:
      "Covered writing, planning, shooting and editing as a team, with a single shoot day running from 7am to 2am.",
    outcome:
      "The project strengthened the ability to combine music, narrative, colour and editing to communicate emotion visually. With more time, the transitions between memories would be refined further, using more subtle visual detail to make the emotional shifts feel even more natural.",
  },
};
