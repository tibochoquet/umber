"use client";

import { useEffect, useState } from "react";

/**
 * Which of the process steps the page is currently "on", driven by scroll
 * position alone.
 *
 * This replaces an IntersectionObserver for this one section because an
 * observer answers the wrong question. It reports which elements crossed
 * a threshold and in what order the callbacks happened to fire — so with
 * a narrow centre band and tall steps it would set whichever entry fired
 * last, skip steps entirely when two crossed in one frame, and jump
 * backwards. Measured on a phone it ran 1, 1, 1, 1, 3, 1, 4, 4: step 2
 * never active at all.
 *
 * Distance to the viewport centre is a total order, so there is exactly
 * one answer at any scroll position and it can only move one step at a
 * time. Below lg that is measured against the step blocks themselves.
 * From lg up the four steps sit side by side inside one tall section, so
 * there is nothing stacked to measure; progress through that section is
 * used instead, which is what makes the stage advance on desktop rather
 * than sitting on step 1 until the pointer arrives.
 */
export function useScrollStep(stepIds: string[], sectionId: string): number {
  const [index, setIndex] = useState(0);
  const key = stepIds.join(",");

  useEffect(() => {
    const ids = key.split(",").filter(Boolean);
    if (ids.length === 0) return;

    let frame = 0;

    function measure() {
      frame = 0;
      const middle = window.innerHeight / 2;
      const stacked = window.matchMedia("(max-width: 1023.98px)").matches;

      if (stacked) {
        let best = 0;
        let bestDistance = Infinity;
        ids.forEach((id, i) => {
          const el = document.getElementById(id);
          if (!el) return;
          const box = el.getBoundingClientRect();
          const distance = Math.abs(box.top + box.height / 2 - middle);
          if (distance < bestDistance) {
            bestDistance = distance;
            best = i;
          }
        });
        setIndex(best);
        return;
      }

      const section = document.getElementById(sectionId);
      if (!section) return;
      const box = section.getBoundingClientRect();
      // 0 as the section's top reaches the middle of the viewport, 1 as
      // its bottom does, so the four steps are spent over the section's
      // own height rather than over its whole approach and departure —
      // measured against height + viewport it sat on step 1 for the
      // first two thousand pixels and only reached 4 on the way out.
      const progress = box.height > 0 ? (middle - box.top) / box.height : 0;
      const clamped = Math.min(Math.max(progress, 0), 0.999);
      setIndex(Math.floor(clamped * ids.length));
    }

    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key, sectionId]);

  return index;
}
