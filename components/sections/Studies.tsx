import Link from "next/link";
import StudyCard from "../ui/StudyCard";
import { getFeaturedStudies, getStudies, getStudiesSection } from "../../lib/data/studies-i18n";
import { ui } from "../../lib/data/ui";
import { localeHref, type Locale } from "../../lib/i18n";

// The home page shows the four deep studies and says how many there are;
// the full set lives at /studies. Putting all 24 here would bury Selected
// Work above it, and these are self-initiated pieces: they support the
// client work, they don't replace it.
export default function Studies({ lang }: { lang: Locale }) {
  const studiesSection = getStudiesSection(lang);
  const featuredStudies = getFeaturedStudies(lang);
  const total = getStudies(lang).length;
  return (
    // bg-raised against Selected Work's base ground directly below it:
    // the two are both grids of portrait cards, so without a change of
    // colour they read as one long wall rather than two bodies of work,
    // one for clients and one not.
    <section id="studies" className="bg-bg-raised px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
      <h2 className="text-h1">{studiesSection.title}</h2>

      <div className="mt-8 grid gap-x-12 gap-y-6 lg:mt-12 lg:grid-cols-2">
        <p className="font-display text-h2 text-ink">{studiesSection.homeHeading}</p>
        <p className="max-w-xl text-lead text-ink-muted lg:pt-2">{studiesSection.intro}</p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-20 lg:grid-cols-4 lg:gap-x-6">
        {featuredStudies.map((study) => (
          <StudyCard
            key={study.slug}
            study={study}
            lang={lang}
            sizes="(min-width: 1024px) 23vw, 46vw"
          />
        ))}
      </div>

      {/* A full-width rule with the heading set at section scale, not a
          small underlined line of text at the bottom of the grid. Four
          cards are a sample; this has to read as the way through to the
          other twenty. */}
      <Link
        href={localeHref(lang, "/studies")}
        className="group mt-14 flex items-center justify-between gap-6 border-t border-border-strong pt-8 transition-colors hover:border-accent-strong lg:mt-20"
      >
        <span className="font-display text-h2 text-ink transition-colors group-hover:text-accent-strong">
          {ui[lang].studies.seeAll.replace("{count}", String(total))}
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 font-display text-h2 text-ink-faint transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent-strong"
        >
          →
        </span>
      </Link>
    </section>
  );
}
