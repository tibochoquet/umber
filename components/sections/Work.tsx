import CaseCard from "../ui/CaseCard";
import CaseCarousel from "../ui/CaseCarousel";
import { getLeadCases, getSupportingCases } from "../../lib/data/case-studies";

// Lead ("main") cases run as an auto-advancing, draggable carousel —
// CaseCarousel.tsx. Supporting cases follow in a 12-col grid with varied
// scale instead of identical tiles, so the grid reads as curated rather
// than templated. Spans sum to 12 per row; the last card's col-start-3 +
// col-span-8 centers it with two empty columns on each side, a
// deliberate closing beat rather than a leftover last item.
//
// Hand-tuned to the current count of published supporting cases (3, after
// CTRL.RUE and music-video-chihiro were set back to draft) — revisit if
// that count changes again; the layout[i] ?? fallback below keeps a 4th+
// card from breaking, just not curated.
const layout: { size: "large" | "medium"; span: string }[] = [
  { size: "large", span: "lg:col-span-7" },
  { size: "medium", span: "lg:col-span-5" },
  { size: "large", span: "lg:col-span-8 lg:col-start-3" },
];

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
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 border-t border-border pt-16 sm:grid-cols-2 lg:grid-cols-12 lg:pt-20">
          {supportingCases.map((caseStudy, i) => {
            const { size, span } = layout[i] ?? { size: "medium" as const, span: "lg:col-span-6" };
            return (
              <div key={caseStudy.slug} className={span}>
                <CaseCard caseStudy={caseStudy} index={leadCases.length + i} size={size} />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
