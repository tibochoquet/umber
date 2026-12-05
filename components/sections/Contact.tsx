import Image from "next/image";
import Container from "../ui/Container";
import { site, siteCopy } from "../../lib/data/site";
import type { Locale } from "../../lib/i18n";

export default function Contact({ lang }: { lang: Locale }) {
  const copy = siteCopy[lang];
  return (
    // Less bottom room than before: the section used to end on a line of
    // text, which wanted air before the footer. It ends on a full-bleed
    // textured band now, and that much empty ground after it read as a
    // gap rather than as breathing space.
    <section id="contact" className="pb-section-sm sm:pb-section">
      {/* The invitation, on the section's own ground and run to the
          right-hand edge. The texture that used to sit behind it has
          moved to the block below — see the note there. */}
      <div className="py-16">
        <Container wide>
          <div className="ml-auto max-w-2xl text-right">
            <h2 className="text-h1">{copy.contact.titel}</h2>
            <p className="mt-5 ml-auto max-w-[56ch] text-lead text-ink-muted">{copy.contact.tekst}</p>
          </div>
        </Container>
      </div>

      {/* 05-texture now sits behind the practical half — the address,
          what to send, the turnaround — rather than behind the heading.
          It is a photograph of a lit wall beside a dark doorway, and it
          used to be mirrored so that bright panel moved away from copy
          set on the left. The copy is on the right now, so the mirror
          was aiming the brightest part of the frame straight at it; it
          runs unflipped here and the bright edge sits in the empty left
          half again — which took the what-to-send paragraph from 7.0:1
          to 7.8:1. Contrast measured for the text actually on it, by
          hiding the text, screenshotting the pure background and
          sampling rendered pixels inside each run's true painted
          extents rather than estimating: email (ink) 15.1:1 worst case,
          the what-to-send paragraph (ink-muted) 7.8:1, and "Replies
          within 24 hours" (ink-faint) 5.5:1 — the tightest of the
          three, and still clear of the 4.5:1 AA floor at that size. */}
      <div className="relative overflow-hidden py-16">
        <Image
          src="/art/05-texture-1920.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-bg/80" />

        <Container wide className="relative">
          <div className="ml-auto max-w-2xl text-right">
            <div className="space-y-4">
              <div>
                <a
                  href={`mailto:${site.email}`}
                  className="text-2xl text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-accent-strong hover:decoration-accent-strong sm:text-3xl"
                >
                  {site.email}
                </a>
              </div>

              <p className="ml-auto max-w-[62ch] text-body text-ink-muted">{copy.contact.whatIAsk}</p>
            </div>

            <p className="mt-16 text-sm text-ink-faint">{copy.contact.responseTime}</p>
          </div>
        </Container>
      </div>
    </section>
  );
}
