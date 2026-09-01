"use client";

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

const rowIds = ["service-row-01", "service-row-02", "service-row-03"];

// Brand art assets (source-material/art/, generated via
// source-material/optimize_art.py into public/art/ as webp/avif at
// 640/1280/1920w). These are decorative brand imagery, not case-study
// content — they never appear in Work.
const imageByTier: Record<(typeof services)[number]["tier"], { name: string; alt: string }> = {
  primary: {
    name: "01-product-content",
    alt: "Close-up product photography of a glazed ceramic pitcher, an example of editorial AI product content.",
  },
  secondary: {
    name: "02-websites-landing",
    alt: "A laptop on a desk displaying a minimal landing page for a handmade leather goods brand.",
  },
  onRequest: {
    name: "03-custom-ai",
    alt: "An abstract illustration of interlocking circular forms and fine lines, standing in for bespoke digital systems work.",
  },
};

function ServiceRow({
  id,
  number,
  service,
  isActiveOnMobile,
}: {
  id: string;
  number: string;
  service: (typeof services)[number];
  isActiveOnMobile: boolean;
}) {
  const image = imageByTier[service.tier];

  return (
    <div id={id} className="group relative overflow-hidden border-t border-border py-8 first:border-t-0 first:pt-0 lg:py-10">
      {/* Desktop only — the image is the full background of this row on
          hover, not just a small inset box, with a dark scrim baked in so
          text stays legible over it. Opacity only, no scale or movement.
          "hidden" below lg means display:none, which browsers never fetch
          images out of, so nothing downloads on narrower viewports just
          because this markup exists in the DOM. */}
      <div className="absolute inset-0 hidden opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 motion-reduce:transition-none lg:block">
        <Image
          src={`/art/${image.name}-1920.webp`}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 100vw, 0px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-bg/80" />
      </div>

      {/* Below lg there's no hover to trigger this with, so whichever row
          is most centered in the viewport as you scroll gets the same
          full-background reveal instead — same scroll-spy pattern
          (useActiveSection) already driving the header's nav
          active-state, just scoped to these three rows. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 opacity-0 transition-opacity duration-500 ease-out motion-reduce:transition-none lg:hidden ${isActiveOnMobile ? "opacity-100" : ""}`}
      >
        <Image
          src={`/art/${image.name}-1280.webp`}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 0px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-bg/80" />
      </div>

      <div className="relative grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-12">
        <div className="flex items-baseline gap-4 sm:gap-6 lg:col-span-5">
          <span className="font-mono text-sm text-ink-faint">{number}</span>
          <h2 className={headingClass}>{service.titel}</h2>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <p className={descriptionClass}>{service.omschrijving}</p>
          <p className={priceLabelClass}>{service.priceLabel}</p>
          {service.priceNote && <p className={priceNoteClass}>{service.priceNote}</p>}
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

  return (
    <section id="services" className="bg-bg-raised">
      <Container wide>
        <p className="pt-10 pb-8 font-mono text-xs tracking-[0.15em] text-ink-faint uppercase lg:pt-14">Services</p>

        <div>
          <ServiceRow id={rowIds[0]} number="01" service={primair} isActiveOnMobile={activeRow === rowIds[0]} />
          <ServiceRow id={rowIds[1]} number="02" service={secundair} isActiveOnMobile={activeRow === rowIds[1]} />
          <ServiceRow id={rowIds[2]} number="03" service={opAanvraag} isActiveOnMobile={activeRow === rowIds[2]} />
          <div className="grid grid-cols-1 pt-2 lg:grid-cols-12">
            <p className="font-mono text-[11px] tracking-[0.1em] text-ink-faint uppercase lg:col-span-4 lg:col-start-9">
              All prices excluding VAT
            </p>
          </div>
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
