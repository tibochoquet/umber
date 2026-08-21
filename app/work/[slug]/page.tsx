import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Container from "../../../components/ui/Container";
import Eyebrow from "../../../components/ui/Eyebrow";
import { cases } from "../../../lib/data/cases";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCase(slug);
  return { title: caseStudy ? `${caseStudy.titel} — Umber` : "Umber" };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = getCase(slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <Container className="max-w-3xl py-24">
      <Link href="/#work" className="font-mono text-xs tracking-[0.1em] text-ink-muted uppercase hover:text-accent-strong">
        ← Alle work
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Eyebrow>{caseStudy.type === "content" ? "AI-productcontent" : "Website"}</Eyebrow>
        {caseStudy.isPlaceholder && (
          <span className="rounded-full border border-border-strong px-2 py-0.5 font-mono text-[10px] tracking-[0.15em] text-ink-faint uppercase">
            Voorbeeld
          </span>
        )}
      </div>

      <h1 className="mt-6 text-4xl sm:text-5xl">{caseStudy.titel}</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{caseStudy.omschrijving}</p>

      {/* Alleen tonen zodra er een echte afbeelding is — geen leeg
          beeldvlak meer als er niets is om te tonen. */}
      {caseStudy.afbeelding && (
        <div className="relative mt-12 aspect-[16/9] overflow-hidden">
          <Image src={caseStudy.afbeelding} alt={caseStudy.titel} fill className="object-cover" />
        </div>
      )}

      <div className="mt-12 space-y-4 text-base leading-relaxed text-ink-muted">
        {caseStudy.inhoud.map((paragraaf) => (
          <p key={paragraaf}>{paragraaf}</p>
        ))}
      </div>

      <p className="mt-10 border-t border-border pt-6 font-mono text-xs tracking-[0.1em] text-ink-faint uppercase">
        {caseStudy.rolResultaat}
      </p>
    </Container>
  );
}
