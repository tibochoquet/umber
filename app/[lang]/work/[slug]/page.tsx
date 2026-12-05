import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Container from "../../../../components/ui/Container";
import Eyebrow from "../../../../components/ui/Eyebrow";
import Gallery from "../../../../components/ui/Gallery";
import { caseStudies } from "../../../../lib/data/case-studies";
import { getCase } from "../../../../lib/data/cases-i18n";
import { ui } from "../../../../lib/data/ui";
import { isLocale, locales } from "../../../../lib/i18n";
import { localeAlternates } from "../../../../lib/metadata";

// Only published (non-draft) slugs get a static page — a draft case must
// never render, so it simply doesn't exist as a route.
export function generateStaticParams() {
  const published = caseStudies.filter((c) => c.status !== "draft");
  return locales.flatMap((lang) => published.map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const caseStudy = getCase(lang, slug);
  if (!caseStudy) {
    return { title: "Not found — Umber", robots: { index: false, follow: true } };
  }
  return {
    title: `${caseStudy.title} — Umber`,
    description: caseStudy.metaDescription ?? caseStudy.summary,
    alternates: localeAlternates(lang, `/work/${slug}`),
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const labels = ui[lang].work;
  const caseStudy = getCase(lang, slug);

  if (!caseStudy) {
    notFound();
  }

  const hasTeam = !caseStudy.solo && caseStudy.credits.length > 0;

  return (
    <>
      <Container className="max-w-3xl pt-24">
        <Link href="/#work" className="text-xs tracking-[0.1em] text-ink-muted uppercase hover:text-accent-strong">
          ← All work
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Eyebrow>{labels.medium[caseStudy.medium]}</Eyebrow>
          {caseStudy.year !== "TODO" && (
            <span className="text-xs tracking-[0.15em] text-ink-faint uppercase">{caseStudy.year}</span>
          )}
        </div>

        <h1 className="mt-6 text-4xl sm:text-5xl">{caseStudy.title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{caseStudy.summary}</p>
      </Container>

      {/* Video-first: poster shown immediately (no layout shift), video
          bytes only load once the visitor presses play (preload="none"),
          native controls, never autoplays with sound. Falls back to a
          plain image for cases without a video source. Full-bleed, no
          rounded corners — a 1900px-wide video in a rounded box read as
          the most template-ish thing left on the site. */}
      <div className="relative mt-12 aspect-video w-full bg-bg-raised">
        {caseStudy.video ? (
          <video
            controls
            preload="none"
            poster={caseStudy.poster}
            className="h-full w-full object-cover"
            aria-label={`${caseStudy.title} video`}
          >
            <source src={caseStudy.video} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={caseStudy.poster}
            alt={caseStudy.title}
            fill
            quality={90}
            style={{ objectPosition: caseStudy.posterPosition }}
            className="object-cover"
            sizes="100vw"
            priority
          />
        )}
      </div>

      <Container className="max-w-3xl pb-24">
        {/* Meta */}
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
          <div>
            <dt className="text-xs tracking-[0.15em] text-ink-faint uppercase">{labels.role}</dt>
            <dd className="mt-2 text-sm text-ink">{caseStudy.role.join(", ")}</dd>
          </div>
          {caseStudy.client && (
            <div>
              <dt className="text-xs tracking-[0.15em] text-ink-faint uppercase">{labels.client}</dt>
              <dd className="mt-2 text-sm text-ink">{caseStudy.client}</dd>
            </div>
          )}
          {caseStudy.tools.length > 0 && (
            <div>
              <dt className="text-xs tracking-[0.15em] text-ink-faint uppercase">{labels.tools}</dt>
              <dd className="mt-2 text-sm text-ink">{caseStudy.tools.join(", ")}</dd>
            </div>
          )}
          {caseStudy.liveUrl && (
            <div>
              <dt className="text-xs tracking-[0.15em] text-ink-faint uppercase">{labels.site}</dt>
              <dd className="mt-2 text-sm">
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-strong underline decoration-transparent underline-offset-4 hover:decoration-accent-strong"
                >
                  {labels.visit}
                </a>
              </dd>
            </div>
          )}
        </dl>

        {/* Credits — team projects only. Solo work states the role above and stops there. */}
        {hasTeam && (
          <div className="mt-16">
            <p className="text-xs tracking-[0.15em] text-ink-faint uppercase">{labels.credits}</p>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {caseStudy.credits.map((credit) => (
                <li key={`${credit.name}-${credit.role}`} className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="text-ink">{credit.name}</span>
                  <span className="text-right text-ink-muted">{credit.role}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Body: Context, Approach, Outcome */}
        <div className="mt-20 space-y-10">
          <div>
            <p className="text-xs tracking-[0.15em] text-accent-strong uppercase">{labels.context}</p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{caseStudy.body.context}</p>
          </div>
          <div>
            <p className="text-xs tracking-[0.15em] text-accent-strong uppercase">{labels.approach}</p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{caseStudy.body.approach}</p>
          </div>
          <div>
            <p className="text-xs tracking-[0.15em] text-accent-strong uppercase">{labels.outcome}</p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{caseStudy.body.outcome}</p>
          </div>
        </div>

        {/* Gallery — only rendered when a case actually has extra images.
            Sharp corners: a site screenshot in a rounded card reads like a
            device-mockup cliché, and mixing sharp/rounded within the same
            grid (once a screenshot sits next to an existing rounded scene
            still) would look like an inconsistency rather than a choice. */}
        {caseStudy.gallery.length > 0 && <Gallery images={caseStudy.gallery} />}
      </Container>
    </>
  );
}
