"use client";

import { useState, type FormEvent } from "react";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import { site } from "../../lib/data/site";

const inputClasses =
  "mt-2 w-full border-0 border-b border-border-strong bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: wire this form up to a real send service (e.g. Resend,
    // Web3Forms, or a custom API route) before it's used live.
    // Nothing is currently sent or stored.
    setSent(true);
  }

  return (
    <section id="contact" className="py-section-xl">
      <Container className="max-w-2xl">
        <Eyebrow>{site.contact.eyebrow}</Eyebrow>
        <h2 className="mt-6 text-[clamp(2.5rem,7vw,6rem)] leading-[1.02]">{site.contact.titel}</h2>
        <p className="mt-4 text-base text-ink-muted">{site.contact.tekst}</p>

        {sent ? (
          <p className="mt-10 border-t border-border pt-6 text-sm text-ink-muted">
            Thanks — this is a placeholder confirmation. The form isn&apos;t connected to a real send service yet, so
            nothing was sent. For now, reach out directly via{" "}
            <a href={`mailto:${site.contact.email}`} className="text-accent-strong underline">
              {site.contact.email}
            </a>
            .
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-12 space-y-8">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-ink">
                Name
              </label>
              <input id="name" name="name" type="text" required className={inputClasses} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-ink">
                Email
              </label>
              <input id="email" name="email" type="email" required className={inputClasses} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-ink">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className={inputClasses}
                placeholder="Tell me briefly what you need help with."
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-ink uppercase underline-offset-4 decoration-accent-strong transition-colors duration-200 hover:text-accent-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Send
              <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </button>
          </form>
        )}
      </Container>
    </section>
  );
}
