import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "../../lib/types";

interface Props {
  caseStudy: CaseStudy;
  index: number;
  titleClassName?: string;
}

// Typografische index-regel i.p.v. een leeg beeldvlak: categorie-label,
// optioneel een echte afbeelding (alleen als caseStudy.afbeelding gezet
// is), titel, korte omschrijving en een dunne scheidingslijn erboven.
// Fictieve voorbeeldcases (isPlaceholder: true) krijgen een zichtbare
// "Voorbeeld"-badge zodat ze nooit voor echt werk kunnen doorgaan.
export default function CaseCard({ caseStudy, index, titleClassName = "text-2xl sm:text-3xl" }: Props) {
  const nummer = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/work/${caseStudy.slug}`}
      className="group block border-t border-border py-8 first:border-t-0 first:pt-0 lg:py-10"
    >
      <div className="flex items-start gap-4 sm:gap-6">
        <span aria-hidden="true" className="pt-1 font-mono text-xs text-ink-faint">
          {nummer}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-[0.15em] text-accent-strong uppercase">
              {caseStudy.type === "content" ? "AI-productcontent" : "Website"}
            </span>
            {caseStudy.isPlaceholder && (
              <span className="rounded-full border border-border-strong px-2 py-0.5 font-mono text-[10px] tracking-[0.15em] text-ink-faint uppercase">
                Voorbeeld
              </span>
            )}
          </div>

          {caseStudy.afbeelding && (
            <div className="relative mt-5 aspect-[16/9] overflow-hidden">
              <Image src={caseStudy.afbeelding} alt={caseStudy.titel} fill className="object-cover" />
            </div>
          )}

          <h3
            className={`mt-3 text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:text-accent-strong group-hover:decoration-accent-strong ${titleClassName}`}
          >
            {caseStudy.titel}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {caseStudy.omschrijving}
          </p>
        </div>
      </div>
    </Link>
  );
}
