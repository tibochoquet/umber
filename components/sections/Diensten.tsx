"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import { servicesByLocale } from "../../lib/data/services";
import { ui } from "../../lib/data/ui";
import type { Service, ServiceTier } from "../../lib/types";
import type { Locale } from "../../lib/i18n";
import { useActiveSection } from "../../lib/hooks/useActiveSection";
import Link from "next/link";

// One shared grammar with Work's lead cases: a small hanging mono number
// sits directly against the title instead of stranded in its own grid
// column — that gap was the actual bug, not the row layout around it.
const headingClass = "text-h2";
const descriptionClass = "max-w-[52ch] text-body text-ink-muted";
const priceLabelClass = "mt-4 text-small font-medium text-ink";
const priceNoteClass = "mt-1 max-w-[52ch] text-micro text-ink-faint";

// Same class as priceLabelClass minus the top margin — sits directly under
// the price at the same visual weight, not demoted to fine print like
// priceNote/terms below it. Identical across all three tiers (including
// "By arrangement"), so it's a shared constant rather than per-service data.
const vatNoteClass = "text-micro text-ink-faint";

type Tier = ServiceTier;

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
  rowIndex,
  service,
  vatNote,
  hoveredTier,
  onHoverTier,
  mobileActiveTier,
}: {
  id: string;
  rowIndex: number;
  service: Service;
  vatNote: string;
  hoveredTier: Tier | null;
  onHoverTier: (tier: Tier) => void;
  mobileActiveTier: Tier;
}) {
  return (
    <div
      id={id}
      // 280 en niet 248: bij 1024px wrapt "AI-productcontent" naar twee
      // regels en past de doorverwijzing naar /bol er net niet onder.
      // Alle drie de rijen gaan mee omhoog, want de beeldstroken sluiten
      // alleen op elkaar aan als de rijen exact even hoog zijn.
      className="group relative min-h-[340px] lg:min-h-[280px]"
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
        className={`pointer-events-none relative left-1/2 hidden w-screen -translate-x-1/2 transition-opacity duration-[600ms] ease-editorial motion-reduce:transition-none lg:block lg:aspect-[16/3] lg:min-h-[280px] ${hoveredTier ? "opacity-100" : "opacity-0"}`}
      >
        <ImageStack rowIndex={rowIndex} ownTier={service.tier} activeTier={hoveredTier} imageWidth={1920} scrim="horizontal" />
      </div>

      {/* Below lg there's no hover to trigger this with, so whichever
          service is closest to the viewport's vertical centre as you
          scroll "owns" the frame instead — same idea as the desktop band
          above, just driven by scroll position (useActiveSection) rather
          than the pointer.

          Op de telefoon ligt dit beeld áchter de tekst en vult het de
          rij, in plaats van de hoogte te bepalen. Dat was eerst andersom:
          een vast vierkant van 340px met de tekst er absoluut overheen.
          Bij 390px en smaller paste de tekst daar niet meer in en liep
          AI-productcontent over de scheidslijn heen de volgende dienst
          in. De drie beeldstroken sluiten daardoor op een telefoon niet
          meer exact op elkaar aan, maar je ziet er daar toch nooit meer
          dan één tegelijk; op lg blijft de band wel de hoogte zetten,
          want daar staan ze wel samen in beeld.

          Always shows something (mobileActiveTier is never null), unlike
          the desktop band, so there's no opacity gate on the wrapper. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 lg:hidden"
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
      <div className="relative grid grid-cols-1 content-center items-center gap-x-8 gap-y-4 py-12 lg:absolute lg:inset-0 lg:grid-cols-12 lg:gap-y-0 lg:py-0">
        <div className="lg:col-span-5">
          <h2 className={headingClass}>{service.titel}</h2>

          {/* Alleen AI-productcontent heeft een eigen vervolgpagina. Hij
              staat in deze kolom en niet bij de prijzen rechts: die
              kolom zit al tegen de hoogte van de rij aan, en de rijen
              moeten exact even hoog blijven omdat de drie beeldstroken
              anders niet meer op elkaar aansluiten. Hier naast de titel
              is ruimte zat.

              De link gaat rechtstreeks naar /bol en niet via localeHref:
              die pagina bestaat alleen in het Nederlands, en /en/bol zou
              er toch naartoe omleiden. */}
          {service.cta && (
            <>
              <p className="mt-4 max-w-[46ch] text-small text-ink-muted">{service.cta.tekst}</p>
              <Link
                href={service.cta.href}
                className="group mt-3 inline-flex items-center gap-2 text-xs tracking-[0.15em] text-ink uppercase underline-offset-4 decoration-accent-strong transition-colors duration-200 hover:text-accent-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {service.cta.label}
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </>
          )}
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <p className={descriptionClass}>{service.omschrijving}</p>
          <p className={priceLabelClass}>{service.priceLabel}</p>
          <p className={vatNoteClass}>{vatNote}</p>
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

export default function Diensten({ lang }: { lang: Locale }) {
  const services = servicesByLocale[lang];
  const vatNote = ui[lang].vatNote;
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
            rowIndex={0}
            service={primair}
            vatNote={vatNote}
            hoveredTier={hoveredTier}
            onHoverTier={setHoveredTier}
            mobileActiveTier={mobileActiveTier}
          />
          <ServiceRow
            id={rowIds[1]}
            rowIndex={1}
            service={secundair}
            vatNote={vatNote}
            hoveredTier={hoveredTier}
            onHoverTier={setHoveredTier}
            mobileActiveTier={mobileActiveTier}
          />
          <ServiceRow
            id={rowIds[2]}
            rowIndex={2}
            service={opAanvraag}
            vatNote={vatNote}
            hoveredTier={hoveredTier}
            onHoverTier={setHoveredTier}
            mobileActiveTier={mobileActiveTier}
          />
        </div>
      </Container>

      {/* The aside to the three services above it, on the base ground so
          it reads as a note against them rather than a fourth row. The
          four process steps it used to introduce now sit much further
          down the page, immediately before the About section. */}
      <div className="bg-bg">
        <Container wide className="py-section-sm">
          <p className="max-w-md text-sm text-ink-muted">
            Need something that doesn&apos;t fit neatly into a process? Tell us what you&apos;re working on.
          </p>
        </Container>
      </div>
    </section>
  );
}
