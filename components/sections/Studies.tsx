import Link from "next/link";
import StudyCard from "../ui/StudyCard";
import { featuredStudies, studies, studiesSection } from "../../lib/data/studies";

// The home page shows the four deep studies and says how many there are;
// the full set lives at /studies. Putting all 24 here would bury Selected
// Work above it, and these are self-initiated pieces: they support the
// client work, they don't replace it.
export default function Studies() {
  return (
    <section id="studies" className="px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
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
            sizes="(min-width: 1024px) 23vw, 46vw"
          />
        ))}
      </div>

      <Link
        href="/studies"
        className="mt-12 inline-block border-b border-border-strong pb-1 text-small text-ink transition-colors hover:border-accent-strong hover:text-accent-strong lg:mt-16"
      >
        All {studies.length} studies
      </Link>
    </section>
  );
}
