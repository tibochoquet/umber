"use client";

import { useState } from "react";
import Image from "next/image";
import type { StudyClip, StudyImage } from "../../lib/types";

interface Props {
  still: StudyImage;
  clip: StudyClip | null;
  alt: string;
}

// The still is painted first and is what the page is measured on; the
// clip fades in over it only once it can actually play. Without that the
// browser shows a transparent <video> box for a beat before the first
// frame arrives, which on a dark page reads as the image failing to load.
export default function StudyHero({ still, clip, alt }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden bg-bg-raised sm:aspect-[4/5] lg:aspect-[9/16]">
      {/* The clip's own poster when there is a clip: it is the frame the
          video actually opens on, so there is nothing to jump when it
          fades in. Tuinwerk is where that stopped being theoretical — its
          hero still is the summer garden but its loop starts in winter. */}
      <Image
        src={clip?.poster ?? still.src}
        alt={alt}
        fill
        quality={90}
        priority
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="object-cover"
      />

      {clip && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          onCanPlay={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-editorial ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={clip.src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
