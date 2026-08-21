import type { CaseStudy } from "../../lib/types";

// Abstracte, typografische placeholder i.p.v. nep-fotografie — een
// AI-portfolio dat doet alsof AI-beelden echte klantfoto's zijn, ondermijnt
// het eigen verhaal. Vlak paneel + een groot ghost-cijfer lost de lege
// ruimte typografisch op, geen gradient-kaart. Duidelijk gemarkeerd als
// placeholder; vervang door echt werk via cases.ts.
//
// De bovenrand gebruikt altijd de accent-token (border-accent), nooit een
// losse hardcoded kleur — dit is de enige plek waar dat vandaan mag komen,
// zie app/globals.css.
interface Props {
  caseStudy: Pick<CaseStudy, "titel">;
  index: number;
  className?: string;
}

export default function CasePlaceholderVisual({ caseStudy, index, className = "" }: Props) {
  return (
    <div
      role="img"
      aria-label={`Placeholder-beeld voor case: ${caseStudy.titel} — nog te vervangen door echt werk`}
      className={`relative overflow-hidden border-t-2 border-accent bg-bg-raised ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -bottom-[0.15em] -left-[0.05em] font-mono text-[7em] leading-none text-ink/[0.06] select-none"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
