import Container from "../ui/Container";
import { services } from "../../lib/data/services";
import { site } from "../../lib/data/site";

// Equal structural weight for all three tiers — same heading size, same
// description slot (previously 01 was huge, 02 medium, 03 a single mono
// line, which read as the page running out of energy). Rhythm instead
// comes from varying each row's column position, not its size.
const headingClass = "text-3xl sm:text-4xl lg:text-5xl";
const descriptionClass = "mt-4 max-w-md text-base leading-relaxed text-ink-muted";

export default function Diensten() {
  const primair = services.find((s) => s.tier === "primary")!;
  const secundair = services.find((s) => s.tier === "secondary")!;
  const opAanvraag = services.find((s) => s.tier === "onRequest")!;

  return (
    <section id="services">
      <Container wide>
        <p className="pt-section-sm pb-8 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">Services</p>

        <div className="pb-section-sm">
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 py-8 lg:grid-cols-12 lg:py-10">
            <span className="font-mono text-sm text-ink-faint">01</span>
            <h2 className={`lg:col-span-6 lg:col-start-2 ${headingClass}`}>{primair.titel}</h2>
            <p className={`lg:col-span-4 lg:col-start-9 ${descriptionClass}`}>{primair.omschrijving}</p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-4 py-10 lg:grid-cols-12 lg:py-14">
            <span className="font-mono text-sm text-ink-faint">02</span>
            <h2 className={`lg:col-span-4 lg:col-start-2 ${headingClass}`}>{secundair.titel}</h2>
            <p className={`lg:col-span-4 lg:col-start-7 ${descriptionClass}`}>{secundair.omschrijving}</p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-4 py-10 lg:grid-cols-12 lg:py-14">
            <span className="font-mono text-sm whitespace-nowrap text-ink-faint">03 — By arrangement</span>
            <h2 className={`lg:col-span-7 lg:col-start-2 ${headingClass}`}>{opAanvraag.titel}</h2>
            <p className={`lg:col-span-7 lg:col-start-2 ${descriptionClass}`}>{opAanvraag.omschrijving}</p>
          </div>

          <p className="mt-10 max-w-md text-sm text-ink-faint italic">{site.aiLessen}</p>
        </div>
      </Container>
    </section>
  );
}
