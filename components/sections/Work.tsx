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
    <section id="work" className="px-6 py-section sm:px-8 lg:pr-12 lg:pl-20">
      <p className="pb-12 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase lg:pb-20">
        Selected work
      </p>

      <CaseCarousel cases={leadCases} />

      {supportingCases.length > 0 && (
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 border-t border-border pt-16 sm:grid-cols-2 lg:grid-cols-3 lg:pt-20">
          {supportingCases.map((caseStudy, i) => (
            <CaseCard key={caseStudy.slug} caseStudy={caseStudy} index={leadCases.length + i} />
          ))}
        </div>
      )}
    </section>
  );
}
