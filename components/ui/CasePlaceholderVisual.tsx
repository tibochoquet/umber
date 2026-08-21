// Puur decoratief accentvlak (zie Diensten.tsx: het vierkantje naast de
// hoofddienst) — geen case-gerelateerd component meer sinds de echte
// case-content live staat (zie lib/data/case-studies/). Groot ghost-cijfer
// + vlak paneel, geen gradient-kaart.
//
// De bovenrand gebruikt altijd de accent-token (border-accent), nooit een
// losse hardcoded kleur, zie app/globals.css.
interface Props {
  titel: string;
  index: number;
  className?: string;
}

export default function CasePlaceholderVisual({ titel, index, className = "" }: Props) {
  return (
    <div
      role="img"
      aria-label={`Decoratief accentvlak — ${titel}`}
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
