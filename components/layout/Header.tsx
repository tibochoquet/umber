"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "../ui/Container";
import LogoLockupHorizontal from "../ui/LogoLockupHorizontal";
import { useActiveSection } from "../../lib/hooks/useActiveSection";

// In the order the sections actually appear on the page. A nav that
// lists them in a different order than the page does makes the
// highlight jump backwards as you scroll, which reads as a bug.
const navItems = [
  { label: "Services", href: "/#services" },
  { label: "Studies", href: "/#studies" },
  { label: "Work", href: "/#work" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

// Root-relative rather than bare "#work": the nav is in the layout, so
// on /studies and /work/... a bare fragment pointed at a section that
// isn't on the page and did nothing at all.
const navSectionIds = navItems.map((item) => item.href.replace("/#", ""));

export default function Header() {
  const [open, setOpen] = useState(false);
  // Drives the active-state highlight below via the shared
  // IntersectionObserver hook.
  const active = useActiveSection(navSectionIds);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg">
      <Container wide className="flex items-center justify-between py-5">
        <Link href="/" className="text-ink">
          <LogoLockupHorizontal className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 text-xs tracking-[0.1em] text-ink uppercase lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.href.replace("/#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`transition-colors hover:text-accent-strong ${isActive ? "text-accent-strong" : ""}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 p-2 lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <span className="h-px w-6 bg-ink transition-transform" />
          <span className="h-px w-6 bg-ink transition-opacity" />
          <span className="h-px w-6 bg-ink transition-transform" />
        </button>
      </Container>

      {open && (
        <nav
          id="mobile-nav"
          className="flex flex-col gap-1 bg-bg px-6 pt-2 pb-6 lg:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 text-sm tracking-[0.1em] text-ink uppercase hover:text-accent-strong"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
