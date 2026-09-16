"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import { processSteps } from "../../lib/data/process";
import { useActiveSection } from "../../lib/hooks/useActiveSection";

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

const stepIds = processSteps.map((step) => `process-step-${step.stap}`);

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

// A two- or three-stop gradient leaves a visible kink where its rate
// changes and a hard edge where it stops — over a scrim this wide that
// shows as a band. These stops trace a smoothstep instead, so the
// darkness runs out with no seam anywhere in it. Written as a string
// and set inline rather than as an arbitrary Tailwind class: one set of
// stops serves every direction, and as a class it would be a single
// unreadable 400-character token.
// Holds near-opaque across the half the copy occupies, then falls away.
// An evenly eased curve reads smoothly but is already half gone by the
// time it reaches the end of a line of text — it dropped the step 01
// tags from 5.3:1 to 3.0:1 when it replaced the old hard three-stop
// version. The plateau is what the copy needs; the long tail is what
// makes it look like light rather than a panel.
const SCRIM_CURVE: [number, number][] = [
  [0, 1],
  [0.3, 0.98],
  [0.45, 0.93],
  [0.55, 0.81],
  [0.64, 0.63],
  [0.72, 0.43],
  [0.8, 0.25],
  [0.88, 0.1],
  [0.95, 0.02],
  [1, 0],
];

function scrim(direction: string, colour = "--color-bg", strength = 1, scale = 1) {
  const stops = SCRIM_CURVE.map(
    ([pos, alpha]) =>
      `color-mix(in srgb, var(${colour}) ${Math.round(alpha * strength * 100)}%, transparent) ${Math.round(pos * scale * 100)}%`,
  );
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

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

      {/* From lg up nothing is flat — the scrim only covers what the
          copy actually sits on. Both halves are drawn and crossfade
          against each other on the same 700ms as the images, so the
          dark side travels with the copy when a step moves it across
          instead of snapping. Whichever half the copy has vacated
          carries nothing at all, and the photograph is simply visible
          there. The strip along the bottom is separate and always full
          width, because the nav row always is. */}
      <div
        style={{ backgroundImage: scrim("to right", "--color-bg", 1, 0.88) }}
        className={`absolute inset-0 hidden transition-opacity duration-700 ease-editorial motion-reduce:transition-none lg:block ${copyOnRight ? "opacity-0" : "opacity-100"}`}
      />
      <div
        style={{ backgroundImage: scrim("to left", "--color-bg", 1, 0.88) }}
        className={`absolute inset-0 hidden transition-opacity duration-700 ease-editorial motion-reduce:transition-none lg:block ${copyOnRight ? "opacity-100" : "opacity-0"}`}
      />
      <div
        style={{ backgroundImage: scrim("to top", "--color-bg", 0.85) }}
        className="absolute inset-x-0 bottom-0 hidden h-1/2 lg:block"
      />

      {/* Short fades at the two horizontal edges so the stage doesn't
          cut a hard seam against the section above and below it. 6rem
          each, rather than a wash reaching into the middle of the
          frame. */}
      <div style={{ backgroundImage: scrim("to bottom", "--color-bg-raised") }} className="absolute inset-x-0 top-0 h-24" />
      <div style={{ backgroundImage: scrim("to top", "--color-bg-raised") }} className="absolute inset-x-0 bottom-0 h-24" />
    </div>
  );
}

export default function HowItWorks() {
  // Desktop: the last step the pointer (or keyboard focus) landed on
  // stays active rather than snapping back on mouse-out — the stage
  // holding where you left it is the whole point of it being one image
  // area. Opens on 01 so the section is never inert.
  const [activeIndex, setActiveIndex] = useState(0);

  // Below lg there is no pointer, so the scroll position decides:
  // whichever step is closest to the viewport's vertical centre, via
  // the same IntersectionObserver hook the service rows use. Passive
  // observation only, nothing bound to the scroll event itself.
  const scrollActiveId = useActiveSection(stepIds);
  const mobileIndex = Math.max(0, stepIds.indexOf(scrollActiveId));

  // Desktop state only: below lg the copy runs full width, there is no
  // side, and the label stays where it is.
  const labelOnRight = copySide[activeIndex] === "right";

  return (
    <>
      <div className="relative">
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
          {/* ink-muted rather than the ink-faint these small mono labels
              use elsewhere: faint measures 5.6:1 on the flat background
              and has nothing left to give once a photograph is behind
              it — sampled against the stage it lands under 4.5:1. Same
              reason the timing line below is muted rather than faint.

              The label travels with the copy, left for 01 and 02 and
              right for 03 and 04, so it stays on the scrimmed half
              instead of being stranded over the bare picture. Two spans
              crossfading in one grid cell rather than one span changing
              text-align: alignment can't transition, and a label that
              jumps while everything around it fades reads as a glitch.
              The second is display:none below lg, where the copy runs
              full width and has no side, and whichever one isn't
              showing is out of the accessibility tree. */}
          <h2 className="font-mono text-xs tracking-[0.15em] text-ink-muted uppercase lg:col-span-4 lg:row-start-1 lg:grid">
            <span
              aria-hidden={labelOnRight}
              className={`lg:col-start-1 lg:row-start-1 lg:transition-opacity lg:duration-700 lg:ease-editorial motion-reduce:lg:transition-none ${labelOnRight ? "lg:opacity-0" : "lg:opacity-100"}`}
            >
              How it works
            </span>
            <span
              aria-hidden={!labelOnRight}
              className={`hidden lg:col-start-1 lg:row-start-1 lg:block lg:text-right lg:transition-opacity lg:duration-700 lg:ease-editorial motion-reduce:lg:transition-none ${labelOnRight ? "lg:opacity-100" : "lg:opacity-0"}`}
            >
              How it works
            </span>
          </h2>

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
            const tagsPlacement = isRight ? "lg:justify-end" : "";

            const tagState = [
              hoverActive ? "lg:border-border-strong lg:text-ink" : "lg:border-border lg:text-ink-muted",
              scrollActive
                ? "max-lg:border-border-strong max-lg:text-ink"
                : "max-lg:border-border max-lg:text-ink-muted",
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
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={hoverActive}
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
                    className={`block font-display text-4xl leading-none transition-colors duration-700 ease-editorial motion-reduce:transition-none sm:text-5xl ${numeralState}`}
                  >
                    {step.stap}
                  </span>
                  <span className="mt-4 block font-mono text-xs tracking-[0.16em] text-ink uppercase">
                    {step.titel}
                  </span>
                </button>

                <div
                  aria-hidden={!hoverActive}
                  className={`mt-6 max-w-xl transition-opacity duration-700 ease-editorial motion-reduce:transition-none lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-end lg:pb-16 ${bodyPlacement} ${bodyState} ${hoverActive ? "" : "lg:pointer-events-none"}`}
                >
                  <p className="font-display text-2xl leading-snug text-ink sm:text-3xl lg:text-4xl">{step.lead}</p>
                  <p className={`mt-4 max-w-md text-sm leading-relaxed text-ink-muted lg:text-base ${descPlacement}`}>
                    {step.omschrijving}
                  </p>

                  <ul className={`mt-7 flex flex-wrap gap-2 ${tagsPlacement}`}>
                    {step.diensten.map((dienst) => (
                      <li
                        key={dienst}
                        className={`rounded-full border px-3 py-[5px] font-mono text-[10px] leading-none tracking-[0.12em] uppercase transition-colors duration-700 ease-editorial motion-reduce:transition-none ${tagState}`}
                      >
                        {dienst}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                    {step.tijdlijn}
                  </p>
                </div>
              </div>
            );
          })}
        </Container>
      </div>

      <Container wide className="pt-16 pb-section-sm lg:pt-20">
        <p className="max-w-md text-sm text-ink-faint italic">
          Need something that doesn&apos;t fit neatly into a process? Tell us what you&apos;re working on.
        </p>
      </Container>
    </>
  );
}
