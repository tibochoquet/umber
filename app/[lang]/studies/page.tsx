import type { Metadata } from "next";
import Container from "../../../components/ui/Container";
import StudyCard from "../../../components/ui/StudyCard";
import StudyCta from "../../../components/studies/StudyCta";
import { getStudies, getStudiesBySector, getStudiesSection } from "../../../lib/data/studies-i18n";
import { ui } from "../../../lib/data/ui";
import { isLocale } from "../../../lib/i18n";
import { localeAlternates } from "../../../lib/metadata";
import { notFound } from "next/navigation";

const titleFor = {
  nl: (count: number) => `Studies: ${count} merken die het werk laten zien — Umber`,
  en: (count: number) => `Studies: ${count} brands made to show the work — Umber`,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const section = getStudiesSection(lang);
  return {
    title: titleFor[lang](getStudies(lang).length),
    description: section.intro,
    alternates: localeAlternates(lang, "/studies"),
  };
}

// Grouped by sector rather than run as one flat wall of 24. The sectors
// are the argument the page is making: this way of working holds for a
// wine bar, a skincare line and an estate agent alike.
export default async function StudiesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const studies = getStudies(lang);
  const studiesSection = getStudiesSection(lang);
  const labels = ui[lang].studies;
  const groups = getStudiesBySector(lang);

  return (
    <Container wide className="pt-24 pb-24">
      <h1 className="text-h1">{studiesSection.title}</h1>

      {/* Two columns from lg: the argument on the left, the facts of the
          job on the right. One left-aligned stack left the whole right
          half of a 1440 screen empty above the first sector. */}
      <div className="mt-10 grid gap-x-16 gap-y-10 lg:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          <p className="font-display text-h2 text-ink">{studiesSection.homeHeading}</p>
          <p className="mt-6 text-lead text-ink-muted">{studiesSection.intro}</p>
        </div>

        <div className="lg:pt-2">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
            <div>
              <dt className="text-micro tracking-[0.15em] text-ink-faint uppercase">{labels.role}</dt>
              <dd className="mt-2 text-small text-ink">{studiesSection.role}</dd>
            </div>
            <div>
              <dt className="text-micro tracking-[0.15em] text-ink-faint uppercase">{labels.tools}</dt>
              <dd className="mt-2 text-small text-ink">{studiesSection.tools}</dd>
            </div>
            <div>
              <dt className="text-micro tracking-[0.15em] text-ink-faint uppercase">{labels.year}</dt>
              <dd className="mt-2 text-small text-ink">{studiesSection.year}</dd>
            </div>
            <div>
              <dt className="text-micro tracking-[0.15em] text-ink-faint uppercase">{labels.count}</dt>
              <dd className="mt-2 text-small text-ink">{studies.length}</dd>
            </div>
          </dl>

          <p className="mt-8 border-l border-border-strong pl-4 text-small text-ink-faint">
            {studiesSection.studyNote}
          </p>
        </div>
      </div>

      {groups.map((group, groupIndex) => (
        <section key={group.sector} className="mt-20 border-t border-border pt-10 lg:mt-28">
          <div className="flex items-baseline justify-between gap-6">
            <h2 className="font-display text-h3 text-ink">{group.sector}</h2>
            <span className="text-small text-ink-faint">{group.studies.length}</span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {group.studies.map((study, i) => (
              <StudyCard
                key={study.slug}
                study={study}
                lang={lang}
                priority={groupIndex === 0 && i < 4}
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw"
              />
            ))}
          </div>
        </section>
      ))}

      <StudyCta lang={lang} />
    </Container>
  );
}
