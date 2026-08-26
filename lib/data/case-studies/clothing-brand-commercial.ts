import type { Case } from "../../types";

// Bron: SOURCE TEXT uit de content-vulprompt. Fictief merk, coursework —
// geen echte klant, dus client: null (niet verzinnen). Titel "CTRL.RUE" was
// eerder alleen een vermoeden (gevonden op de oude Webflow-portfolio, zie
// HARVEST-REPORT.md) en dus NIET overgenomen — nu bevestigd doordat de
// aangeleverde video zelf "_CTRLRUE_60s_16_9_FINAL.mp4" heet, een feit van
// het aangeleverde bestand, niet van die andere site. `year` uit de
// bestandsdatum (2025-12-04), bevestigd door een LinkedIn-video-upload op
// 9 december 2025 in Rich_Media.csv. Streetwear/graffiti-beschrijving in
// context + summary komt rechtstreeks van jouw eigen Outcome-antwoord —
// nieuwe info van de maker zelf, geen ander-sitebron, dus geen probleem
// met de bron-firewall.
// status: "draft" — set back to draft at your request: a traditionally
// shot commercial, not AI-generated work, doesn't fit the site's AI
// creative technologist positioning. Content below is untouched and
// still real; flip back to "complete" if you want it live again.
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
    "A streetwear commercial for a fictional brand, built around graffiti-inspired visuals, vibrant colour and an urban aesthetic.",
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
    context:
      "A streetwear commercial for a fictional clothing brand, made as coursework with a full production team. Built around a bold, energetic visual identity: graffiti-inspired elements, vibrant colour and an urban aesthetic communicate the brand's attitude and character.",
    approach:
      "Involved across the full pipeline, from the early creative phase through post-production, with responsibilities spanning directing assistance, sound design, music production, editing and colour grading. Rather than treating shots individually, colour, editing, graffiti and composition were considered together to build one recognizable style for the brand.",
    outcome:
      "Looking back, the connection between the clothing and the environment could be pushed further, and the edit's pacing refined to make the commercial feel more dynamic. The project strengthened the ability to turn a brand's visual identity into a complete audiovisual concept, not just a set of individually strong shots.",
  },
};
