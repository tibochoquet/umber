import Link from "next/link";
import LogoLockupVertical from "../ui/LogoLockupVertical";
import { site } from "../../lib/data/site";

export default function Footer() {
  return (
    <footer className="bg-bg px-6 pt-20 pb-8 sm:px-8 lg:pr-12 lg:pl-20">
      <Link href="/" className="block text-ink transition-colors duration-200 hover:text-accent-strong">
        <LogoLockupVertical className="h-auto w-[clamp(14rem,45vw,28rem)]" />
      </Link>

      <div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
        <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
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

        <div className="flex gap-x-6 font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
          {site.socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <p className="mt-8 font-mono text-[11px] text-ink-faint">
        &copy; {new Date().getFullYear()} {site.naam}
      </p>
    </footer>
  );
}
