import type { ReactNode } from "react";
import Container from "./Container";
import Eyebrow from "./Eyebrow";

interface Props {
  title: string;
  /** The italic "this document is written in Dutch" line — worded
   *  slightly differently on each page ("This privacy statement..." vs
   *  "These terms..."), so passed through as-is rather than templated. */
  languageNote: string;
  /** Already-formatted, final text — "Laatst gewijzigd: ..." on privacy,
   *  "Versie 1.0, geldig vanaf ..." on voorwaarden. Passed through
   *  verbatim (not built from a single English template) since the two
   *  pages phrase this differently. */
  metaLine: string;
  /** ISO date, e.g. "2026-09-16" — machine-readable value for the <time>
   *  element wrapping metaLine; hardcoded per page, not derived from
   *  build time, so it doesn't drift on every deploy. */
  lastUpdated: string;
  children: ReactNode;
}

// Shared skeleton for /privacy and /voorwaarden — same header/footer as
// every other route (via app/layout.tsx), body copy capped at a readable
// measure rather than the full container width.
export default function LegalPage({ title, languageNote, metaLine, lastUpdated, children }: Props) {
  return (
    <Container className="max-w-3xl py-32">
      <Eyebrow>Legal</Eyebrow>
      {/* clamp(), not text-4xl sm:text-5xl (the fixed pair this replaced):
          "Privacyverklaring" is a single unbreakable Dutch compound word
          with no space to wrap on, and at a fixed text-4xl it overflows a
          320px viewport by ~11px. Same fluid-type approach Hero.tsx
          already uses for its own h1, just a smaller range. */}
      <h1 className="mt-6 text-[clamp(1.875rem,8vw,3rem)]">{title}</h1>
      <p className="mt-4 text-sm text-ink-faint italic">{languageNote}</p>
      <p className="mt-2 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">
        <time dateTime={lastUpdated}>{metaLine}</time>
      </p>
      <div className="mt-12 max-w-prose space-y-10 text-base leading-relaxed text-ink-muted">{children}</div>
    </Container>
  );
}
