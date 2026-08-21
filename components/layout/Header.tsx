"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "../ui/Container";
import Logo from "../ui/Logo";
import { site } from "../../lib/data/site";

const navItems = [
  { label: "Diensten", href: "#diensten" },
  { label: "Work", href: "#work" },
  { label: "Over", href: "#over" },
  { label: "AI-lessen", href: "#ai-lessen" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      <Container wide className="flex items-center justify-between py-5">
        <Link href="/" className="flex items-center gap-3 text-ink" aria-label={`${site.naam} — home`}>
          <Logo className="h-8 w-8 text-accent-strong" />
          <span className="font-display text-lg tracking-wide">{site.naam}</span>
        </Link>

        <nav className="hidden items-center gap-8 font-mono text-xs tracking-[0.1em] text-ink-muted uppercase lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-accent-strong">
              {item.label}
            </a>
          ))}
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
          className="flex flex-col gap-1 border-t border-border bg-bg px-6 py-4 lg:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 font-mono text-sm tracking-[0.1em] text-ink-muted uppercase hover:text-accent-strong"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
