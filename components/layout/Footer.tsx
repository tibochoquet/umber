import Link from "next/link";
import LogoLockupVertical from "../ui/LogoLockupVertical";
import { site } from "../../lib/data/site";

export default function Footer() {
  return (
    <footer className="bg-bg px-6 pt-20 pb-8 sm:px-8 lg:px-12">
      <Link href="/" className="block text-ink transition-colors duration-200 hover:text-accent-strong">
        <LogoLockupVertical className="h-auto w-[clamp(14rem,45vw,28rem)]" />
      </Link>

      <div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs tracking-[0.1em] text-ink uppercase">
          {/* Root-relative: the footer is in the layout, so a bare
              fragment did nothing at all on /studies and /work/... */}
          <Link href="/#services" className="hover:text-ink">
            Services
          </Link>
          <Link href="/#work" className="hover:text-ink">
            Work
          </Link>
          <Link href="/studies" className="hover:text-ink">
            Studies
          </Link>
          <Link href="/shop" className="hover:text-ink">
            Shop
          </Link>
          <Link href="/#contact" className="hover:text-ink">
            Contact
          </Link>
        </div>

        <div className="flex gap-x-6 text-xs tracking-[0.1em] text-ink uppercase">
          {site.socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[11px] text-ink-faint">
        <span>
          &copy; {new Date().getFullYear()} {site.naam}
        </span>
        <Link href="/privacy" className="hover:text-ink-muted hover:underline">
          Privacy
        </Link>
        <Link href="/voorwaarden" className="hover:text-ink-muted hover:underline">
          Terms &amp; conditions
        </Link>
      </p>

      {/* Dienstenwet / art. 3:15d BW identification duty — trade name,
          address, KVK and VAT id, findable on every page via the footer.
          Same text-ink-faint treatment as the copyright line above it
          (5.6:1 against --color-bg, AA-safe): legible, not
          attention-grabbing. The "·" separators are their own spans so a
          screen reader doesn't read "middle dot" three times between the
          four pieces of information. */}
      <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[11px] text-ink-faint">
        <span>Umber Studio</span>
        <span aria-hidden="true">·</span>
        <span>Zwembadweg 29, 5491 TE Sint-Oedenrode</span>
        <span aria-hidden="true">·</span>
        <span>KVK 99864819</span>
        <span aria-hidden="true">·</span>
        <span>BTW NL004426224B17</span>
      </p>
    </footer>
  );
}
