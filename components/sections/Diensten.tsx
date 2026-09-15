"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import ScrollLine from "../ui/ScrollLine";
import { services } from "../../lib/data/services";
import { processSteps } from "../../lib/data/process";
import { site } from "../../lib/data/site";
import { useActiveSection } from "../../lib/hooks/useActiveSection";

// One shared grammar with Work's lead cases: a small hanging mono number
// sits directly against the title instead of stranded in its own grid
// column — that gap was the actual bug, not the row layout around it.
const headingClass = "text-3xl sm:text-4xl lg:text-5xl";
const descriptionClass = "text-base leading-relaxed text-ink-muted";
const priceLabelClass = "mt-3 font-mono text-xs text-ink-faint";
const priceNoteClass = "mt-1 text-xs text-ink-faint";

// Same class as priceLabelClass minus the top margin — sits directly under
// the price at the same visual weight, not demoted to fine print like
// priceNote/terms below it. Identical across all three tiers (including
// "By arrangement"), so it's a shared constant rather than per-service data.
const vatNoteClass = "font-mono text-xs text-ink-faint";

type Tier = (typeof services)[number]["tier"];

const rowIds = ["service-row-01", "service-row-02", "service-row-03"];

// Row order top-to-bottom on the page — which service renders in which
// row, and (via rowPosition below) which pre-cropped third of the active
// image that row shows.
const tierOrder: Tier[] = ["primary", "secondary", "onRequest"];
const rowPosition = ["top", "middle", "bottom"] as const;

// Brand art assets (source-material/art/, cropped into exact top/middle/
// bottom thirds by source-material/crop_thirds.py, then resized into
// public/art/ as webp/avif at 640/1280/1920w by that same script). All
// three are the same Umber ribbon-knot mark (MarkMotif.tsx), physically
// rendered in a medium that echoes its service: carved into sand, grown,
// and burned. Pre-cropping — rather than cropping via object-position at
// render time — is what makes plain object-fit: cover work identically on
// both the fixed-aspect desktop rows and the text-driven-height mobile
// rows: cover just zooms the already-correct third to fill whatever box
// it's given, narrow phone screen or wide desktop row alike.
const imageByTier: Record<Tier, { name: string; alt: string }> = {
  primary: {
    name: "01-product-content",
    alt: "The Umber ribbon-knot mark carved into wet beach sand, the incoming tide washing in beside it.",
  },
  secondary: {
    name: "02-websites-landing",
    alt: "The Umber ribbon-knot mark cut as a hedge maze into a formal garden, seen from directly above.",
  },
  onRequest: {
    name: "03-custom-ai",
    alt: "The Umber ribbon-knot mark burning into a cracked plaster wall at night.",
  },
};

// Stack of all three tiers' pre-cropped thirds for one row, crossfading
// via opacity between whichever tier is currently active — used by both
// the desktop (hover-driven) and mobile (scroll-driven) bands so that
// switching the active service never abruptly swaps an <img> src, always
// crossfades. The two rows that aren't the active tier stay visible but
// dimmed under the flat scrim, instead of disappearing — that's what
// keeps the picture reading as one continuous image across all three rows
// rather than three unrelated crops.
function ImageStack({
  rowIndex,
  ownTier,
  activeTier,
  imageWidth,
  scrim,
}: {
  rowIndex: number;
  ownTier: Tier;
  activeTier: Tier | null;
  imageWidth: 1920 | 1280;
  scrim: "horizontal" | "vertical";
}) {
  const position = rowPosition[rowIndex];
  const isThisRowActive = activeTier === ownTier;

  return (
    <>
      {tierOrder.map((tier) => {
        const img = imageByTier[tier];
        return (
          <Image
            key={tier}
            src={`/art/${img.name}-${position}-${imageWidth}.webp`}
            alt={tier === ownTier ? img.alt : ""}
            fill
            sizes="100vw"
            className={`object-cover transition-opacity duration-[600ms] ease-editorial motion-reduce:transition-none ${activeTier === tier ? "opacity-100" : "opacity-0"}`}
          />
        );
      })}
      {scrim === "horizontal" ? (
        // Dark at the edges where the heading and description columns
        // sit, lighter through the empty middle gap (lg:col-span-5 then a
        // gap then lg:col-start-9) — which is also where each source
        // photo's ribbon-knot is framed, so the mark reads clearly
        // through the one part of the scrim that isn't holding text.
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/20 to-bg" />
      ) : (
        // Text stacks in one column on mobile (no left/right split to
        // open a gap through), so the scrim goes dark-to-light
        // top-to-bottom instead, easing off around the vertical middle.
        <div className="absolute inset-0 bg-gradient-to-b from-bg/75 via-bg/45 to-bg/75" />
      )}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-bg transition-opacity duration-[600ms] ease-editorial motion-reduce:transition-none ${activeTier && !isThisRowActive ? "opacity-65" : "opacity-0"}`}
      />
    </>
  );
}

function ServiceRow({
  id,
  number,
  rowIndex,
  service,
  hoveredTier,
  onHoverTier,
  mobileActiveTier,
}: {
  id: string;
  number: string;
  rowIndex: number;
  service: (typeof services)[number];
  hoveredTier: Tier | null;
  onHoverTier: (tier: Tier) => void;
  mobileActiveTier: Tier;
}) {
  return (
    <div
      id={id}
      className="group relative min-h-[340px] lg:min-h-[248px]"
      onMouseEnter={() => onHoverTier(service.tier)}
    >
      {/* Desktop only — in normal flow (not absolutely positioned) and
          locked to a 16:3 box via aspect-[16/3], so it's the thing that
          sets this row's height instead of the text. Whichever service is
          hovered anywhere in the block "owns" the frame: all three rows
          switch to showing that one image, each at the exact third
          matching its own row position, so hovering row 2 shows the full
          picture across all three rows at once — row 2 clear, rows 1 and
          3 dimmed. Still breaks out to the viewport edges via the
          left-1/2 + -translate-x-1/2 + w-screen trick — the row stays the
          positioning anchor, which works because Container centers it, so
          the row's own horizontal midpoint already sits on the viewport's
          midpoint. "hidden" below lg means display:none, which browsers
          never fetch images out of, so nothing downloads on narrower
          viewports just because this markup exists in the DOM. */}
      <div
        className={`pointer-events-none relative left-1/2 hidden w-screen -translate-x-1/2 transition-opacity duration-[600ms] ease-editorial motion-reduce:transition-none lg:block lg:aspect-[16/3] lg:min-h-[248px] ${hoveredTier ? "opacity-100" : "opacity-0"}`}
      >
        <ImageStack rowIndex={rowIndex} ownTier={service.tier} activeTier={hoveredTier} imageWidth={1920} scrim="horizontal" />
      </div>

      {/* Below lg there's no hover to trigger this with, so whichever
          service is closest to the viewport's vertical centre as you
          scroll "owns" the frame instead — same idea and same
          three-rows-at-once picture as the desktop band above, just
          driven by scroll position (useActiveSection) rather than the
          pointer. Locked to a fixed aspect ratio (plus the same
          min-h-[340px] floor as the row itself) and in normal flow — same
          reasoning as the desktop band: every row needs the exact same
          image height, otherwise each row's text-driven height would give
          object-fit: cover a different box to zoom into, and the three
          thirds would no longer line up edge to edge when stacked. Text
          overlays this band (see below) rather than following it, same as
          desktop. Always shows something (mobileActiveTier is never
          null), unlike the desktop band, so there's no opacity gate on
          the wrapper here. */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative left-1/2 aspect-square min-h-[340px] w-screen -translate-x-1/2 lg:hidden"
      >
        <ImageStack rowIndex={rowIndex} ownTier={service.tier} activeTier={mobileActiveTier} imageWidth={1280} scrim="vertical" />
      </div>

      {/* Divider between rows, drawn as its own layer (not a CSS border)
          so it paints above the image bands instead of underneath them —
          the three sections need to stay legible as separate "vakken"
          even while a single image spans all of them. */}
      {rowIndex > 0 && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-border" />
      )}

      {/* Overlaid on the image band and vertically centred, on both
          breakpoints — the fixed-height band (aspect-square + min-h on
          mobile, aspect-[16/3] + min-h on desktop) is what defines the
          row's height either way, so text just centers within whichever
          one is active at the current breakpoint. */}
      <div className="absolute inset-0 grid grid-cols-1 content-center gap-x-8 gap-y-4 lg:grid-cols-12 lg:gap-y-0">
        <div className="flex items-baseline gap-4 sm:gap-6 lg:col-span-5">
          <span className="font-mono text-sm text-ink-faint">{number}</span>
          <h2 className={headingClass}>{service.titel}</h2>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <p className={descriptionClass}>{service.omschrijving}</p>
          <p className={priceLabelClass}>{service.priceLabel}</p>
          <p className={vatNoteClass}>Excl. VAT</p>
          {service.priceNote && <p className={priceNoteClass}>{service.priceNote}</p>}
          {service.terms.map((term) => (
            <p key={term} className={priceNoteClass}>
              {term}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Diensten() {
  const primair = services.find((s) => s.tier === "primary")!;
  const secundair = services.find((s) => s.tier === "secondary")!;
  const opAanvraag = services.find((s) => s.tier === "onRequest")!;
  const activeRow = useActiveSection(rowIds);
  const mobileActiveTier = tierOrder[rowIds.indexOf(activeRow)] ?? tierOrder[0];
  const [hoveredTier, setHoveredTier] = useState<Tier | null>(null);

  return (
    <section id="services" className="overflow-x-clip bg-bg-raised">
      <Container wide>
        {/* onMouseLeave lives here, one level up from the rows themselves,
            so moving the pointer between rows (still inside this block)
            doesn't reset hoveredTier — only leaving the whole three-row
            group does. */}
        <div onMouseLeave={() => setHoveredTier(null)}>
          <ServiceRow
            id={rowIds[0]}
            number="01"
            rowIndex={0}
            service={primair}
            hoveredTier={hoveredTier}
            onHoverTier={setHoveredTier}
            mobileActiveTier={mobileActiveTier}
          />
          <ServiceRow
            id={rowIds[1]}
            number="02"
            rowIndex={1}
            service={secundair}
            hoveredTier={hoveredTier}
            onHoverTier={setHoveredTier}
            mobileActiveTier={mobileActiveTier}
          />
          <ServiceRow
            id={rowIds[2]}
            number="03"
            rowIndex={2}
            service={opAanvraag}
            hoveredTier={hoveredTier}
            onHoverTier={setHoveredTier}
            mobileActiveTier={mobileActiveTier}
          />
        </div>

        {/* How it works — a horizontal progression with a line that
            draws itself in once, connecting the four steps, instead of
            four cards that happen to sit in a row. Below sm there's no
            line (nothing to connect four boxes stacked 2x2 to), so each
            step gets a bordered block instead — otherwise four floating
            text stacks with no visual separation just read as a jumble. */}
        <div className="py-12 sm:py-section-sm">
          <p className="pb-10 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase lg:pb-14">How it works</p>
          <div className="relative">
            <ScrollLine className="absolute top-[9px] left-0 hidden h-px w-full bg-border-strong sm:block" />
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
              {processSteps.map((step) => (
                <div
                  key={step.stap}
                  className="rounded-xl border border-border p-4 sm:rounded-none sm:border-0 sm:p-0"
                >
                  <span className="relative z-10 -ml-1 inline-block bg-bg-raised pr-2 font-mono text-sm text-ink-faint">
                    {step.stap}
                  </span>
                  <p className="mt-3 text-lg text-ink">{step.titel}</p>
                  <p className="mt-2 text-sm text-ink-muted">{step.omschrijving}</p>
                  <p className="mt-3 font-mono text-xs text-ink-faint uppercase">{step.tijdlijn}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="pb-section-sm text-sm text-ink-faint italic">{site.aiLessen}</p>
      </Container>
    </section>
  );
}
