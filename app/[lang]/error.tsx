"use client";

import Container from "../../components/ui/Container";
import Eyebrow from "../../components/ui/Eyebrow";
import { usePathname } from "next/navigation";
import { site } from "../../lib/data/site";
import { splitLocale, type Locale } from "../../lib/i18n";

// Een foutpagina krijgt geen route-parameters mee, maar dit is een
// client-component, dus de taal komt gewoon uit de URL in de balk.
const copy: Record<Locale, { eyebrow: string; heading: string; body: string; retry: string }> = {
  nl: {
    eyebrow: "Fout",
    heading: "Er ging iets mis.",
    body: "Dat ligt aan deze kant, niet aan die van jou. Probeer het nog eens, of mail me als het blijft gebeuren.",
    retry: "Probeer opnieuw",
  },
  en: {
    eyebrow: "Error",
    heading: "Something went wrong.",
    body: "That's on this end, not yours. Try again, or reach out directly if it keeps happening.",
    retry: "Try again",
  },
};

// Client Component (required for error boundaries) — no metadata export
// possible here, but that's moot: an error state is never something to
// index. Header/Footer still render since this only replaces app/page's
// content, not the root layout around it.
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [lang] = splitLocale(usePathname() ?? "/");
  const text = copy[lang];

  return (
    <Container className="max-w-3xl py-32">
      <Eyebrow>{text.eyebrow}</Eyebrow>
      <h1 className="mt-6 text-4xl sm:text-5xl">{text.heading}</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
        {text.body}
      </p>
      <div className="mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-4">
        <button
          type="button"
          onClick={() => reset()}
          className="group inline-flex items-center gap-2 text-xs tracking-[0.15em] text-ink uppercase underline-offset-4 decoration-accent-strong transition-colors duration-200 hover:text-accent-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {text.retry}
          <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </button>
        <a
          href={`mailto:${site.email}`}
          className="text-xs tracking-[0.15em] text-ink-muted uppercase underline-offset-4 hover:text-ink hover:underline"
        >
          {site.email}
        </a>
      </div>
    </Container>
  );
}
