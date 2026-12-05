"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Study } from "../../lib/types";
import { localeHref, type Locale } from "../../lib/i18n";

interface Props {
  study: Study;
  lang: Locale;
  /** Only the first row of the first grid on a page should set this. */
  priority?: boolean;
  /** Has to be passed in: the same card runs four-across on the home
   *  page and three-across on the index, and next/image can only pick
   *  the right file if it is told which. */
  sizes: string;
}

// Every frame in the bank is portrait 9:16, so the card is built around
// that rather than cropping a tall picture into a landscape tile — which
// is what would throw away the composition on all 147 of them.
//
// Pointing at a card plays its film. preload="none" is what makes that
// affordable: the index holds 24 of these, and none of them costs a byte
// of video until a pointer actually lands on one. The still stays
// underneath and the film fades over it once it is genuinely playing, so
// a slow connection shows the photograph rather than a black box.
export default function StudyCard({ study, lang, priority = false, sizes }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function start() {
    const el = video.current;
    if (!el) return;
    // Someone who has asked the system for less motion gets the still.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.play().catch(() => {
      // Autoplay refused (some mobile browsers). The still is already
      // there, so there is nothing to recover from.
    });
  }

  function stop() {
    const el = video.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setPlaying(false);
  }

  return (
    <Link
      href={localeHref(lang, `/studies/${study.slug}`)}
      className="group block"
      onMouseEnter={start}
      onMouseLeave={stop}
      // Keyboard users get it too: the film plays while the card is the
      // focused element.
      onFocus={start}
      onBlur={stop}
    >
      <div className="relative aspect-[9/16] overflow-hidden bg-bg-raised">
        <Image
          src={study.hero.src}
          alt={study.hero.caption ?? study.oneLiner}
          fill
          sizes={sizes}
          quality={85}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
        />

        {study.heroVideo && (
          <video
            ref={video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-editorial ${
              playing ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={study.heroVideo.src} type="video/mp4" />
          </video>
        )}
      </div>

      <h3 className="mt-4 font-display text-h3 text-ink transition-colors group-hover:text-accent-strong">
        {study.name}
      </h3>
      <p className="mt-1 text-small text-ink-faint">{study.subsector}</p>
    </Link>
  );
}
