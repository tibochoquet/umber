import Container from "../ui/Container";
import { site, siteCopy } from "../../lib/data/site";
import type { Locale } from "../../lib/i18n";
import { FullMark } from "../ui/MarkMotif";

// The one deliberate light pivot on an otherwise dark site — cream
// background, dark brown text. None of the dark-surface text colours
// carry over here (ink-faint measures 2.6:1 on this background, ink-muted
// 1.7:1); every text colour in this section routes through the
// -on-light set defined in globals.css instead.
export default function Over({ lang }: { lang: Locale }) {
  const copy = siteCopy[lang];
  return (
    <section id="about" className="relative overflow-hidden bg-bg-light">
      {/* Signature graphic language: the mark itself, oversized and
          bleeding off the edge so it reads as depth in the room rather
          than a centered logo sitting on top of the copy. */}
      <FullMark className="pointer-events-none absolute top-1/2 right-[-12%] h-[140%] w-auto -translate-y-1/2 text-ink-on-light opacity-[0.06]" />

      <Container wide className="relative">
        <div className="grid grid-cols-1 gap-y-10 py-section lg:grid-cols-12 lg:py-section-lg">
          <div className="lg:col-span-7">
            <h2 className="text-pretty text-ink-on-light text-h1">
              {copy.over.titel}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-xs tracking-[0.15em] text-ink-on-light-muted uppercase">{copy.over.eyebrow}</p>
            <div className="mt-6 max-w-[62ch] space-y-4 text-body text-ink-on-light-muted">
              {copy.over.tekst.map((paragraaf) => (
                <p key={paragraaf} className="text-pretty">
                  {paragraaf}
                </p>
              ))}
            </div>

            {/* The whole section speaks as "I" — this is where that "I"
                finally gets a name, since nowhere else on the site states
                it outside the email address. */}
            <p className="mt-6 font-display text-base text-ink-on-light-muted">{site.persoonNaam}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
