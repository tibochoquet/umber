import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Container from "../../../../components/ui/Container";
import StudyCta from "../../../../components/studies/StudyCta";
import StudyHero from "../../../../components/studies/StudyHero";
import StudyClipPlayer from "../../../../components/studies/StudyClipPlayer";
import StudySpecial from "../../../../components/studies/StudySpecial";
import { getStudies, getStudyBySlug, getStudiesSection } from "../../../../lib/data/studies-i18n";
import { ui } from "../../../../lib/data/ui";
import { isLocale, localeHref, locales } from "../../../../lib/i18n";
import { localeAlternates } from "../../../../lib/metadata";
import type { Study, StudyClip, StudyImage } from "../../../../lib/types";

export function generateStaticParams() {
  return locales.flatMap((lang) => getStudies(lang).map((study) => ({ lang, slug: study.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const study = getStudyBySlug(lang, slug);
  if (!study) {
    return { title: "Not found — Umber", robots: { index: false, follow: true } };
  }
  const studiesSection = getStudiesSection(lang);
  return {
    title: `${study.name}: ${study.subsector} — Umber Study`,
    description: study.oneLiner,
    alternates: localeAlternates(lang, `/studies/${slug}`),
    openGraph: {
      title: `${study.name} — ${studiesSection.studyLabel}`,
      description: study.oneLiner,
      images: [{ url: study.hero.src }],
    },
  };
}

/** Which gallery frames and clips the study's own interaction already
 *  shows, so they aren't also repeated in the plain grid underneath it. */
function claimedByInteraction(study: Study): { images: Set<string>; clips: Set<string> } {
  const images = new Set<string>([study.hero.id]);
  const clips = new Set<string>();
  const special = study.special;

  if (special?.type === "beforeAfter") {
    special.pairs.forEach((pair) => {
      images.add(pair.before);
      images.add(pair.after);
    });
  } else if (special?.type === "styleSwitch") {
    special.options.forEach((option) => option.images.forEach((id) => images.add(id)));
  } else if (special?.type === "seasons") {
    special.options.forEach((option) => images.add(option.image));
    special.reelSequence?.forEach((id) => clips.add(id));
  }

  return { images, clips };
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-micro tracking-[0.15em] text-ink-faint uppercase">{label}</dt>
      <dd className="mt-2 text-small text-ink">{children}</dd>
    </div>
  );
}

export default async function StudyPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const study = getStudyBySlug(lang, slug);

  if (!study) {
    notFound();
  }

  const claimed = claimedByInteraction(study);
  const gallery = study.gallery.filter((image) => !claimed.images.has(image.id));
  const clips = study.videos.filter((clip) => !claimed.clips.has(clip.id));

  const imageById: Record<string, StudyImage> = Object.fromEntries(
    study.gallery.map((image) => [image.id, image]),
  );
  const clipById: Record<string, StudyClip> = Object.fromEntries(
    study.videos.map((clip) => [clip.id, clip]),
  );

  // A hero that moves is captioned by what the film shows, not by the
  // still standing in for it: Tuinwerk's hero still is "Summer" while the
  // loop it carries runs through the whole year.
  const heroCaption = study.heroVideo?.caption ?? study.hero.caption;

  const studies = getStudies(lang);
  const studiesSection = getStudiesSection(lang);
  const labels = ui[lang].studies;

  const position = studies.findIndex((s) => s.slug === study.slug);
  const previous = studies[position - 1] ?? null;
  const next = studies[position + 1] ?? null;

  return (
    <Container wide className="pt-24 pb-24">
      <Link
        href={localeHref(lang, "/studies")}
        className="text-micro tracking-[0.1em] text-ink-muted uppercase transition-colors hover:text-accent-strong"
      >
        ← {labels.allStudies}
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-micro tracking-[0.15em] text-ink-faint uppercase">
        <span className="text-accent">{studiesSection.studyLabel}</span>
        <span>{study.sector}</span>
        <span>{studiesSection.year}</span>
      </div>

      <h1 className="mt-6 text-h1">{study.name}</h1>
      <p className="mt-5 max-w-2xl font-display text-h3 text-ink">{study.oneLiner}</p>

      {/* Portrait hero beside the brief: every frame in the bank is 9:16,
          and a tall picture given the full width would push the whole
          case below the fold for no gain. */}
      <div className="mt-14 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <figure>
          <StudyHero still={study.hero} clip={study.heroVideo} alt={heroCaption ?? study.oneLiner} />
          {heroCaption && <figcaption className="mt-3 text-small text-ink-faint">{heroCaption}</figcaption>}
        </figure>

        <div className="lg:pt-2">
          <h2 className="text-micro tracking-[0.15em] text-accent uppercase">{labels.brief}</h2>
          <p className="mt-3 text-lead text-ink-muted">{study.brief}</p>

          <h2 className="mt-10 text-micro tracking-[0.15em] text-accent uppercase">{labels.approach}</h2>
          <p className="mt-3 text-body text-ink-muted">{study.approach}</p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-8">
            <Meta label={labels.sector}>{study.subsector}</Meta>
            <Meta label={labels.delivered}>{study.deliverables.join(", ")}</Meta>
            <Meta label={labels.role}>{studiesSection.role}</Meta>
            <Meta label={labels.tools}>{studiesSection.tools}</Meta>
          </dl>

          <div className="mt-10 border-t border-border pt-8">
            <h2 className="text-micro tracking-[0.15em] text-accent uppercase">{labels.brand}</h2>
            <p className="mt-3 font-display text-h3 text-ink">{study.brand.positioning}</p>
            <p className="mt-4 text-body text-ink-muted">{study.brand.visualLanguage}</p>

            <p className="mt-6 text-small text-ink-faint">{study.brand.tone.join(" / ")}</p>

            {/* Five columns rather than a wrapping row: every palette is
                exactly five values, and wrapping left a single orphan
                swatch on a second line at phone width. */}
            <ul className="mt-5 grid grid-cols-5 gap-2">
              {study.brand.palette.map((hex) => (
                <li key={hex} className="text-micro text-ink-faint">
                  <span
                    aria-hidden="true"
                    className="block h-10 w-full border border-border"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="mt-1 block">{hex}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {study.special && <StudySpecial study={study} images={imageById} clips={clipById} lang={lang} />}

      {gallery.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-h2 text-ink">{labels.theSet}</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:gap-x-6">
            {gallery.map((image) => (
              <figure key={image.id}>
                <div className="relative aspect-[9/16] overflow-hidden bg-bg-raised">
                  <Image
                    src={image.src}
                    alt={image.caption ?? `${study.name}, ${study.subsector}`}
                    fill
                    sizes="(min-width: 640px) 31vw, 46vw"
                    quality={85}
                    className="object-cover"
                  />
                </div>
                {image.caption && (
                  <figcaption className="mt-3 text-small text-ink-faint">{image.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {clips.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-h2 text-ink">{labels.film}</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:gap-x-6">
            {clips.map((clip) => (
              <StudyClipPlayer key={clip.id} clip={clip} sizes="(min-width: 640px) 31vw, 46vw" />
            ))}
          </div>
        </section>
      )}

      <p className="mt-20 border-l border-border-strong pl-4 text-small text-ink-faint">
        {studiesSection.studyNote}
      </p>

      <nav className="mt-16 flex items-start justify-between gap-6 border-t border-border pt-8">
        {previous ? (
          <Link href={localeHref(lang, `/studies/${previous.slug}`)} className="group max-w-[45%]">
            <span className="text-micro tracking-[0.15em] text-ink-faint uppercase">{labels.previous}</span>
            <span className="mt-2 block font-display text-h3 text-ink transition-colors group-hover:text-accent-strong">
              {previous.name}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {next && (
          <Link href={localeHref(lang, `/studies/${next.slug}`)} className="group max-w-[45%] text-right">
            <span className="text-micro tracking-[0.15em] text-ink-faint uppercase">{labels.next}</span>
            <span className="mt-2 block font-display text-h3 text-ink transition-colors group-hover:text-accent-strong">
              {next.name}
            </span>
          </Link>
        )}
      </nav>

      <StudyCta lang={lang} />
    </Container>
  );
}
