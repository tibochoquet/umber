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

      <div className="mt-10 flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
          <a href="#services" className="hover:text-accent-strong">
            Services
          </a>
          <a href="#work" className="hover:text-accent-strong">
            Work
          </a>
          <a href="#contact" className="hover:text-accent-strong">
            Contact
          </a>
        </div>

        <div className="flex gap-x-6 font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
          {site.socials.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              className="hover:text-accent-strong"
              aria-label={`${social.label} (placeholder link)`}
            >
              {social.label}
            </Link>
          ))}
        </div>
      </div>

      <p className="mt-8 font-mono text-[11px] text-ink-faint">
        &copy; {new Date().getFullYear()} {site.naam}
      </p>
    </footer>
  );
}
