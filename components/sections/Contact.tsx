"use client";

import { useState } from "react";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import { site } from "../../lib/data/site";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(site.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="contact" className="py-section-xl">
      <Container className="max-w-2xl">
        <Eyebrow>{site.contact.eyebrow}</Eyebrow>
        <h2 className="mt-6 text-[clamp(2.5rem,7vw,6rem)] leading-[1.02]">{site.contact.titel}</h2>
        <p className="mt-4 text-base text-ink-muted">{site.contact.tekst}</p>

        <div className="mt-12 flex flex-wrap items-baseline gap-x-5 gap-y-3">
          <a
            href={`mailto:${site.contact.email}`}
            className="text-2xl text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-accent-strong hover:decoration-accent-strong sm:text-3xl"
          >
            {site.contact.email}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="font-mono text-xs tracking-[0.15em] text-ink-muted uppercase underline-offset-4 hover:text-ink hover:underline"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </Container>
    </section>
  );
}
