export type ServiceTier = "primary" | "secondary" | "onRequest";

export interface Service {
  tier: ServiceTier;
  titel: string;
  omschrijving: string;
}

export type CaseType = "content" | "site";

export interface CaseStudy {
  slug: string;
  titel: string;
  type: CaseType;
  omschrijving: string;
  rolResultaat: string;
  // true = fictieve voorbeeldcase (verzonnen klantnaam, nooit als echt werk
  // tonen — krijgt een zichtbare "VOORBEELD"-markering in de UI).
  // false = echt (lopend) werk, geen markering. Zie lib/data/cases.ts.
  isPlaceholder: boolean;
  // Optioneel: pad naar een echte afbeelding. Zolang dit ontbreekt, toont
  // de UI de case als typografische index-regel i.p.v. een leeg beeldvlak.
  afbeelding?: string;
  inhoud: string[];
}

// ---------------------------------------------------------------------
// Nieuw, echt case-model (content-vulronde, zie lib/data/case-studies/).
// Bewust een APARTE interface naast CaseStudy hierboven: dit vervangt
// nog niets in de live UI (CaseCard.tsx, Work.tsx, app/work/[slug]/page.tsx
// blijven op CaseStudy draaien). Wiring/verwijderen van de placeholders is
// Phase 2, niet dit bestand. Zie CONTENT-TODO.md.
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
