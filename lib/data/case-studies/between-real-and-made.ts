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
  // The film's own cover frame — the club — at your request, in place of
  // the site screenshot. The two similarly named files here are not the
  // same picture: poster.jpg is this still, while poster-*.webp is the
  // exhibition poster (the branded layout with the TV and the phone),
  // which is what the earlier swap used and is still there unreferenced.
  // Also doubles as the <video>'s poster frame, which is what this frame
  // was cut for in the first place.
  poster: "/assets/between-real-and-made/poster.jpg",
  // The four-part experience, in the order a participant met it: the
  // film first, then the discussion tool the group used afterwards.
  gallery: [
    {
      src: "/assets/between-real-and-made/gallery/still-club-crowd.webp",
      alt: "Still from the film: a figure seen from behind in a crowded club, phones raised toward the DJ booth.",
      span: "full",
      ratio: 1.791,
    },
    {
      src: "/assets/between-real-and-made/gallery/still-train.webp",
      alt: "Still from the film: a commuter on a night train wearing headphones, scrolling on a phone.",
      span: "half",
      ratio: 1.791,
    },
    {
      src: "/assets/between-real-and-made/gallery/still-jazz-bar.webp",
      alt: "Still from the film: a live trio playing to a full room in a warm-lit jazz bar.",
      span: "half",
      ratio: 1.791,
    },
    {
      src: "/assets/between-real-and-made/gallery/still-guitar.webp",
      alt: "Still from the film: close on hands playing an acoustic guitar, stage lights behind.",
      span: "wide",
      ratio: 1.791,
    },
    {
      src: "/assets/between-real-and-made/gallery/tool-scepticus.webp",
      alt: "Discussion tool, card 01 — De Scepticus: a stated position on AI and music with three questions for the group.",
      span: "half",
      ratio: 1.792,
    },
    {
      src: "/assets/between-real-and-made/gallery/tool-twijfelaar.webp",
      alt: "Discussion tool, card 02 — De Twijfelaar: the undecided position, with its own three questions.",
      span: "half",
      ratio: 1.792,
    },
    {
      src: "/assets/between-real-and-made/gallery/tool-pragmaticus.webp",
      alt: "Discussion tool, card 03 — De Pragmaticus: the situational position, framed around where the line sits.",
      span: "half",
      ratio: 1.792,
    },
    {
      src: "/assets/between-real-and-made/gallery/tool-cynicus.webp",
      alt: "Discussion tool, card 05 — De Cynicus: the hypocrisy position, questioning what authenticity is worth.",
      span: "half",
      ratio: 1.792,
    },
    {
      src: "/assets/between-real-and-made/gallery/title-optimist.webp",
      alt: "Title card for De Optimist, set over the project's gradient artwork.",
      span: "wide",
      ratio: 1.792,
    },
    {
      src: "/assets/between-real-and-made/cover-1920.webp",
      alt: "Homepage of betweenrealandmade.nl, the site built to host the experience.",
      span: "wide",
      ratio: 1.6,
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
      "Tested with 12 participants in an informal setting: 5 distinct profiles emerged, and the film itself took 40+ iterated prompts to generate. What stood out in these sessions: context shapes perception more than the content itself; emotional response tended to come before rational judgement; the profile cards were named most often by participants; the moment of reveal significantly affects the story people tell afterward; and the jazz-bar scene drew the strongest reactions and the longest conversations. Follow-up work identified: a longitudinal session weeks later to see whether a participant's position holds or shifts, testing with a broader demographic beyond 18–30-year-olds interested in design and music, and letting participants self-identify with a profile in a future version.",
  },
};
