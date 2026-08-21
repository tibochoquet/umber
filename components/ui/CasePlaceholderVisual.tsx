// Purely decorative accent panel (see Diensten.tsx: the square next to the
// primary service) — no longer case-related since real case content went
// live (see lib/data/case-studies/). Warm accent-tinted gradient + a large
// ghost number, rounded to match the rest of the site's image treatment.
//
// Always pulls from the accent tokens, never a standalone hardcoded
// colour — see app/globals.css.
interface Props {
  titel: string;
  index: number;
  className?: string;
}

export default function CasePlaceholderVisual({ titel, index, className = "" }: Props) {
  return (
    <div
      role="img"
      aria-label={`Decorative accent panel — ${titel}`}
      className={`relative overflow-hidden rounded-2xl border-t-2 border-accent bg-gradient-to-br from-accent-soft/35 via-bg-raised to-bg-raised ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -bottom-[0.15em] -left-[0.05em] font-mono text-[7em] leading-none text-ink/[0.1] select-none"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
