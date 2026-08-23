import CaseCard from "../ui/CaseCard";
import CaseCarousel from "../ui/CaseCarousel";
import { getLeadCases, getSupportingCases } from "../../lib/data/case-studies";

// Lead ("main") cases run as an auto-advancing, draggable carousel —
// CaseCarousel.tsx. Supporting cases follow smaller and centered — flex-wrap
// with a fixed card width instead of a grid, so an incomplete last row
// centers itself too rather than trailing off to one side.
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
        <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-14 border-t border-border pt-16 lg:pt-20">
          {supportingCases.map((caseStudy, i) => (
            <div key={caseStudy.slug} className="w-full sm:w-72 lg:w-96">
              <CaseCard caseStudy={caseStudy} index={leadCases.length + i} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
