export type ServiceTier = "primary" | "secondary" | "onRequest";

export interface Service {
  tier: ServiceTier;
  titel: string;
  omschrijving: string;
  /** Per-deliverable, e.g. "From €X per product set". Real value TODO
   *  for primary/secondary, see CONTENT-TODO.md. "By arrangement" for
   *  onRequest is already final, not a placeholder. */
  priceLabel: string;
  /** What that price actually includes, e.g. "10 images + 1 short video".
   *  Real value TODO for primary/secondary, see CONTENT-TODO.md. */
  priceNote: string;
}

/** A step in the "How it works" sequence on the Services page. */
export interface ProcessStep {
  stap: string;
  titel: string;
  omschrijving: string;
  tijdlijn: string;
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
  /** Path under /public/video/, or null if no video source exists yet. */
  video: string | null;
  /** Path under /public/, a real frame/hero image, or a TODO note. */
  poster: string;
  gallery: string[];
  liveUrl: string | null;
  credits: CaseCredit[];
  tier: CaseTier;
  status: CaseStatus;
  body: CaseBody;
}
