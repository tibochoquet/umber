"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollLine from "../ui/ScrollLine";
import { processSteps } from "../../lib/data/process";
import { useActiveSection } from "../../lib/hooks/useActiveSection";

// ═════════════════════════════════════════════════════════════════════
//  STEP IMAGES — PUT YOUR FOUR FILES HERE
//
//  One image per process step, in order: 01, 02, 03, 04.
//
//  Drop the files anywhere under /public, then write the path the way
//  the browser sees it — that is, WITHOUT the leading "/public":
//
//      file on disk:   /public/how-it-works/01-get-in-touch.webp
//      value here:     "/how-it-works/01-get-in-touch.webp"
//
//  Leave a slot on null and that step simply has no photo behind it: no
//  broken image, no 404 in the console, the rest of the section carries
//  on working. So these can be filled in one at a time, in any order.
//
//  Pick dark, low-contrast frames. They sit under a scrim, but a bright
//  image will still fight the type in front of it.
// ═════════════════════════════════════════════════════════════════════
const HOW_IT_WORKS_IMAGE_01: string | null = null;
const HOW_IT_WORKS_IMAGE_02: string | null = null;
const HOW_IT_WORKS_IMAGE_03: string | null = null;
const HOW_IT_WORKS_IMAGE_04: string | null = null;

const stepImages: (string | null)[] = [
  HOW_IT_WORKS_IMAGE_01,
  HOW_IT_WORKS_IMAGE_02,
  HOW_IT_WORKS_IMAGE_03,
  HOW_IT_WORKS_IMAGE_04,
];

const hasAnyImage = stepImages.some(Boolean);

const stepIds = processSteps.map((step) => `process-step-${step.stap}`);

// Which step is "active" has two independent sources, each gated to its
// own breakpoint in CSS rather than to a JS media query: from lg up the
// pointer decides (hover), below lg the scroll position does (whichever
// step sits closest to the viewport's vertical centre, via the same
// IntersectionObserver hook the service rows use). Keeping the split in
// CSS rather than in window.matchMedia means no hydration mismatch and
// no re-render on resize — both states are always computed, only one is
// ever visible. Every branch below is a complete literal class string
// because Tailwind scans source text: a constructed `lg:${...}` would
// never be generated at all.

// The photo band, full-bleed to the viewport edges (the left-1/2 +
// w-screen + -translate-x-1/2 trick the service rows above already use,
// contained by section#services' overflow-x-clip). All four images stay
// mounted and crossfade on opacity so switching steps never swaps an
// <img> src mid-transition. Rendered twice by the section below, once
// per breakpoint, so the hover-driven and scroll-driven states never
// fight over the same element.
function ImageBand({ activeIndex, className }: { activeIndex: number | null; className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 left-1/2 w-screen -translate-x-1/2 transition-opacity duration-[600ms] ease-editorial motion-reduce:transition-none ${activeIndex === null ? "opacity-0" : "opacity-100"} ${className}`}
    >
      {stepImages.map((src, i) =>
        src ? (
          <Image
            key={i}
            src={src}
            alt=""
            fill
            sizes="100vw"
            className={`object-cover transition-opacity duration-[600ms] ease-editorial motion-reduce:transition-none ${activeIndex === i ? "opacity-100" : "opacity-0"}`}
          />
        ) : null,
      )}
      {/* Scrim. The copy sits directly on top of the photo, so this is
          what keeps it readable: a flat wash for overall level, plus a
          top-and-bottom gradient so the band doesn't cut a hard edge
          against the section around it. */}
      <div className="absolute inset-0 bg-bg-raised/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-raised via-transparent to-bg-raised" />
    </div>
  );
}

function Step({
  step,
  index,
  hoveredIndex,
  onHover,
  scrollActiveId,
}: {
  step: (typeof processSteps)[number];
  index: number;
  hoveredIndex: number | null;
  onHover: (index: number) => void;
  scrollActiveId: string;
}) {
  const id = stepIds[index];
  const hoverActive = hoveredIndex === index;
  const scrollActive = scrollActiveId === id;
  const anyHovered = hoveredIndex !== null;

  const dim = [
    anyHovered && !hoverActive ? "lg:opacity-40" : "lg:opacity-100",
    scrollActive ? "max-lg:opacity-100" : "max-lg:opacity-45",
  ].join(" ");

  const panel = [
    hoverActive ? "lg:opacity-100" : "lg:opacity-0",
    scrollActive ? "max-lg:opacity-100" : "max-lg:opacity-0",
  ].join(" ");

  const node = [
    hoverActive ? "lg:bg-accent-strong" : "lg:bg-border-strong",
    scrollActive ? "max-lg:bg-accent-strong" : "max-lg:bg-border-strong",
  ].join(" ");

  const numeral = [
    hoverActive ? "lg:text-accent-strong" : "lg:text-ink-faint",
    scrollActive ? "max-lg:text-accent-strong" : "max-lg:text-ink-faint",
  ].join(" ");

  const tag = [
    hoverActive ? "lg:border-border-strong lg:text-ink-muted" : "lg:border-border lg:text-ink-faint",
    scrollActive ? "max-lg:border-border-strong max-lg:text-ink-muted" : "max-lg:border-border max-lg:text-ink-faint",
  ].join(" ");

  return (
    // isolate, so the panel below can sit at -z-10 and still land above
    // the section's own background rather than behind it — without it, a
    // negative z-index escapes to the nearest ancestor stacking context
    // and the panel disappears entirely.
    //
    // From lg up this is both a grid item (spanning all six rows of the
    // parent) and a subgrid container, so numeral, title, lead, body,
    // tags and timing each share a row across all four columns. Copy of
    // different lengths would otherwise leave every column's tags and
    // timing at its own height, which is the one thing that makes a
    // four-column layout look assembled rather than set. Browsers
    // without subgrid fall back to the block stack, which is what this
    // already is below lg.
    <div
      id={id}
      onMouseEnter={() => onHover(index)}
      className={`relative isolate pl-8 transition-opacity duration-[600ms] ease-editorial motion-reduce:transition-none lg:row-span-6 lg:grid lg:grid-rows-subgrid lg:gap-0 lg:pt-10 lg:pl-0 ${dim}`}
    >
      {/* The active step's own patch of ground — a single tonal step up
          (bg-raised-hover over bg-raised), no border, no radius, bled
          past the text on every side. Faded out top and bottom rather
          than filled flat: a hard-edged rectangle behind one column
          reads as a card, the same shape with its ends dissolved reads
          as light coming up under the step, which is the thing this is
          actually for. Also what carries the active state on its own
          until images are added. */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-x-5 -inset-y-10 -z-10 bg-gradient-to-b from-transparent via-bg-raised-hover to-transparent transition-opacity duration-[600ms] ease-editorial motion-reduce:transition-none ${panel}`}
      />

      {/* Node on the connecting line: a 7px square turned 45°, centred on
          the hairline — the vertical one below lg, the horizontal one
          above. */}
      <span
        aria-hidden="true"
        className={`absolute top-2 left-0 h-[7px] w-[7px] rotate-45 transition-colors duration-[600ms] ease-editorial motion-reduce:transition-none lg:top-[-3px] ${node}`}
      />

      <p
        className={`font-display text-5xl leading-none transition-colors duration-[600ms] ease-editorial motion-reduce:transition-none sm:text-6xl ${numeral}`}
      >
        {step.stap}
      </p>

      <h3 className="mt-5 font-mono text-xs tracking-[0.18em] text-ink uppercase">{step.titel}</h3>

      <p className="mt-4 font-display text-xl leading-snug text-ink">{step.lead}</p>

      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{step.omschrijving}</p>

      {/* The capability tags. They live at the step where each one
          actually comes into play rather than being collected into one
          list of everything on offer somewhere else. */}
      <ul className="mt-6 flex flex-wrap gap-2 lg:content-start">
        {step.diensten.map((dienst) => (
          <li
            key={dienst}
            className={`rounded-full border px-3 py-[5px] font-mono text-[10px] leading-none tracking-[0.12em] uppercase transition-colors duration-[600ms] ease-editorial motion-reduce:transition-none ${tag}`}
          >
            {dienst}
          </li>
        ))}
      </ul>

      <p className="mt-5 font-mono text-[11px] tracking-[0.12em] text-ink-faint uppercase">{step.tijdlijn}</p>
    </div>
  );
}

export default function HowItWorks() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const scrollActiveId = useActiveSection(stepIds);
  const scrollActiveIndex = stepIds.indexOf(scrollActiveId);

  return (
    <div className="relative py-section-sm lg:py-section" onMouseLeave={() => setHoveredIndex(null)}>
      {hasAnyImage && (
        <>
          <ImageBand activeIndex={hoveredIndex} className="hidden lg:block" />
          <ImageBand activeIndex={scrollActiveIndex === -1 ? 0 : scrollActiveIndex} className="lg:hidden" />
        </>
      )}

      <div className="relative">
        <h2 className="pb-12 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase lg:pb-20">How it works</h2>

        <div className="relative">
          {/* Above lg the four steps sit side by side under one horizontal
              hairline that draws itself in as it comes into view. Below
              lg the layout turns vertical and so does the line, running
              down the left past every step — same connective idea,
              rotated with the layout. */}
          <ScrollLine className="absolute top-0 left-0 hidden h-px w-full bg-border-strong lg:block" />
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[3px] w-px bg-border lg:hidden" />

          {/* Six explicit rows — numeral, title, lead, body, tags,
              timing — for the steps' subgrid to hang off, so the same
              element lands at the same height in every column. */}
          <div className="grid gap-y-16 lg:grid-cols-4 lg:grid-rows-[auto_auto_auto_auto_1fr_auto] lg:gap-x-8 lg:gap-y-0">
            {processSteps.map((step, index) => (
              <Step
                key={step.stap}
                step={step}
                index={index}
                hoveredIndex={hoveredIndex}
                onHover={setHoveredIndex}
                scrollActiveId={scrollActiveId}
              />
            ))}
          </div>
        </div>

        <p className="mt-20 max-w-md text-sm text-ink-faint italic lg:mt-24">
          Need something that doesn&apos;t fit neatly into a process? Tell us what you&apos;re working on.
        </p>
      </div>
    </div>
  );
}
