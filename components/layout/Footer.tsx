import Link from "next/link";
import { site } from "../../lib/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg px-6 pt-16 pb-8 sm:px-8 lg:pr-12 lg:pl-20">
      <Link href="/" className="block">
        <span className="font-display text-[clamp(4rem,18vw,14rem)] leading-[0.85] text-ink transition-colors duration-200 hover:text-accent-strong">
          {site.naam}
        </span>
      </Link>

      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-6 font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
        <a href="#services" className="hover:text-ink">
          Services
        </a>
        <a href="#work" className="hover:text-ink">
          Work
        </a>
        <a href="#contact" className="hover:text-ink">
          Contact
        </a>
      </div>

      <p className="mt-8 font-mono text-[11px] text-ink-faint">
        &copy; {new Date().getFullYear()} {site.naam}
      </p>
    </footer>
  );
}
