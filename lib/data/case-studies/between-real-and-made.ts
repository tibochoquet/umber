import type { Case } from "../../types";

// Bron: geharvest van betweenrealandmade.nl (zie
// source-material/harvest/betweenrealandmade/). Dit is de VOLLEDIGE,
// afgeronde CMD-afstudeerervaring — een apart, groter project dan de
// vroege music-prototype-scène (zie music-prototype.ts), vandaar een
// eigen case in plaats van samenvoegen. De vier "Bewijs van Concept"-
// cijfers (12 deelnemers, 100%, 5 profielen, 40+ prompts) stonden als "0"
// in de statische HTML (animated counters) — de echte waardes zijn
// teruggevonden in de client-JS-bundle van de site zelf, dus nog steeds
// een feit van de site, niet verzonnen.
export const betweenRealAndMade: Case = {
  title: "Between Real and Made",
  slug: "between-real-and-made",
  year: 2026,
  medium: "research",
  role: [
    "Research design",
    "AI-generated film",
    "Interaction/tool design",
    "UX research & testing",
    "Web design & development",
  ],
  solo: true,
  client: null,
  tools: ["Nano Banana 2", "Kling 3.0", "Next.js"],
  summary:
    "A CMD graduation research project on how generative AI changes how people experience, value and discuss music, built as a four-part participant experience.",
  // The 2:40 film itself — was never wired in before (video stayed null),
  // so the case page could only ever show the static site cover with
  // nothing to click. Master (source-material/video/
  // between-real-and-made-master.mp4, 188MB, 1080p) re-encoded to h264
  // CRF 28 for web delivery; see the commit message for size reasoning.
  video: "/video/between-real-and-made.mp4",
  // This is a video, so the cover is the video's own cover — the actual
  // exhibition poster (source-material/covers/between-real-and-made-
  // poster.jpg, found alongside the other project files), top-anchored
  // when cropped to 16:9 so the title stays in frame rather than getting
  // cropped out by a center crop. Also doubles as the <video>'s poster
  // frame. The site-screenshot cover (previous pass) stays in the
  // gallery — genuinely useful there, just not the right cover for a
  // video-first case. The original (pre-screenshot) poster.jpg is still
  // sitting in public/assets/, unreferenced, untouched either way.
  poster: "/assets/between-real-and-made/poster-1920.webp",
  gallery: [
    {
      src: "/assets/between-real-and-made/scene-scroll.jpg",
      alt: "Still of a person scrolling through a phone, from the Between Real and Made AI-generated short film.",
    },
    {
      src: "/assets/between-real-and-made/scene-street-musician.jpg",
      alt: "Still of a street musician performing, from the Between Real and Made AI-generated short film.",
    },
    {
      src: "/assets/between-real-and-made/scene-dj-set.jpg",
      alt: "Still of a DJ performing to a crowd, from the Between Real and Made AI-generated short film.",
    },
    {
      src: "/assets/between-real-and-made/scene-jazz-bar.jpg",
      alt: "Still of a jazz bar performance, from the Between Real and Made AI-generated short film — the scene participants named as producing the most emotion.",
    },
    {
      src: "/assets/between-real-and-made/cover-1920.webp",
      alt: "Homepage of Between Real and Made, showing the illustrated title treatment over a photo of festival-goers seated around a table.",
    },
  ],
  liveUrl: "https://betweenrealandmade.nl",
  credits: [],
  // Carousel line-up is now Daily Pet Goods / Between Real and Made /
  // Magic Halloween Props specifically — see lib/data/case-studies/index.ts.
  tier: "lead",
  status: "complete",
  body: {
    context:
      "A CMD graduation research project asking how the rise of generative AI affects the recognition, appreciation and structural position of music and audiovisual makers, and what that means for how we experience image and sound as \"human\". Rather than a written thesis alone, the research takes the form of an immersive four-part participant experience: watch a 2:40 AI-generated short film (deliberately shown without any signal of its artificial origin), answer four questions about it in an interactive discussion tool, receive one of five distinct listener profiles, then discuss the film and the tool with others using that profile as a starting point.",
    approach:
      "The film (2:40, 1080p, generated with Nano Banana 2 and Kling 3.0) is the first act: it builds emotional engagement before the question of authenticity is ever raised. Only after the session does the AI origin get revealed, which required careful debriefing. The tool and the five listener profiles (De Scepticus, De Twijfelaar, De Pragmaticus, De Optimist, De Cynicus) turn that reveal into a structured conversation rather than a single verdict. The site itself, including the interactive tool and profile cards, is designed and built to carry that experience end to end. The full 147-page research, design and development process is documented separately.",
    outcome:
      "Tested with 12 participants in an informal setting: 100% experienced a conversation sparked by the film and tool, 5 distinct profiles emerged consistently, and the film itself took 40+ iterated prompts to generate. Key findings: context shapes perception more than the content itself; emotional response consistently precedes rational judgement; the profile cards were named by participants as the strongest part of the experience; the moment of reveal significantly affects the story people tell afterward; and the jazz-bar scene produced the most emotion and the most productive conversations. Follow-up work identified: a longitudinal session weeks later to see whether a participant's position holds or shifts, testing with a broader demographic beyond 18–30-year-olds interested in design and music, and letting participants self-identify with a profile in a future version.",
  },
};
