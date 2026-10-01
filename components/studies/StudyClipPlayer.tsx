"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { StudyClip } from "../../lib/types";

interface Props {
  clip: StudyClip;
  sizes: string;
}

// preload="none" plus the generated poster means a page with four clips
// on it costs four small images until someone actually presses play,
// instead of a couple of megabytes nobody asked for. The poster is a
// frame from one second in, so the tile shows the shot rather than the
// black the clips tend to open on.
export default function StudyClipPlayer({ clip, sizes }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    setStarted(true);
    video.current?.play();
  }

  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden bg-bg-raised">
        <video
          ref={video}
          controls={started}
          loop
          playsInline
          preload="none"
          aria-label={clip.caption ?? "Clip"}
          className="h-full w-full object-cover"
        >
          <source src={clip.src} type="video/mp4" />
        </video>

        {!started && (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 cursor-pointer"
          >
            <Image
              src={clip.poster}
              alt={clip.caption ?? "Clip"}
              fill
              sizes={sizes}
              quality={85}
              className="object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center bg-bg/70 transition-colors group-hover:bg-bg/90">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="ml-0.5 text-ink">
                  <path d="M6 4.5v15l13-7.5-13-7.5z" />
                </svg>
              </span>
              <span className="sr-only">Play{clip.caption ? `: ${clip.caption}` : ""}</span>
            </span>
          </button>
        )}
      </div>

      {clip.caption && <figcaption className="mt-3 text-small text-ink-faint">{clip.caption}</figcaption>}
    </figure>
  );
}
