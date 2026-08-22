"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import type { Case, CaseMedium } from "../../lib/types";

const mediumLabel: Record<CaseMedium, string> = {
  film: "Film",
  web: "Website",
  product: "Product",
  research: "Research",
};

const emblaOptions = { loop: true, align: "start" as const };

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

// Moves on its own, pauses the instant the pointer is anywhere over it
// (stopOnMouseEnter) and picks back up when it leaves (stopOnInteraction:
// false — without that pairing, autoplay stops for good after the first
// hover/drag instead of resuming). loop:true plus embla's own drag
// handling covers both "auto-advances" and "can also drag" in one plugin
// rather than hand-rolling scroll math.
export default function CaseCarousel({ cases }: { cases: Case[] }) {
  // Lazy useState initializer: created once per component instance (not
  // module scope, so multiple carousels on a page wouldn't share one
  // Autoplay instance) and stable across re-renders (not recreated inline
  // on every render, which reset stopOnMouseEnter's internal state — see
  // emblaOptions above for the fuller explanation).
  const [emblaPlugins] = useState(() => [
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      // Default root is just the embla viewport, which excludes the
      // slider rendered below it — hovering the slider to drag it
      // wouldn't pause autoplay otherwise, and the two would fight over
      // the scroll position. Its parent wraps both.
      rootNode: (emblaRoot) => emblaRoot.parentElement,
    }),
  ]);
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions, emblaPlugins);
  const [selectedIndex, setSelectedIndex] = useState(0);
  // Snap count, not cases.length — loop:true reorders embla's internal
  // snap list, so it doesn't always match the source array 1:1.
  const [snapCount, setSnapCount] = useState(cases.length);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    // emblaApi only exists once embla has mounted and computed its snap
    // list — there's no render-time value to derive this from.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSnapCount(emblaApi.scrollSnapList().length);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const handleSliderChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => emblaApi?.scrollTo(Number(e.target.value)),
    [emblaApi]
  );

  return (
    <div>
      <div ref={emblaRef} className="cursor-grab overflow-hidden active:cursor-grabbing">
        <div className="flex gap-6">
          {cases.map((caseStudy) => {
            const showRole = !caseStudy.solo && caseStudy.role.length > 0;
            return (
              <Link
                key={caseStudy.slug}
                href={`/work/${caseStudy.slug}`}
                className="group w-[80vw] flex-none sm:w-[55vw] lg:w-[42vw]"
                // Without this, releasing a drag over a card fires as a
                // click and navigates away mid-swipe — embla tracks whether
                // the pointer was actually dragged since the last down.
                onClickCapture={(e) => {
                  if (emblaApi?.internalEngine().dragHandler.pointerDown()) e.preventDefault();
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
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.15em] uppercase">
                    <span className="text-ink-faint">{mediumLabel[caseStudy.medium]}</span>
                    {caseStudy.year !== "TODO" && <span className="text-ink-faint">{caseStudy.year}</span>}
                    {showRole && <span className="text-ink-faint">{caseStudy.role[0]}</span>}
                  </div>
                  <h3 className="mt-2 text-2xl text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:text-accent-strong group-hover:decoration-accent-strong sm:text-3xl">
                    {caseStudy.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-ink-muted sm:text-base">{caseStudy.summary}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={Math.max(snapCount - 1, 0)}
        step={1}
        value={selectedIndex}
        onChange={handleSliderChange}
        aria-label="Scroll through main projects"
        className="mt-8 h-1 w-full max-w-56 cursor-pointer appearance-none rounded-full bg-border accent-accent-strong"
      />
    </div>
  );
}
