import Container from "../ui/Container";
import { services } from "../../lib/data/services";
import { processSteps } from "../../lib/data/process";
import { site } from "../../lib/data/site";

// One 12-column grid, reused identically by all three rows — same start
// column and span for number / heading / description+price every time.
// Previously each row improvised its own column spans (01's description
// sat at col-start-9, 02's at col-start-7, 03's ran underneath instead of
// beside), which is why the headings never shared an x-position and the
// page read as unfinished. Equal weight only means something if the
// structure is actually parallel.
const headingClass = "text-3xl sm:text-4xl lg:text-5xl";
const descriptionClass = "text-base leading-relaxed text-ink-muted";
const priceLabelClass = "mt-3 font-mono text-xs text-ink-faint";
const priceNoteClass = "mt-1 text-xs text-ink-faint";

function ServiceRow({ number, service }: { number: string; service: (typeof services)[number] }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-4 py-10 first:pt-0 lg:grid-cols-12">
      {/* Fixed to one column, holds a number and nothing else — this is
          what "03 — By arrangement" broke: a two-character column asked
          to also fit a whole phrase. */}
      <span className="font-mono text-sm text-ink-faint lg:col-span-1">{number}</span>
      <h2 className={`lg:col-span-6 lg:col-start-2 ${headingClass}`}>{service.titel}</h2>
      <div className="lg:col-span-4 lg:col-start-9">
        <p className={descriptionClass}>{service.omschrijving}</p>
        <p className={priceLabelClass}>{service.priceLabel}</p>
        {service.priceNote && <p className={priceNoteClass}>{service.priceNote}</p>}
      </div>
    </div>
  );
}

export default function Diensten() {
  const primair = services.find((s) => s.tier === "primary")!;
  const secundair = services.find((s) => s.tier === "secondary")!;
  const opAanvraag = services.find((s) => s.tier === "onRequest")!;

  return (
    <section id="services" className="bg-bg-raised">
      <Container wide>
        <p className="pt-10 pb-8 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase lg:pt-14">Services</p>

        <div>
          <ServiceRow number="01" service={primair} />
          <ServiceRow number="02" service={secundair} />
          <ServiceRow number="03" service={opAanvraag} />
          <div className="grid grid-cols-1 pt-2 lg:grid-cols-12">
            <p className="font-mono text-[11px] tracking-[0.1em] text-ink-faint uppercase lg:col-span-4 lg:col-start-9">
              All prices excluding VAT
            </p>
          </div>
        </div>

        {/* How it works — separation from the services above comes from
            space, not a rule; the site keeps borders to the few doing
            real structural work elsewhere. */}
        <div className="py-section-sm">
          <p className="pb-10 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase lg:pb-14">
            How it works
          </p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.stap}>
                <span className="font-mono text-sm text-ink-faint">{step.stap}</span>
                <p className="mt-3 text-lg text-ink">{step.titel}</p>
                <p className="mt-2 text-sm text-ink-muted">{step.omschrijving}</p>
                <p className="mt-3 font-mono text-xs text-ink-faint uppercase">{step.tijdlijn}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="pb-section-sm text-sm text-ink-faint italic">{site.aiLessen}</p>
      </Container>
    </section>
  );
}
