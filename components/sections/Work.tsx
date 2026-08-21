import Reveal from "../motion/Reveal";
import CaseCard from "../ui/CaseCard";
import { getLeadCases, getSupportingCases } from "../../lib/data/case-studies";

// Lead cases render first, at full weight, each with its own scroll-reveal.
// Supporting cases follow further down, visibly smaller — tier drives the
// hierarchy, not array order (see CaseCard.tsx).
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
        {supportingCases.map((caseStudy, i) => (
          <CaseCard key={caseStudy.slug} caseStudy={caseStudy} index={leadCases.length + i} />
        ))}
      </div>
    </section>
  );
}
