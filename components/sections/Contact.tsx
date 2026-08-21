"use client";

import { useState, type FormEvent } from "react";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";
import { site } from "../../lib/data/site";

const inputClasses =
  "mt-2 w-full border-0 border-b border-border-strong bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none";

export default function Contact() {
  const [verzonden, setVerzonden] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: koppel dit formulier aan een echte verzendservice (bv. Resend,
    // Web3Forms, of een eigen API-route) voordat dit live gebruikt wordt.
    // Er wordt momenteel niets verstuurd of opgeslagen.
    setVerzonden(true);
  }

  return (
    <section id="contact" className="py-section-xl">
      <Container className="max-w-2xl">
        <Eyebrow>{site.contact.eyebrow}</Eyebrow>
        <h2 className="mt-6 text-[clamp(2.5rem,7vw,6rem)] leading-[1.02]">{site.contact.titel}</h2>
        <p className="mt-4 text-base text-ink-muted">{site.contact.tekst}</p>

        {verzonden ? (
          <p className="mt-10 border-t border-border pt-6 text-sm text-ink-muted">
            Bedankt — dit is een placeholder-bevestiging. Het formulier is nog niet gekoppeld aan een echte
            verzendservice, dus er is niets verstuurd. Neem voorlopig contact op via{" "}
            <a href={`mailto:${site.contact.email}`} className="text-accent-strong underline">
              {site.contact.email}
            </a>
            .
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-12 space-y-8">
            <div>
              <label htmlFor="naam" className="text-sm font-medium text-ink">
                Naam
              </label>
              <input id="naam" name="naam" type="text" required className={inputClasses} placeholder="Je naam" />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-ink">
                E-mail
              </label>
              <input id="email" name="email" type="email" required className={inputClasses} placeholder="jij@voorbeeld.nl" />
            </div>
            <div>
              <label htmlFor="bericht" className="text-sm font-medium text-ink">
                Bericht
              </label>
              <textarea
                id="bericht"
                name="bericht"
                rows={4}
                required
                className={inputClasses}
                placeholder="Vertel kort waar je hulp bij zoekt."
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-ink uppercase underline-offset-4 decoration-accent-strong transition-colors duration-200 hover:text-accent-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Versturen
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
