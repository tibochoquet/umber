import Reveal from "../motion/Reveal";
import CaseCard from "../ui/CaseCard";
import { getLeadCases, getSupportingCases } from "../../lib/data/case-studies";

// Lead cases render first, full-width, each with its own scroll-reveal.
// Supporting cases follow in a grid (2-up from sm, 3-up from lg) instead of
// stacking one per row — keeps them visibly smaller/secondary while
// avoiding an extremely long, mostly-empty single-column scroll.
export default function Work() {
  const leadCases = getLeadCases();
  const supportingCases = getSupportingCases();

  return (
    <section id="work" className="border-b border-border px-6 py-section sm:px-8 lg:pr-12 lg:pl-20">
      <p className="pb-12 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase lg:pb-20">
        Work — a selection
      </p>

      <div>
        {leadCases.map((caseStudy, i) => (
          <Reveal key={caseStudy.slug}>
            <CaseCard caseStudy={caseStudy} index={i} />
          </Reveal>
        ))}
      </div>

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
