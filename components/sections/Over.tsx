import Container from "../ui/Container";
import Reveal from "../motion/Reveal";
import { site } from "../../lib/data/site";

export default function Over() {
  return (
    <section id="about" className="border-b border-border">
      <Container wide>
        <div className="grid grid-cols-1 gap-y-10 py-section lg:grid-cols-12 lg:py-section-lg">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] leading-[1.05]">{site.over.titel}</h2>
          </Reveal>

          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">{site.over.eyebrow}</p>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted">
              {site.over.tekst.map((paragraaf) => (
                <p key={paragraaf}>{paragraaf}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
