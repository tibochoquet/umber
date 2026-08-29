import type { ReactNode } from "react";
import Container from "./Container";
import Eyebrow from "./Eyebrow";

interface Props {
  title: string;
  /** ISO date, e.g. "2026-08-29". */
  lastUpdated: string;
  children: ReactNode;
}

// Shared skeleton for /privacy and /voorwaarden — same header/footer as
// every other route (via app/layout.tsx), body copy capped at a readable
// measure rather than the full container width.
export default function LegalPage({ title, lastUpdated, children }: Props) {
  const formatted = new Date(lastUpdated).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Container className="max-w-3xl py-32">
      <Eyebrow>Legal</Eyebrow>
      <h1 className="mt-6 text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-4 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">
        Last updated <time dateTime={lastUpdated}>{formatted}</time>
      </p>
      <div className="mt-12 max-w-prose space-y-6 text-base leading-relaxed text-ink-muted">{children}</div>
    </Container>
  );
}
