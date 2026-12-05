"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import { processByLocale } from "../../lib/data/process";
import type { Locale } from "../../lib/i18n";
import { useScrollStep } from "../../lib/hooks/useScrollStep";

// ═════════════════════════════════════════════════════════════════════
//  STEP IMAGES — PUT YOUR FOUR FILES HERE
//
//  One image per process step, in order: 01, 02, 03, 04. They are not
//  four separate pictures on the page — they are four states of one
//  shared stage, so they should be shot or chosen as a set: same
//  treatment, same darkness, same crop energy. A bright one among three
//  dark ones will flash when it crossfades in.
//
//  Drop the files anywhere under /public, then write the path the way
//  the browser sees it — that is, WITHOUT the leading "/public":
//
//      file on disk:   /public/how-it-works/01-get-in-touch.webp
//      value here:     "/how-it-works/01-get-in-touch.webp"
//
//  Leave a slot on null and that step falls back to the stage's own
//  dark ground: no broken image, no 404 in the console, nothing else
//  about the section changes. So these can be filled in one at a time,
//  in any order.
//
//  Landscape, and large — this runs full-bleed at up to 2560px wide and
//  around 80vh tall. Dark and low-contrast: the type sits directly on
//  top of them, and while there is a scrim over the image, a bright
//  frame will still fight the copy.
// ═════════════════════════════════════════════════════════════════════
const HOW_IT_WORKS_IMAGE_01: string | null = "/how-it-works/01-get-in-touch.webp";
const HOW_IT_WORKS_IMAGE_02: string | null = "/how-it-works/02-introduction.webp";
const HOW_IT_WORKS_IMAGE_03: string | null = "/how-it-works/03-proposal.webp";
const HOW_IT_WORKS_IMAGE_04: string | null = "/how-it-works/04-production-delivery.webp";

const stepImages: (string | null)[] = [
  HOW_IT_WORKS_IMAGE_01,
  HOW_IT_WORKS_IMAGE_02,
  HOW_IT_WORKS_IMAGE_03,
  HOW_IT_WORKS_IMAGE_04,
];

// De stapnummers zijn in beide talen dezelfde ("1" tot "4"), dus de id's
// mogen uit één taal komen; ze staan in de DOM en worden nooit gelezen.
const stepIds = processByLocale.nl.map((step) => `process-step-${step.stap}`);

const SECTION_ID = "how-it-works-stage";
const RUNWAY_ID = "how-it-works-runway";

// Grid placement for the desktop nav row, written out rather than
// computed: Tailwind reads source text, so a `lg:col-start-${i}` built
// at runtime is never generated at all.
const navColumn = ["lg:col-start-1", "lg:col-start-2", "lg:col-start-3", "lg:col-start-4"];

// Which half of the stage each step's copy sits on, from lg up. It
// switches at the halfway point so the sequence doesn't read as one
// static column for all four steps, and so each photograph can be
// framed with its subject on the side the copy has vacated — step 03
// has the figure hard left and an empty wall to the right, which is
// only usable if the words move across. The scrim mirrors with it.
const copySide = ["left", "left", "right", "right"] as const;

// Framing for the stage's object-fit: cover, per image. Centre is the
// default; step 03's figure stands high in her frame and loses the top
// of her head as soon as the stage is shorter than the source, so that
// one is pulled down towards the top edge.
const stepImagePosition = ["50% 50%", "50% 50%", "50% 22%", "50% 50%"];

// Shade is placed where the words are and nowhere else. A linear scrim
// across a half — which is what this used to be — darkens the empty side
// of the composition along with the copy, and its edge is findable no
// matter how it's eased: you can see the frame getting darker on the way
// across. These are ellipses sized to the block of text they sit under,
// held at level across it and then feathered out to nothing, so what the
// eye reads is a photograph with a soft area of shadow in it.
function pool(x: number, y: number, w: number, h: number, peak: number) {
  // Short plateau, long tail — three quarters of the radius is
  // fall-off. Holding the level out to two thirds and then dropping
  // gives the pool a findable edge, which on step 03's flat peach wall
  // read as a patch rather than as shading.
  const stops = [
    [0, peak],
    [0.2, peak * 0.97],
    [0.38, peak * 0.86],
    [0.54, peak * 0.66],
    [0.68, peak * 0.44],
    [0.8, peak * 0.25],
    [0.9, peak * 0.1],
    [1, 0],
  ] as const;
  const parts = stops.map(
    ([pos, a]) => `color-mix(in srgb, var(--color-bg) ${Math.round(a * 100)}%, transparent) ${Math.round(pos * 100)}%`,
  );
  return `radial-gradient(${w}% ${h}% at ${x}% ${y}%, ${parts.join(", ")})`;
}

// Belt to the pools' braces: a shadow tight enough to be invisible on
// the dark frames, and just enough to hold small type on the bright
// ones. It is what lets the pools sit lighter than they otherwise would
// — the brief's own suggestion, and the right tool for a short label on
// a flat wall where any backdrop would read as a blob.
const ON_PHOTO = { textShadow: "0 1px 2px color-mix(in srgb, var(--color-bg) 55%, transparent), 0 2px 18px color-mix(in srgb, var(--color-bg) 70%, transparent)" };

// The one shared stage every step crossfades through — not four images
// on the page, one image area in four states. All four stay mounted and
// change on opacity alone, so nothing ever swaps an <img> src mid-fade.
function ImageStage({ activeIndex }: { activeIndex: number }) {
  const copyOnRight = copySide[activeIndex] === "right";

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* The stage's own ground, and the whole of it while the four
          slots are still null: a field darker than the section around
          it, so the area reads as deliberately staged rather than as
          space nobody filled. */}
      <div className="absolute inset-0 bg-bg" />

      {stepImages.map((src, i) =>
        src ? (
          <Image
            key={i}
            src={src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            quality={90}
            style={{ objectPosition: stepImagePosition[i] }}
            className={`object-cover transition-opacity duration-700 ease-editorial motion-reduce:transition-none ${activeIndex === i ? "opacity-100" : "opacity-0"}`}
          />
        ) : null,
      )}

      {/* Nothing over the picture below lg any more: the steps sit
          beside the band rather than on it, so the copy has the
          section's own colour behind it and the photograph is left
          alone. Only its two horizontal edges are feathered, so the
          band dissolves into the page instead of ending on a line. */}
      <div
        className="absolute inset-0 lg:hidden"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, var(--color-bg-raised) 0%, color-mix(in srgb, var(--color-bg-raised) 35%, transparent) 6%, transparent 14%, transparent 86%, color-mix(in srgb, var(--color-bg-raised) 35%, transparent) 94%, var(--color-bg-raised) 100%)",
        }}
      />

      {/* From lg up: shade under the label, under the body, and along
          the nav row — three ellipses, nothing else. The half the copy
          has vacated carries nothing at all, the top of the frame
          carries nothing at all, and the picture is simply the picture
          everywhere a word isn't. Both arrangements are drawn and
          crossfade on the images' own 700ms, so the shade travels when a
          step moves the copy across instead of snapping.

          The nav pool is flatter and wider than the other two because
          the nav row is: four short labels strung across the full width
          rather than a block. It sits low enough that the top two
          thirds of every frame is untouched. */}
      <div
        style={{ backgroundImage: pool(24, 74, 86, 68, 0.88) }}
        className={`absolute inset-0 hidden transition-opacity duration-700 ease-editorial motion-reduce:transition-none lg:block ${copyOnRight ? "opacity-0" : "opacity-100"}`}
      />
      <div
        style={{ backgroundImage: pool(76, 74, 86, 68, 0.88) }}
        className={`absolute inset-0 hidden transition-opacity duration-700 ease-editorial motion-reduce:transition-none lg:block ${copyOnRight ? "opacity-100" : "opacity-0"}`}
      />
      <div
        style={{ backgroundImage: pool(50, 106, 150, 44, 0.94) }}
        className="absolute inset-0 hidden lg:block"
      />
    </div>
  );
}

export default function HowItWorks({ lang }: { lang: Locale }) {
  const processSteps = processByLocale[lang];
  // Scrolling drives the steps on both breakpoints: the section counts
  // 1 to 4 on its own as it passes, without anything being hovered or
  // tapped. Pointing at a step overrides that and holds it, and keeps
  // holding it — the stage staying where you left it is the point of it
  // being one image area — until scrolling moves on to another step.
  const scrollIndex = useScrollStep(stepIds, RUNWAY_ID);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const activeIndex = hoveredIndex ?? scrollIndex;

  // Below lg the copy is stacked and every step is on screen in turn, so
  // there is nothing to override: scroll decides outright.
  const mobileIndex = scrollIndex;


  return (
    <>
      {/* The "Need something that doesn't fit neatly into a process?"
          aside used to open this component. It stayed behind in
          Diensten when the four steps moved down the page: it is the
          aside to the three services, so it belongs against them rather
          than against whatever now happens to precede the process. */}

      {/* A runway the section is pinned inside, from lg up. Without it
          the four steps had to be spent over the section's own height,
          which meant it was already sliding away by the time it reached
          step 3 — and step 1 was gone before the section had even
          finished arriving. Now the section comes to a stop, counts 1 to
          4 while it is the only thing on screen, and the page carries on
          afterwards. One viewport for the arrival plus one per step.
          Below lg there is no runway: the steps are stacked and read as
          a list, which already works. */}
      <div id={RUNWAY_ID} className="lg:relative lg:h-[500vh]">
        <div
          id={SECTION_ID}
          className="relative lg:sticky lg:top-[72px] lg:flex lg:h-[calc(100vh-72px)] lg:flex-col lg:justify-center lg:overflow-hidden"
          onMouseLeave={() => setHoveredIndex(null)}
        >
        {/* Below lg the stage is a 16:9 band pinned under the header, not
            a full-height backdrop: a landscape frame stretched over a
            portrait viewport shows a narrow vertical slice of it and
            throws the composition away, which is the most aggressive
            crop anywhere on the site. At the source ratio the whole
            picture is there. The steps scroll up behind it (the band
            carries the higher z-index), so the copy is read against the
            section's own colour rather than over a photograph, and
            needs no scrim at all down here. */}
        <div className="sticky top-[72px] z-10 aspect-video lg:hidden">
          <ImageStage activeIndex={mobileIndex} />
        </div>

        {/* From lg up the stage fills the whole block instead, full-bleed
            past the container's gutters, with the process sitting on it. */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          <ImageStage activeIndex={activeIndex} />
        </div>

        <Container
          wide
          // 56.25vw is 16:9 of the viewport, which is what the full-bleed
          // stage behind this is as wide as — so the source frame lands
          // in a box its own shape and object-cover has nothing to crop.
          // The floor only engages at the narrowest desktop widths, where
          // the copy would otherwise run out of room.
          className="relative pt-16 pb-28 lg:grid lg:h-[56.25vw] lg:min-h-[38rem] lg:grid-cols-4 lg:grid-rows-[auto_1fr_auto] lg:pt-24 lg:pb-0"
        >

          {processSteps.map((step, index) => {
            const id = stepIds[index];
            const hoverActive = activeIndex === index;
            const scrollActive = mobileIndex === index;

            // Two sources of truth for "active", each gated to its own
            // breakpoint in CSS rather than to a JS media query: pointer
            // above lg, scroll position below it. No matchMedia, so no
            // hydration mismatch and nothing recomputed on resize. Every
            // branch is a complete literal class string, for the same
            // reason navColumn above is.
            // 55, not the 40 the body drops to: these four are the
            // section's navigation, so they stay functional rather than
            // decorative. Measured against the stage at 40 they landed
            // around 3.2:1, under AA — the hierarchy still reads at 55,
            // helped by the accent numeral and rule on the active one.
            const navState = [
              hoverActive ? "lg:opacity-100" : "lg:opacity-55",
              scrollActive ? "max-lg:opacity-100" : "max-lg:opacity-55",
            ].join(" ");

            // The body is what makes the active state substantial: above
            // lg only the active step's copy is on the stage at all, and
            // the four of them crossfade in one place. Below lg there is
            // no hover to reveal anything with, so all four stay
            // readable and the active one simply comes forward.
            const bodyState = [
              hoverActive ? "lg:opacity-100" : "lg:opacity-0",
              scrollActive ? "max-lg:opacity-100" : "max-lg:opacity-40",
            ].join(" ");

            const numeralState = [
              hoverActive ? "lg:text-accent-strong" : "lg:text-ink-faint",
              scrollActive ? "max-lg:text-accent-strong" : "max-lg:text-ink-faint",
            ].join(" ");

            const ruleState = [
              hoverActive ? "lg:scale-x-100" : "lg:scale-x-0",
              scrollActive ? "max-lg:scale-x-100" : "max-lg:scale-x-0",
            ].join(" ");

            // Only from lg up: below that the copy runs the full width
            // of the screen and has no side to sit on. text-right on the
            // block plus ml-auto on the two elements that carry their
            // own narrower measure, which would otherwise stay pinned
            // left inside a right-aligned block.
            const isRight = copySide[index] === "right";
            const bodyPlacement = isRight ? "lg:ml-auto lg:text-right" : "";
            const descPlacement = isRight ? "lg:ml-auto" : "";
            const tagsPlacement = isRight ? "lg:ml-auto lg:text-right" : "";

            const tagState = [
              hoverActive ? "lg:border-accent-soft lg:text-ink" : "lg:border-border lg:text-ink-muted",
              scrollActive ? "max-lg:border-accent-soft max-lg:text-ink" : "max-lg:border-border max-lg:text-ink-muted",
            ].join(" ");

            return (
              // display:contents from lg up, so the button and the body
              // below become items of the section grid directly and can
              // be placed in different rows — nav across the bottom, all
              // four bodies stacked in the one area above it. Below lg
              // this is an ordinary block and they simply follow each
              // other.
              <div key={step.stap} id={id} className="lg:contents">
                {/* Hover is the intended desktop gesture, but onClick
                    carries the same thing for anything that reaches this
                    breakpoint without a pointer — a tablet in landscape
                    is over 1024px wide and has no hover at all — and
                    onFocus carries it for the keyboard. */}
                <button
                  type="button"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onFocus={() => setHoveredIndex(index)}
                  onClick={() => setHoveredIndex(index)}
                  aria-pressed={hoverActive}
                  style={ON_PHOTO}
                  className={`group relative mt-16 block w-full border-t border-border pt-5 text-left transition-opacity duration-700 ease-editorial motion-reduce:transition-none lg:row-start-3 lg:mt-0 lg:cursor-pointer lg:border-l lg:pr-6 lg:pb-8 lg:pl-6 lg:first:border-l-0 lg:first:pl-0 ${navColumn[index]} ${navState}`}
                >
                  {/* Rides on top of the cell's own border, so the line
                      above the active step lights up in place rather
                      than a new element appearing next to it. */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-px left-0 h-px w-full origin-left bg-accent transition-transform duration-700 ease-editorial motion-reduce:transition-none ${ruleState}`}
                  />
                  <span
                    className={`block font-display text-h2 transition-colors duration-700 ease-editorial motion-reduce:transition-none sm:text-5xl ${numeralState}`}
                  >
                    {step.stap}
                  </span>
                  <span className="mt-4 block font-display text-lead text-ink">
                    {step.titel}
                  </span>
                </button>

                <div
                  aria-hidden={!hoverActive}
                  style={ON_PHOTO}
                  className={`mt-6 max-w-xl transition-opacity duration-700 ease-editorial motion-reduce:transition-none lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-end lg:pb-16 ${bodyPlacement} ${bodyState} ${hoverActive ? "" : "lg:pointer-events-none"}`}
                >
                  <p className="font-display text-h2 text-ink">{step.lead}</p>
                  <p className={`mt-4 max-w-[52ch] text-body text-ink-muted ${descPlacement}`}>
                    {step.omschrijving}
                  </p>

                  {/* Not pills. A bordered capsule per capability is the
                      single most component-looking thing a page can do,
                      and there were four of them in a row. Set as a list
                      under a rule instead: the rule does the grouping,
                      the words carry themselves, nothing is drawn around
                      anything. */}
                  <ul
                    className={`mt-7 max-w-[16rem] border-t pt-4 transition-colors duration-700 ease-editorial motion-reduce:transition-none ${tagState} ${tagsPlacement}`}
                  >
                    {step.diensten.map((dienst) => (
                      <li key={dienst} className="font-display text-small">
                        {dienst}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-small text-ink-muted">
                    {step.tijdlijn}
                  </p>
                </div>
              </div>
            );
          })}
        </Container>
        </div>
      </div>
    </>
  );
}
