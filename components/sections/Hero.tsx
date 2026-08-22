"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import Button from "../ui/Button";
import { site } from "../../lib/data/site";

// De volledige zin uit lib/data/site.ts blijft ongewijzigd (geen
// datawijziging) — hier alleen gesplitst op het gedachtestreepje zodat het
// eerste deel enorm groot kan staan zonder dat de hele zin op die schaal
// tot onleesbare wraptekst leidt.
const [titelGroot, titelKlein] = site.hero.titel.split(" — ");

function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  // Shuffled client-side, after mount, so every visit gets a different
  // running order without a server/client hydration mismatch (server and
  // first client render both show the poster only; the mix starts once
  // mounted). Same shuffled order then loops for the rest of the visit —
  // it doesn't need to reshuffle mid-session, just differ visit to visit.
  const [playlist, setPlaylist] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Math.random() can only run post-mount here — computing it during
    // render (even as a lazy useState initializer) would execute on the
    // server too and bake one random order into the SSR HTML, which then
    // mismatches whatever the client computes on hydration.
    if (site.heroVideoClips.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaylist(shuffled(site.heroVideoClips));
    }
  }, []);

  const showVideo = Boolean(playlist) && !shouldReduceMotion;

  return (
    <section id="hero" className="relative min-h-[100vh] overflow-hidden">
      {/* Basislaag: altijd aanwezig als er een poster is ingevuld — niet
          alleen de prefers-reduced-motion fallback, maar ook wat er even
          doorschijnt tussen twee clips in de mix terwijl de volgende
          buffert. Nooit een placeholder-asset met zichtbare tekst. */}
      {site.heroPosterSrc && (
        <div
          className="absolute inset-0"
          style={{ backgroundImage: `url(${site.heroPosterSrc})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
      )}

      {showVideo && playlist && (
        <video
          key={playlist[index]}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={() => setIndex((i) => (i + 1) % playlist.length)}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={playlist[index]} type="video/mp4" />
        </video>
      )}

      {/* Dark wash — from-bg is now the dark umber background colour, so
          this automatically reads as a dark gradient rather than a light
          one. Keeps the headline legible over whichever clip is playing
          without flattening the footage the way a heavier wash would. */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/25 to-transparent" />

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
