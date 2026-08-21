"use client";

import { useReducedMotion } from "motion/react";
import Button from "../ui/Button";
import { site } from "../../lib/data/site";

// De volledige zin uit lib/data/site.ts blijft ongewijzigd (geen
// datawijziging) — hier alleen gesplitst op het gedachtestreepje zodat het
// eerste deel enorm groot kan staan zonder dat de hele zin op die schaal
// tot onleesbare wraptekst leidt.
const [titelGroot, titelKlein] = site.hero.titel.split(" — ");

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const showVideo = Boolean(site.heroVideoSrc) && !shouldReduceMotion;

  return (
    <section id="hero" className="relative min-h-[100vh] overflow-hidden border-b border-border">
      {/* Posterbeeld: alleen renderen als er echt een pad is ingevuld. Geen
          poster ingevuld (huidige staat) = gewoon de merkkleur (bg-bg),
          nooit een placeholder-asset met zichtbare tekst. */}
      {site.heroPosterSrc && (
        <div
          className="absolute inset-0"
          style={{ backgroundImage: `url(${site.heroPosterSrc})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
      )}

      {showVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={site.heroPosterSrc ?? undefined}
          src={site.heroVideoSrc ?? undefined}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/10" />

      {/* Eén verticale flow i.p.v. een gedeelde grid-rij: de subline/CTA-blok
          volgt de headline altijd direct in de content, en wordt dus nooit
          voorbij de viewport geduwd wanneer de headline meer regels nodig
          heeft. Het geheel wordt als groep verticaal gecentreerd. */}
      <div className="relative flex min-h-[100vh] flex-col justify-center gap-10 px-6 py-24 sm:px-8 lg:pr-12 lg:pl-20 lg:py-0">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent-strong uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-accent-soft" />
            {site.hero.eyebrow}
          </p>
          <h1 className="mt-8 text-[clamp(2.5rem,6.5vw,6.25rem)] leading-[1.02]">{titelGroot}</h1>
          {titelKlein && (
            <p className="mt-6 max-w-md font-display text-xl text-ink-muted italic sm:text-2xl">{titelKlein}</p>
          )}
        </div>

        <div className="max-w-md lg:ml-auto lg:text-right">
          <p className="text-base leading-relaxed text-ink-muted">{site.hero.intro}</p>
          <Button href="#contact" className="mt-6">
            {site.hero.ctaPrimair}
          </Button>
        </div>
      </div>
    </section>
  );
}
