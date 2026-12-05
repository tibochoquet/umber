import Image from "next/image";
import Link from "next/link";
import type { Case, CaseMedium } from "../../lib/types";
import { localeHref, type Locale } from "../../lib/i18n";

interface Props {
  lang: Locale;
  caseStudy: Case;
  index: number;
  /** Supporting tier only — Work.tsx assigns this per card so the grid
   *  reads as varied editorial rhythm instead of identical tiles. */
  size?: "large" | "medium";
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
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-ink-faint">
      <span>{mediumLabel[caseStudy.medium]}</span>
      {caseStudy.year !== "TODO" && <span>{caseStudy.year}</span>}
      {showRole && <span>{caseStudy.role[0]}</span>}
    </div>
  );
}

// Lead cases render as a full-width index row (number beside big content) —
// meant to stand alone, one after another. Supporting cases render as
// self-contained grid cards (Work.tsx puts several per row): the number
// becomes a small badge on the image instead of eating a column of its
// own, so they hold up in a narrower grid cell.
export default function CaseCard({ caseStudy, lang, index, size = "medium" }: Props) {
  const number = String(index + 1).padStart(2, "0");

  if (caseStudy.tier === "lead") {
    return (
      <Link
        href={localeHref(lang, `/work/${caseStudy.slug}`)}
        className="group block border-t border-border py-12 first:border-t-0 first:pt-0 lg:py-16"
      >
        <div className="flex items-start gap-4 sm:gap-6">
          <span aria-hidden="true" className="pt-1 text-xs text-ink-faint">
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
                quality={90}
                style={{ objectPosition: caseStudy.posterPosition }}
                sizes="(max-width: 1024px) 100vw, 90vw"
              />
              {caseStudy.video && <PlayBadge />}
            </div>

            <h3 className="mt-4 text-h2 text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:text-accent-strong group-hover:decoration-accent-strong sm:text-4xl lg:text-5xl">
              {caseStudy.title}
            </h3>
            <p className="mt-3 max-w-[58ch] text-body text-ink-muted">{caseStudy.summary}</p>
          </div>
        </div>
      </Link>
    );
  }

  const aspectClass = size === "large" ? "aspect-[16/10]" : "aspect-[4/3]";
  // Three steps, not two: tiny on the phone (these run small, side by
  // side there — less prominent than Selected Work above, which is the
  // point), the original size from sm: up.
  const titleClass =
    size === "large"
      ? "text-[13px] leading-snug sm:text-2xl sm:leading-normal lg:text-3xl"
      : "text-[11px] leading-snug sm:text-xl sm:leading-normal lg:text-2xl";

  return (
    <Link href={localeHref(lang, `/work/${caseStudy.slug}`)} className="group block">
      <div className={`relative ${aspectClass} overflow-hidden rounded-lg bg-bg-raised sm:rounded-2xl`}>
        <Image
          src={caseStudy.poster}
          alt={caseStudy.title}
          fill
          quality={90}
          style={{ objectPosition: caseStudy.posterPosition }}
          className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 33vw, 18rem"
        />
        {caseStudy.video && <PlayBadge />}
      </div>

      <div className="mt-2 sm:mt-4">
        {/* Meta row and summary are the first things to go at the small
            mobile size — the title alone plus the image carries enough
            to identify the piece. */}
        <div className="hidden sm:block">
          <MetaRow caseStudy={caseStudy} />
        </div>
        <h3
          className={`inline-flex items-baseline gap-2 ${titleClass} text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:text-accent-strong group-hover:decoration-accent-strong sm:mt-2`}
        >
          {caseStudy.title}
          <span
            aria-hidden="true"
            className="hidden -translate-x-1 text-base opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block"
          >
            →
          </span>
        </h3>
        <p className="mt-2 hidden text-sm text-ink-muted sm:block">{caseStudy.summary}</p>
      </div>
    </Link>
  );
}
