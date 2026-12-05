export type ServiceTier = "primary" | "secondary" | "onRequest";

export interface Service {
  tier: ServiceTier;
  titel: string;
  omschrijving: string;
  /** Per-deliverable, e.g. "From €600 per product set". "By arrangement"
   *  for onRequest since bespoke work isn't priced in advance. */
  priceLabel: string;
  /** What that price actually includes, e.g. "10 images + one 10–15
   *  second video". */
  priceNote: string;
  /** Scope boundaries — revisions, deposit, turnaround, delivery format.
   *  Kept to at most two short lines per service on purpose: this states
   *  the terms, it isn't a full terms-and-conditions block sitting in the
   *  price column. */
  terms: [string, string];
  /** Een doorverwijzing onder de dienst, voor als er een eigen pagina
   *  over bestaat. Alleen AI-productcontent heeft er een: /bol, voor
   *  verkopers op bol. Die pagina bestaat alleen in het Nederlands,
   *  dus het Engelse label zegt dat erbij. */
  cta?: { tekst: string; label: string; href: string };
}

/** A step in the "How it works" sequence on the Services page. */
export interface ProcessStep {
  stap: string;
  titel: string;
  /** The one-line statement of what this step is, set in the display face
   *  a size up from the body copy under it. */
  lead: string;
  omschrijving: string;
  tijdlijn: string;
  /** Which Umber capabilities are involved at this stage, rendered as
   *  small tags under the step. This is deliberately the only place the
   *  full range of capabilities appears — it stays attached to the point
   *  in the process where each one is actually used, rather than being
   *  split off into a separate list of everything on offer. */
  diensten: string[];
}

// ---------------------------------------------------------------------
// Case-model voor lib/data/case-studies/. Enige model in gebruik door de
// live UI (CaseCard.tsx, Work.tsx, app/work/[slug]/page.tsx) — de oude
// placeholder-CaseStudy-vorm en lib/data/cases.ts zijn verwijderd in
// Phase 2 van de content-vulronde.
// ---------------------------------------------------------------------
export type CaseMedium = "film" | "web" | "product" | "research";
export type CaseTier = "lead" | "supporting";
export type CaseStatus = "complete" | "draft";

export interface CaseCredit {
  name: string;
  role: string;
}

export interface CaseGalleryImage {
  src: string;
  /** Real, specific alt text — what the image actually shows, not a
   *  generic "<title> still". */
  alt: string;
  /** The image's own width/height, written in from the file itself by
   *  scripts/set-gallery-ratios.mjs. The box is shaped to the picture
   *  rather than the picture cropped to the box, which is what was
   *  cutting the tops off screenshots and the sides off the recipes. */
  ratio?: number;
  /** How much of the gallery row this takes, which is what gives a case
   *  its rhythm instead of every image landing at one size: "full" runs
   *  to the viewport edges, "wide" fills the measure, "half" pairs up,
   *  "third" runs three across. Defaults to "half". */
  span?: "full" | "wide" | "half" | "third";
  /** object-position, for frames whose subject isn't centred. */
  position?: string;
}

export interface CaseBody {
  context: string;
  approach: string;
  outcome: string;
}

export interface Case {
  title: string;
  slug: string;
  year: number | "TODO";
  medium: CaseMedium;
  role: string[];
  solo: boolean;
  client: string | null;
  tools: string[];
  /** One sentence, max 160 chars. */
  summary: string;
  /** Overrides `summary` for the <meta name="description"> tag only —
   *  e.g. when the on-page summary reads well but lands under the
   *  ~140-char floor a search-result snippet wants. Falls back to
   *  `summary` when omitted. */
  metaDescription?: string;
  /** Path under /public/video/, or null if no video source exists yet. */
  video: string | null;
  /** Path under /public/, a real frame/hero image, or a TODO note. */
  poster: string;
  /** object-position for the poster, for frames whose subject isn't
   *  centred and would be cropped away by the default. Omit unless the
   *  picture actually needs it — one blanket rule for every cover is
   *  what loses compositions. */
  posterPosition?: string;
  gallery: CaseGalleryImage[];
  liveUrl: string | null;
  credits: CaseCredit[];
  tier: CaseTier;
  status: CaseStatus;
  body: CaseBody;
}

// ---------------------------------------------------------------------
// Umber Studies — the 24 fictional brands in /studies. These are not
// client cases and must never be presented as such: every one carries
// StudiesSection.studyLabel and studyNote on the page. The model is
// generated into lib/data/studies.ts by scripts/build-studies.mjs, which
// is also what writes the width/height off the actual files.
// ---------------------------------------------------------------------

export interface StudyImage {
  id: string;
  src: string;
  width: number;
  height: number;
  /** What the frame shows. Null for a hero that has no caption of its own. */
  caption: string | null;
}

export interface StudyClip extends StudyImage {
  /** A still pulled from one second in, so the clip can sit at its real
   *  size and show its own frame before any video bytes are fetched. */
  poster: string;
}

export interface StudyBrand {
  positioning: string;
  tone: string[];
  visualLanguage: string;
  /** Five hex values, shown as the study's swatch row. */
  palette: string[];
}

/** Three studies carry an interaction that is the point of the study
 *  rather than decoration: an empty room against a staged one, one
 *  kitchen in three finishes, one garden across four seasons. Each one
 *  refers to images by their id in the same study's gallery. */
export type StudySpecial =
  | { type: "beforeAfter"; label: string; pairs: { room: string; before: string; after: string }[] }
  | { type: "styleSwitch"; options: { label: string; images: string[] }[] }
  // reelSequence is optional: Tuinwerk's four transitions are now joined
  // into the one looping hero video, so there is no row of clips left to
  // render under the picker.
  | { type: "seasons"; options: { label: string; image: string }[]; reelSequence?: string[] };

export interface Study {
  slug: string;
  order: number;
  name: string;
  sector: string;
  subsector: string;
  featured: boolean;
  oneLiner: string;
  brief: string;
  brand: StudyBrand;
  approach: string;
  deliverables: string[];
  hero: StudyImage;
  heroVideo: StudyClip | null;
  gallery: StudyImage[];
  videos: StudyClip[];
  special: StudySpecial | null;
}

export interface StudiesSection {
  title: string;
  homeHeading: string;
  intro: string;
  /** The label every study carries, so a visitor is never left guessing
   *  whether these were paid jobs. */
  studyLabel: string;
  studyNote: string;
  role: string;
  tools: string;
  year: number;
  cta: { heading: string; body: string; button: string; href: string };
  sectors: string[];
}
