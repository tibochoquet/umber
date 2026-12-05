"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { Case, CaseMedium } from "../../lib/types";
import { localeHref, type Locale } from "../../lib/i18n";

const mediumLabel: Record<CaseMedium, string> = {
  film: "Film",
  web: "Website",
  product: "Product",
  research: "Research",
};

const SPEED_PX_PER_FRAME = 0.6;

function PlayBadge() {
  return (
    <span
      aria-hidden="true"
      className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-bg/85 backdrop-blur-sm"
    >
      <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" className="ml-0.5 text-ink">
        <path d="M6 4.5v15l13-7.5-13-7.5z" />
      </svg>
    </span>
  );
}

// A true marquee, not a slide-then-pause carousel: the track scrolls
// continuously (native overflow-x scroll position, not a CSS animation —
// that's what lets drag and native touch/trackpad scroll manipulate the
// exact same position without fighting each other) and only ever stops
// for a real reason — the pointer is over it, a drag is in progress, or
// prefers-reduced-motion. The case list is rendered twice back to back;
// once the track scrolls past one full set's width it silently jumps
// back by that width, which is invisible since the next frame is
// identical to the one nine cards ago.
export default function CaseCarousel({ cases, lang }: { cases: Case[]; lang: Locale }) {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const setWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const draggedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const touchActiveRef = useRef(false);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const doubled = [...cases, ...cases];
  // Sub-pixel remainder not yet written to the DOM — see the tick()
  // comment below for why this exists.
  const carryRef = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    function measure() {
      setWidthRef.current = Math.round(el!.scrollWidth / 2);
    }
    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, [cases]);

  function normalize() {
    const el = trackRef.current;
    const setWidth = setWidthRef.current;
    if (!el || setWidth <= 0) return;
    if (el.scrollLeft >= setWidth) el.scrollLeft -= setWidth;
    else if (el.scrollLeft < 0) el.scrollLeft += setWidth;
  }

  useEffect(() => {
    const el = trackRef.current;
    if (!el || shouldReduceMotion) return;
    let raf: number;
    function tick() {
      if (el && !pausedRef.current && !draggingRef.current) {
        // el.scrollLeft += SPEED_PX_PER_FRAME (0.6) looked fine in
        // Chromium, which rounds fractional scrollLeft writes to the
        // nearest integer — that rounding happens to drift upward over
        // repeated writes. Safari/WebKit instead floors every fractional
        // write, so reading 0.6 back after writing it gives 0, every
        // single frame: the carousel never moved at all in any
        // WebKit-based browser, which by App Store policy is every
        // browser on iOS. Carrying the sub-pixel remainder in JS (rather
        // than trusting the DOM to remember it) and only ever writing
        // whole-pixel deltas sidesteps the rounding entirely.
        carryRef.current += SPEED_PX_PER_FRAME;
        const delta = Math.trunc(carryRef.current);
        if (delta !== 0) {
          carryRef.current -= delta;
          el.scrollLeft += delta;
          normalize();
        }
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shouldReduceMotion]);

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
  }, []);

  function applyDrag(clientX: number) {
    if (!trackRef.current) return;
    const dx = clientX - dragStartXRef.current;
    if (Math.abs(dx) > 3) draggedRef.current = true;
    trackRef.current.scrollLeft = dragStartScrollRef.current - dx;
    normalize();
  }

  function handlePointerDown(e: React.PointerEvent) {
    // Touch/pen: no custom drag math (native touch-scroll already handles
    // the swipe via overflow-x-auto + touch-pan-x below), just pause the
    // autoplay for as long as a finger is actually down (and, per
    // handleScroll below, for as long as its momentum keeps going after
    // that) — mouse pause is owned by onMouseEnter/Leave instead, since
    // hovering (without a click) should already pause on desktop.
    if (e.pointerType !== "mouse") {
      pausedRef.current = true;
      touchActiveRef.current = true;
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    }
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    draggingRef.current = true;
    draggedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = trackRef.current.scrollLeft;
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!draggingRef.current) return;
    applyDrag(e.clientX);
  }

  // Chromium coalesces rapid intermediate pointermove events under load —
  // a fast drag can end with only the first move having actually reached
  // this component, silently dropping the rest. pointerup always carries
  // the real final position, so apply it here too rather than trusting
  // that every move along the way arrived.
  function handlePointerUp(e: React.PointerEvent) {
    if (draggingRef.current) applyDrag(e.clientX);
    draggingRef.current = false;
    // A released touch on a native overflow-x-scroll element keeps
    // moving under its own momentum for a while — resuming the autoplay
    // tick immediately here made it fight that momentum for a second or
    // so (both writing scrollLeft the same frame), which read as janky
    // stutter rather than a clean handoff. touchActiveRef flips off, but
    // pausedRef itself only clears once handleScroll sees scroll events
    // stop, i.e. once momentum has actually settled.
    if (e.pointerType !== "mouse") touchActiveRef.current = false;
  }

  function handleScroll() {
    // Native touch/trackpad scrolling changes scrollLeft without going
    // through the drag handlers above — keep the loop in sync regardless
    // of what moved it.
    if (!draggingRef.current) normalize();

    // Only relevant while actually paused waiting on momentum — the tick
    // loop's own writes also fire 'scroll' events, and re-arming this
    // timer on every one of those during normal playback would just be
    // wasted work 60 times a second.
    if (touchActiveRef.current || !pausedRef.current) return;
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, 150);
  }

  return (
    <div
      ref={trackRef}
      onScroll={handleScroll}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => {
        pausedRef.current = false;
        draggingRef.current = false;
      }}
      // scroll-behavior: smooth is deliberately not used here — it makes
      // every scrollLeft assignment animate instead of jump instantly, so
      // reading it back right after setting it (the drag handlers and the
      // per-frame autoplay tick both do this) returns the stale
      // pre-animation value. The RAF loop already produces its own smooth
      // motion one small increment at a time.
      //
      // touch-pan-x, not touch-pan-y: this track scrolls horizontally, so
      // the browser needs permission to natively pan the X axis on touch.
      // pan-y (the previous value) does the opposite — it tells the
      // browser native panning is only for the axis this element doesn't
      // even scroll on, which silently blocked real touch-swipe from ever
      // moving it. Synthetic/CDP-dispatched touch events in testing didn't
      // reliably surface this; a real touchscreen does.
      className="flex touch-pan-x gap-6 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] cursor-grab select-none active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
    >
      {doubled.map((caseStudy, i) => {
        const showRole = !caseStudy.solo && caseStudy.role.length > 0;
        return (
          <Link
            key={`${caseStudy.slug}-${i}`}
            href={localeHref(lang, `/work/${caseStudy.slug}`)}
            draggable={false}
            className="group w-[80vw] flex-none sm:w-[55vw] lg:w-[42vw]"
            // Without this, releasing a drag over a card fires as a click
            // and navigates away mid-swipe.
            onClickCapture={(e) => {
              if (draggedRef.current) e.preventDefault();
            }}
          >
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-bg-raised">
              <Image
                src={caseStudy.poster}
                alt={caseStudy.title}
                fill
                className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.05]"
                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 55vw, 42vw"
              />
              {caseStudy.video && <PlayBadge />}
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-ink-faint">
                <span>{mediumLabel[caseStudy.medium]}</span>
                {caseStudy.year !== "TODO" && <span className="text-ink-faint">{caseStudy.year}</span>}
                {showRole && <span className="text-ink-faint">{caseStudy.role[0]}</span>}
              </div>
              <h3 className="mt-2 inline-flex items-baseline gap-2 text-2xl text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:text-accent-strong group-hover:decoration-accent-strong sm:text-3xl">
                {caseStudy.title}
                <span
                  aria-hidden="true"
                  className="inline-block -translate-x-1 text-lg opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                >
                  →
                </span>
              </h3>
              <p className="mt-2 max-w-md text-sm text-ink-muted sm:text-base">{caseStudy.summary}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
