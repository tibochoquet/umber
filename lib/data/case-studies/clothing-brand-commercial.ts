import type { Case } from "../../types";

// Bron: SOURCE TEXT uit de content-vulprompt. Fictief merk, coursework —
// geen echte klant, dus client: null (niet verzinnen). Titel "CTRL.RUE" was
// eerder alleen een vermoeden (gevonden op de oude Webflow-portfolio, zie
// HARVEST-REPORT.md) en dus NIET overgenomen — nu bevestigd doordat de
// aangeleverde video zelf "_CTRLRUE_60s_16_9_FINAL.mp4" heet, een feit van
// het aangeleverde bestand, niet van die andere site. `year` uit de
// bestandsdatum (2025-12-04), bevestigd door een LinkedIn-video-upload op
// 9 december 2025 in Rich_Media.csv.
export const clothingBrandCommercial: Case = {
  title: "CTRL.RUE",
  slug: "clothing-brand-commercial",
  year: 2025,
  medium: "film",
  role: ["Directing Assistant", "Sound design", "Music production", "Editing", "Colour grading"],
  solo: false,
  client: null,
  tools: [],
  summary:
    "A full-pipeline audiovisual commercial for a fictional clothing brand, from early creative development through post-production, made as coursework.",
  video: "/video/clothing-brand-commercial.mp4",
  poster: "/assets/clothing-brand-commercial/poster.jpg",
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
