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
