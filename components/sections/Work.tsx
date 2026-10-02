import CaseCard from "../ui/CaseCard";
import CaseCarousel from "../ui/CaseCarousel";
import { getLeadCases, getSupportingCases } from "../../lib/data/case-studies";

// Lead ("main") cases run as an auto-advancing, draggable carousel —
// CaseCarousel.tsx. Supporting cases follow in one plain row, equal size,
// side by side — the earlier varied-scale grid (large/medium/large-
// centered) read as an odd, unbalanced arrangement rather than curated.
export default function Work() {
  const leadCases = getLeadCases();
  const supportingCases = getSupportingCases();

  return (
    // Explicitly on the base ground, against the raised ground Studies
    // sits on directly above it. Both are grids of portrait cards, so
    // without the change of colour the two read as one long wall rather
    // than two separate bodies of work.
    <section id="work" className="bg-bg px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
      <h2 className="pb-12 text-h1 lg:pb-20">Selected work</h2>

      <CaseCarousel cases={leadCases} />

      {supportingCases.length > 0 && (
        // grid-cols-3 on the phone specifically: small tiles, side by
        // side, deliberately less prominent than Selected Work above —
        // sm:/lg: keep the original one-per-row-then-three-per-row sizing.
        <div className="mt-10 grid grid-cols-3 gap-x-3 gap-y-6 border-t border-border pt-10 sm:mt-16 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 sm:pt-16 lg:grid-cols-3 lg:pt-20">
          {supportingCases.map((caseStudy, i) => (
            <CaseCard key={caseStudy.slug} caseStudy={caseStudy} index={leadCases.length + i} />
          ))}
        </div>
      )}
    </section>
  );
}
