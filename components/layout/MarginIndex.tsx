"use client";

import { useEffect, useState } from "react";

// De bewuste eigenaardigheid van deze site: een doorlopende sectienummering
// in de linkermarge (alleen desktop). Alleen de cijfers, klein en laag
// contrast — het is geen tweede navigatie (de topnav dekt dat al), puur een
// oriëntatiepunt tijdens het scrollen. Puur een kleurwissel op scroll —
// geen transform/parallax — dus onafhankelijk van prefers-reduced-motion.
// De linkermarge van elke sectie is bewust ruim genoeg (zie Container.tsx,
// Hero.tsx, Work.tsx, Footer.tsx: lg:pl-20 i.p.v. lg:pl-12) zodat dit nooit
// over content heen valt, ook niet in secties zonder Container.
const sections = [
  { id: "hero", label: "Hero" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function MarginIndex() {
  const [active, setActive] = useState(sections[0].id);

  // A rail with one or two numbers on it doesn't orient anyone — it's
  // just floating marks next to whatever thin content that page has. Only
  // worth showing once there's an actual sequence to move through.
  const showRail = sections.length >= 3;

  useEffect(() => {
    if (!showRail) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [showRail]);

  if (!showRail) return null;

  // The services section has its own inline 01–03 numbering — the rail's
  // 01–05 running alongside it is a second, unrelated counting system on
  // the same screen. Fade out while services is the active section
  // rather than showing both at once; the inline numbers are the ones
  // that are actually part of that content.
  const onServices = active === "services";

  // About is the one light surface on the site — the rail's dark-surface
  // colours (ink-faint 2.6:1, accent-strong 1.8:1) are both well under
  // AA on that cream background. Swap to the -on-light set rather than
  // hiding the rail there; unlike services, about has no numbering of
  // its own for the rail to collide with.
  const onLightSurface = active === "about";

  return (
    <nav
      aria-label="Section navigation"
      aria-hidden={onServices}
      className={`fixed top-1/2 left-6 z-30 hidden -translate-y-1/2 flex-col gap-4 transition-opacity duration-300 lg:flex ${
        onServices ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {sections.map((section, i) => {
        const number = String(i + 1).padStart(2, "0");
        const isActive = active === section.id;
        const inactiveClass = onLightSurface
          ? "text-ink-on-light-muted hover:text-ink-on-light"
          : "text-ink-faint hover:text-ink-muted";
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={`Go to section ${number}, ${section.label}`}
            aria-current={isActive ? "true" : undefined}
            className={`font-mono text-[11px] tracking-[0.1em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
              isActive ? (onLightSurface ? "text-accent-on-light" : "text-accent-strong") : inactiveClass
            }`}
          >
            {number}
          </a>
        );
      })}
    </nav>
  );
}
