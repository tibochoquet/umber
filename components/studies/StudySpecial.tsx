"use client";

import { useState } from "react";
import Image from "next/image";
import type { Study, StudyClip, StudyImage } from "../../lib/types";
import StudyClipPlayer from "./StudyClipPlayer";
import { ui } from "../../lib/data/ui";
import type { Locale } from "../../lib/i18n";

// Three of the 24 studies exist to show something a flat gallery cannot:
// an empty room against the same room staged, one kitchen in three
// finishes, one garden across four seasons. In each case the comparison
// is the deliverable, so it gets a real control rather than the pictures
// being laid out side by side and left to the viewer to pair up.

const TAB = "border-b pb-2 text-small transition-colors";
const TAB_ON = "border-accent-strong text-ink";
const TAB_OFF = "border-transparent text-ink-faint hover:text-ink-muted";

function Tabs({
  labels,
  active,
  onSelect,
  group,
}: {
  labels: string[];
  active: number;
  onSelect: (index: number) => void;
  group: string;
}) {
  return (
    <div role="tablist" aria-label={group} className="flex flex-wrap gap-x-8 gap-y-3">
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          role="tab"
          aria-selected={i === active}
          onClick={() => onSelect(i)}
          className={`${TAB} ${i === active ? TAB_ON : TAB_OFF}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Compare({ room, before, after }: { room: string; before: StudyImage; after: StudyImage }) {
  const [position, setPosition] = useState(50);

  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden bg-bg-raised select-none">
        <Image
          src={before.src}
          alt={before.caption ?? `${room}, empty`}
          fill
          sizes="(min-width: 1024px) 45vw, 92vw"
          quality={85}
          className="object-cover"
        />

        {/* The staged frame sits on top and is clipped back to the
            divider, so the two line up exactly instead of being two
            boxes whose contents have to be matched by eye. */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
          <Image
            src={after.src}
            alt={after.caption ?? `${room}, staged`}
            fill
            sizes="(min-width: 1024px) 45vw, 92vw"
            quality={85}
            className="object-cover"
          />
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-ink" style={{ left: `${position}%` }}>
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-bg/80">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" className="text-ink">
              <path d="M9.5 5 4 12l5.5 7V5zm5 0v14l5.5-7-5.5-7z" />
            </svg>
          </span>
        </div>

        {/* A range input stretched over the picture: drag or click
            anywhere works, and so do the arrow keys. */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`${room}: drag to reveal the staged version`}
          className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
        />

        <span className="pointer-events-none absolute bottom-3 left-3 bg-bg/75 px-2 py-1 text-micro text-ink-muted">
          Empty
        </span>
        <span className="pointer-events-none absolute right-3 bottom-3 bg-bg/75 px-2 py-1 text-micro text-ink-muted">
          Staged
        </span>
      </div>

      <figcaption className="mt-3 text-small text-ink-faint">{room}</figcaption>
    </figure>
  );
}

interface Props {
  lang: Locale;
  study: Study;
  images: Record<string, StudyImage>;
  clips: Record<string, StudyClip>;
}

export default function StudySpecial({ study, images, clips, lang }: Props) {
  const labels = ui[lang].studies;
  const special = study.special;
  const [option, setOption] = useState(0);

  if (!special) return null;

  if (special.type === "beforeAfter") {
    return (
      <section className="mt-24">
        <h2 className="font-display text-h2 text-ink">{special.label}</h2>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {special.pairs.map((pair) => (
            <Compare
              key={pair.room}
              room={pair.room}
              before={images[pair.before]}
              after={images[pair.after]}
            />
          ))}
        </div>
      </section>
    );
  }

  if (special.type === "styleSwitch") {
    const active = special.options[option];
    return (
      <section className="mt-24">
        <h2 className="font-display text-h2 text-ink">{labels.styles}</h2>
        <div className="mt-8">
          <Tabs
            group={labels.styles}
            labels={special.options.map((o) => o.label)}
            active={option}
            onSelect={setOption}
          />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 lg:gap-x-6">
          {active.images.map((id) => {
            const image = images[id];
            return (
              <figure key={id}>
                <div className="relative aspect-[9/16] overflow-hidden bg-bg-raised">
                  <Image
                    src={image.src}
                    alt={image.caption ?? `${study.name}, ${active.label}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 46vw"
                    quality={85}
                    className="object-cover"
                  />
                </div>
                {image.caption && <figcaption className="mt-3 text-small text-ink-faint">{image.caption}</figcaption>}
              </figure>
            );
          })}
        </div>
      </section>
    );
  }

  const active = special.options[option];
  const image = images[active.image];

  return (
    <section className="mt-24">
      <h2 className="font-display text-h2 text-ink">{labels.seasons}</h2>

      {/* The four seasons are the control as well as the evidence: one
          large frame that swaps in place, picked from thumbnails rather
          than from a row of text tabs. Side by side you compare two
          photographs; swapped in the same box you see that nothing but
          the season changed, which is the whole claim. */}
      <div className="mt-10 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:items-start">
        <figure>
          <div className="relative aspect-[9/16] overflow-hidden bg-bg-raised">
            <Image
              key={image.src}
              src={image.src}
              alt={image.caption ?? `${study.name} in ${active.label.toLowerCase()}`}
              fill
              sizes="(min-width: 1024px) 28rem, 92vw"
              quality={85}
              className="object-cover"
            />
          </div>
          {/* Only when it says something the picker doesn't: the caption
              on these four frames is the season name itself. */}
          {image.caption && image.caption !== active.label && (
            <figcaption className="mt-3 text-small text-ink-faint">{image.caption}</figcaption>
          )}
        </figure>

        {/* Four across, not two: at two per row the thumbnails came out
            almost the size of the frame they control, and the page lost
            its hierarchy. */}
        <div>
          <div role="tablist" aria-label={labels.seasons} className="grid grid-cols-4 gap-2 sm:gap-3">
            {special.options.map((season, i) => {
              const thumb = images[season.image];
              return (
                <button
                  key={season.label}
                  type="button"
                  role="tab"
                  aria-selected={i === option}
                  onClick={() => setOption(i)}
                  className="group text-left"
                >
                  <span
                    className={`relative block aspect-[9/16] overflow-hidden bg-bg-raised transition-opacity ${
                      i === option ? "opacity-100" : "opacity-55 group-hover:opacity-85"
                    }`}
                  >
                    <Image
                      src={thumb.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 12vw, 22vw"
                      quality={70}
                      className="object-cover"
                    />
                  </span>
                  <span
                    className={`mt-2 block border-t pt-2 text-small transition-colors ${
                      i === option ? "border-accent-strong text-ink" : "border-border text-ink-faint"
                    }`}
                  >
                    {season.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sits with the picker rather than under the heading: it is
              what the picker is for, and it fills a column that was
              otherwise the height of the frame in empty space. */}
          <p className="mt-8 max-w-sm text-body text-ink-muted">
            The furniture, the terrace and the camera never move. Only the year does.
          </p>
        </div>
      </div>

      {/* Only when the transitions are still separate clips. Tuinwerk's
          four are joined into the looping hero at the top of the page,
          so repeating them here would be the same footage twice. */}
      {special.reelSequence && special.reelSequence.length > 0 && (
        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {special.reelSequence.map((id) => (
            <StudyClipPlayer key={id} clip={clips[id]} sizes="(min-width: 1024px) 23vw, 46vw" />
          ))}
        </div>
      )}
    </section>
  );
}
