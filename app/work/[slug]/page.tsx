import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Container from "../../../components/ui/Container";
import Eyebrow from "../../../components/ui/Eyebrow";
import { caseStudies, getCaseBySlug } from "../../../lib/data/case-studies";
import type { CaseMedium } from "../../../lib/types";

const mediumLabel: Record<CaseMedium, string> = {
  film: "Film",
  web: "Website",
  product: "Product",
  research: "Research",
};

// Only published (non-draft) slugs get a static page — a draft case must
// never render, so it simply doesn't exist as a route.
export function generateStaticParams() {
  return caseStudies.filter((c) => c.status !== "draft").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseBySlug(slug);
  if (!caseStudy) {
    return { title: "Not found — Umber", robots: { index: false, follow: true } };
  }
  return {
    title: `${caseStudy.title} — Umber`,
    description: caseStudy.metaDescription ?? caseStudy.summary,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = getCaseBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  const hasTeam = !caseStudy.solo && caseStudy.credits.length > 0;

  return (
    <>
      <Container className="max-w-3xl pt-24">
        <Link href="/#work" className="font-mono text-xs tracking-[0.1em] text-ink-muted uppercase hover:text-accent-strong">
          ← All work
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Eyebrow>{mediumLabel[caseStudy.medium]}</Eyebrow>
          {caseStudy.year !== "TODO" && (
            <span className="font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">{caseStudy.year}</span>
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
            <dt className="font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">Role</dt>
            <dd className="mt-2 text-sm text-ink">{caseStudy.role.join(", ")}</dd>
          </div>
          {caseStudy.client && (
            <div>
              <dt className="font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">Client</dt>
              <dd className="mt-2 text-sm text-ink">{caseStudy.client}</dd>
            </div>
          )}
          {caseStudy.tools.length > 0 && (
            <div>
              <dt className="font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">Tools</dt>
              <dd className="mt-2 text-sm text-ink">{caseStudy.tools.join(", ")}</dd>
            </div>
          )}
          {caseStudy.liveUrl && (
            <div>
              <dt className="font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">Site</dt>
              <dd className="mt-2 text-sm">
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-strong underline decoration-transparent underline-offset-4 hover:decoration-accent-strong"
                >
                  Visit ↗
                </a>
              </dd>
            </div>
          )}
        </dl>

        {/* Credits — team projects only. Solo work states the role above and stops there. */}
        {hasTeam && (
          <div className="mt-16">
            <p className="font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">Credits</p>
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
            <p className="font-mono text-xs tracking-[0.15em] text-accent-strong uppercase">Context</p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{caseStudy.body.context}</p>
          </div>
          <div>
            <p className="font-mono text-xs tracking-[0.15em] text-accent-strong uppercase">Approach</p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{caseStudy.body.approach}</p>
          </div>
          <div>
            <p className="font-mono text-xs tracking-[0.15em] text-accent-strong uppercase">Outcome</p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{caseStudy.body.outcome}</p>
          </div>
        </div>

        {/* Gallery — only rendered when a case actually has extra images.
            Sharp corners: a site screenshot in a rounded card reads like a
            device-mockup cliché, and mixing sharp/rounded within the same
            grid (once a screenshot sits next to an existing rounded scene
            still) would look like an inconsistency rather than a choice. */}
        {caseStudy.gallery.length > 0 && (
          <div className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {caseStudy.gallery.map((img) => (
              <div
                key={img.src}
                className={`relative overflow-hidden bg-bg-raised ${img.aspect === "square" ? "aspect-square" : "aspect-video"}`}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
              </div>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
