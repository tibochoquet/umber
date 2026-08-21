import Reveal from "../motion/Reveal";
import CaseCard from "../ui/CaseCard";
import { cases } from "../../lib/data/cases";

// Typografische index i.p.v. een grid van (lege) beeldvlakken: het eerste
// case krijgt visuele nadruk (groter, met scroll-reveal) om de asymmetrische,
// editorial hiërarchie van de rest van de site te behouden; de rest volgt
// als een rustige, doorlopende lijst. Zodra een case een echte afbeelding
// heeft (caseStudy.afbeelding), toont CaseCard die automatisch.
export default function Work() {
  return (
    <section id="work" className="border-b border-border px-6 py-section sm:px-8 lg:pr-12 lg:pl-20">
      <p className="pb-12 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase lg:pb-20">
        Work — een selectie, nog in opbouw
      </p>

      <div>
        {cases.map((caseStudy, i) =>
          i === 0 ? (
            <Reveal key={caseStudy.slug}>
              <CaseCard caseStudy={caseStudy} index={i} titleClassName="text-4xl sm:text-5xl" />
            </Reveal>
          ) : (
            <CaseCard key={caseStudy.slug} caseStudy={caseStudy} index={i} />
          )
        )}
      </div>
    </section>
  );
}
