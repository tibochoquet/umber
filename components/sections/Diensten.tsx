import Container from "../ui/Container";
import { services } from "../../lib/data/services";
import { processSteps } from "../../lib/data/process";
import { site } from "../../lib/data/site";

// Equal structural weight for all three tiers — same heading size, same
// description slot (previously 01 was huge, 02 medium, 03 a single mono
// line, which read as the page running out of energy). Rhythm instead
// comes from varying each row's column position, not its size.
const headingClass = "text-3xl sm:text-4xl lg:text-5xl";
const descriptionClass = "mt-4 max-w-md text-base leading-relaxed text-ink-muted";
const priceClass = "mt-3 max-w-md font-mono text-xs text-ink-faint italic";

export default function Diensten() {
  const primair = services.find((s) => s.tier === "primary")!;
  const secundair = services.find((s) => s.tier === "secondary")!;
  const opAanvraag = services.find((s) => s.tier === "onRequest")!;

  return (
    <section id="services" className="bg-bg-raised">
      <Container wide>
        <p className="pt-section-sm pb-8 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">Services</p>

        <div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 py-8 lg:grid-cols-12 lg:py-10">
            <span className="font-mono text-sm text-ink-faint">01</span>
            <h2 className={`lg:col-span-6 lg:col-start-2 ${headingClass}`}>{primair.titel}</h2>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className={descriptionClass}>{primair.omschrijving}</p>
              <p className={priceClass}>From — {primair.vanafPrijs}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-4 py-10 lg:grid-cols-12 lg:py-14">
            <span className="font-mono text-sm text-ink-faint">02</span>
            <h2 className={`lg:col-span-4 lg:col-start-2 ${headingClass}`}>{secundair.titel}</h2>
            <div className="lg:col-span-4 lg:col-start-7">
              <p className={descriptionClass}>{secundair.omschrijving}</p>
              <p className={priceClass}>From — {secundair.vanafPrijs}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-4 py-10 lg:grid-cols-12 lg:py-14">
            <span className="font-mono text-sm whitespace-nowrap text-ink-faint">03 — By arrangement</span>
            <h2 className={`lg:col-span-7 lg:col-start-2 ${headingClass}`}>{opAanvraag.titel}</h2>
            <div className="lg:col-span-7 lg:col-start-2">
              <p className={descriptionClass}>{opAanvraag.omschrijving}</p>
              <p className={priceClass}>Quote — {opAanvraag.vanafPrijs}</p>
            </div>
          </div>
        </div>

        {/* How it works — structure only, Tibo supplies the real steps
            and timeline (lib/data/process.ts). Separation from the
            services above comes from space, not a rule — the site keeps
            borders to the few doing real structural work elsewhere. */}
        <div className="py-section-sm">
          <p className="pb-10 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase lg:pb-14">
            How it works
          </p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.stap}>
                <span className="font-mono text-sm text-ink-faint">{step.stap}</span>
                <p className="mt-3 text-lg text-ink-faint italic">{step.titel}</p>
                <p className="mt-2 text-sm text-ink-faint italic">{step.omschrijving}</p>
                <p className="mt-3 font-mono text-xs text-ink-faint italic uppercase">{step.tijdlijn}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="pb-section-sm text-sm text-ink-faint italic">{site.aiLessen}</p>
      </Container>
    </section>
  );
}
