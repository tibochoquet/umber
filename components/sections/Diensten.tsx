import Container from "../ui/Container";
import CasePlaceholderVisual from "../ui/CasePlaceholderVisual";
import { services } from "../../lib/data/services";

export default function Diensten() {
  const primair = services.find((s) => s.tier === "primary")!;
  const secundair = services.find((s) => s.tier === "secondary")!;
  const opAanvraag = services.find((s) => s.tier === "onRequest")!;

  return (
    <section id="diensten" className="border-b border-border">
      <Container wide>
        <p className="pt-section-sm pb-8 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">Diensten</p>

        <div className="border-t border-border">
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 border-b border-border py-14 lg:grid-cols-12 lg:py-24">
            <span className="font-mono text-sm text-ink-faint">01</span>
            <div className="lg:col-span-8 lg:col-start-2">
              <h2 className="text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.02]">{primair.titel}</h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted lg:text-lg">{primair.omschrijving}</p>
            </div>
            <CasePlaceholderVisual
              caseStudy={{ titel: primair.titel }}
              index={0}
              className="aspect-square lg:col-span-2 lg:col-start-11"
            />
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-3 border-b border-border py-10 lg:grid-cols-12 lg:py-12">
            <span className="font-mono text-sm text-ink-faint">02</span>
            <h3 className="text-2xl sm:text-3xl lg:col-span-4">{secundair.titel}</h3>
            <p className="text-sm text-ink-muted lg:col-span-6 lg:col-start-7">{secundair.omschrijving}</p>
          </div>

          <div className="flex flex-col gap-1 py-6 font-mono text-xs tracking-[0.1em] text-ink-faint uppercase sm:flex-row sm:items-baseline sm:gap-4">
            <span>03 — In overleg</span>
            <span className="text-ink-muted normal-case tracking-normal">
              {opAanvraag.titel} — {opAanvraag.omschrijving}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
