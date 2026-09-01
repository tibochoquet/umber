"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import { site } from "../../lib/data/site";

// Grouped for readability only — site.contact.phone stays the plain
// digits the copy button and tel: link actually use.
const phoneDisplay = "06 14 02 67 69";
const phoneHref = "+31614026769";

export default function Contact() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  async function handleCopy(value: string, which: "email" | "phone") {
    await navigator.clipboard.writeText(value);
    setCopied(which);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <section id="contact" className="py-section sm:py-section-xl">
      {/* 05-texture sits behind this one typographic moment only (not the
          whole section) — mirrored so its brighter left edge shifts away
          from the left-aligned heading, plus a bg/80 overlay. Contrast
          measured by hiding the text, screenshotting the pure background,
          and sampling actual rendered pixels behind each text box (not an
          estimate): heading (ink) 13.1:1 worst-case / 14.8:1 average
          against the sampled background; intro paragraph (ink-muted)
          7.4:1 worst-case / 8.2:1 average. Both clear AA with room. */}
      <div className="relative overflow-hidden py-16">
        <Image
          src="/art/05-texture-1920.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="scale-x-[-1] object-cover"
        />
        <div className="absolute inset-0 bg-bg/80" />

        <Container className="relative max-w-2xl">
          <Eyebrow>{site.contact.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[clamp(2.5rem,7vw,6rem)] leading-[1.02]">{site.contact.titel}</h2>
          <p className="mt-4 text-base text-ink-muted">{site.contact.tekst}</p>
        </Container>
      </div>

      <Container className="max-w-2xl">
        <div className="mt-12 space-y-4">
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-3">
            <a
              href={`mailto:${site.contact.email}`}
              className="text-2xl text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-accent-strong hover:decoration-accent-strong sm:text-3xl"
            >
              {site.contact.email}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(site.contact.email, "email")}
              className="font-mono text-xs tracking-[0.15em] text-ink-muted uppercase underline-offset-4 hover:text-ink hover:underline"
            >
              {copied === "email" ? "Copied" : "Copy"}
            </button>
          </div>

          <p className="max-w-lg text-base text-ink-muted">{site.contact.whatIAsk}</p>

          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-3">
            <a
              href={`tel:${phoneHref}`}
              className="text-lg text-ink-muted underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-accent-strong hover:decoration-accent-strong"
            >
              {phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(site.contact.phone, "phone")}
              className="font-mono text-xs tracking-[0.15em] text-ink-muted uppercase underline-offset-4 hover:text-ink hover:underline"
            >
              {copied === "phone" ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        <div className="mt-20">
          <p className="font-mono text-xs tracking-[0.15em] text-ink-faint uppercase">Response time</p>
          <p className="mt-3 text-sm text-ink-muted">{site.contact.responseTime}</p>
        </div>
      </Container>
    </section>
  );
}
