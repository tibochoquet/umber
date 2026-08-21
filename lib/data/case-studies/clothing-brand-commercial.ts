import type { Case } from "../../types";

// Bron: uitsluitend de SOURCE TEXT uit de content-vulprompt. Fictief merk,
// coursework — geen echte klant, dus client: null (niet verzinnen).
// video/poster ontbreken omdat source-material/video/commercial.mp4 nooit
// is aangeleverd — vandaar status: "draft".
export const clothingBrandCommercial: Case = {
  title: "Fictional Clothing Brand — Commercial",
  slug: "clothing-brand-commercial",
  year: "TODO",
  medium: "film",
  role: ["Directing Assistant", "Sound design", "Music production", "Editing", "Colour grading"],
  solo: false,
  client: null,
  tools: [],
  summary:
    "A full-pipeline audiovisual commercial for a fictional clothing brand, from early creative development through post-production, made as coursework.",
  video: null,
  poster: "TODO: still frame from clothing-brand-commercial video, once source-material/video/commercial.mp4 is supplied.",
  gallery: [],
  liveUrl: null,
  credits: [
    { name: "Tessa Melleraud de Villars", role: "Director" },
    { name: "Julie Setzekorn", role: "DoP / Camera Operator" },
    { name: "Mathys Thieffine", role: "Producer / First Assistant" },
    { name: "Julie Zenner", role: "Production Coordinator" },
    { name: "Sam Achache", role: "Production Coordinator" },
    { name: "Marie Roios", role: "Production Assistant" },
    { name: "Juliette De Grandpré", role: "Production Assistant" },
    { name: "Antoine Caroubi", role: "Post-Production Manager" },
    { name: "Amélia Candelon", role: "Production Director" },
  ],
  tier: "supporting",
  status: "draft",
  body: {
    context: "An audiovisual commercial for a fictional clothing brand, made as coursework with a full production team.",
    approach:
      "Involved across the full pipeline, from the early creative phase through post-production, with responsibilities spanning directing assistance, sound design, music production, editing and colour grading — alongside a team covering direction, camera and production.",
    outcome:
      "TODO: What actually came of this — grade, screening, what worked or didn't in the final cut, what you'd change about the sound or grade with hindsight?",
  },
};
