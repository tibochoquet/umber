import Container from "../ui/Container";
import { site } from "../../lib/data/site";

// Bewust visueel ondergeschikt: één compacte regel, geen volwaardige
// sectie-anatomie, geen rounded-pill badge.
export default function AiLessen() {
  return (
    <section id="ai-lessons" className="border-b border-border bg-bg-raised">
      <Container wide>
        <div className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-5 lg:py-8">
          <span className="font-mono text-xs tracking-[0.15em] text-accent-strong uppercase">
            · {site.aiLessen.eyebrow} · {site.aiLessen.titel}
          </span>
          <span className="text-sm text-ink-muted">{site.aiLessen.tekst}</span>
        </div>
      </Container>
    </section>
  );
}
