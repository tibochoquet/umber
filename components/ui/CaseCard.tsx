import Image from "next/image";
import Link from "next/link";
import type { Case, CaseMedium } from "../../lib/types";

interface Props {
  caseStudy: Case;
  index: number;
}

const mediumLabel: Record<CaseMedium, string> = {
  film: "Film",
  web: "Website",
  product: "Product",
  research: "Research",
};

function PlayBadge() {
  return (
    <span
      aria-hidden="true"
      className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-bg/85 backdrop-blur-sm"
    >
      <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" className="ml-0.5 text-ink">
        <path d="M6 4.5v15l13-7.5-13-7.5z" />
      </svg>
    </span>
  );
}

function MetaRow({ caseStudy }: { caseStudy: Case }) {
  // Team/school projects state the role plainly here — without it a
  // viewer has to click through to the case page to find out whether
  // Tibo directed it or, say, edited it.
  const showRole = !caseStudy.solo && caseStudy.role.length > 0;
  return (
    <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.15em] uppercase">
      <span className="text-ink-faint">{mediumLabel[caseStudy.medium]}</span>
      {caseStudy.year !== "TODO" && <span className="text-ink-faint">{caseStudy.year}</span>}
      {showRole && <span className="text-ink-faint">{caseStudy.role[0]}</span>}
    </div>
  );
}

// Lead cases render as a full-width index row (number beside big content) —
// meant to stand alone, one after another. Supporting cases render as
// self-contained grid cards (Work.tsx puts several per row): the number
// becomes a small badge on the image instead of eating a column of its
// own, so they hold up in a narrower grid cell.
export default function CaseCard({ caseStudy, index }: Props) {
  const number = String(index + 1).padStart(2, "0");

  if (caseStudy.tier === "lead") {
    return (
      <Link
        href={`/work/${caseStudy.slug}`}
        className="group block border-t border-border py-12 first:border-t-0 first:pt-0 lg:py-16"
      >
        <div className="flex items-start gap-4 sm:gap-6">
          <span aria-hidden="true" className="pt-1 font-mono text-xs text-ink-faint">
            {number}
          </span>

          <div className="min-w-0 flex-1">
            <MetaRow caseStudy={caseStudy} />

            <div className="relative mt-5 aspect-video overflow-hidden rounded-2xl bg-bg-raised">
              <Image
                src={caseStudy.poster}
                alt={caseStudy.title}
                fill
                className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 90vw"
              />
              {caseStudy.video && <PlayBadge />}
            </div>

            <h3 className="mt-4 text-3xl text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:text-accent-strong group-hover:decoration-accent-strong sm:text-4xl lg:text-5xl">
              {caseStudy.title}
            </h3>
            <p className="mt-2 max-w-xl text-base text-ink-muted sm:text-lg">{caseStudy.summary}</p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/work/${caseStudy.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-bg-raised">
        <Image
          src={caseStudy.poster}
          alt={caseStudy.title}
          fill
          className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 flex h-7 w-7 items-center justify-center rounded-full bg-bg/85 font-mono text-[10px] text-ink backdrop-blur-sm"
        >
          {number}
        </span>
        {caseStudy.video && <PlayBadge />}
      </div>

      <div className="mt-4">
        <MetaRow caseStudy={caseStudy} />
        <h3 className="mt-2 text-xl text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:text-accent-strong group-hover:decoration-accent-strong sm:text-2xl">
          {caseStudy.title}
        </h3>
        <p className="mt-2 text-sm text-ink-muted">{caseStudy.summary}</p>
      </div>
    </Link>
  );
}
