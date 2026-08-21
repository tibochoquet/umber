import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  className?: string;
}

// Eén ingetogen tekst-link met pijl — geen pill, geen vulling, geen rand.
export default function Button({ href, children, className = "", ...rest }: Props) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-ink uppercase underline-offset-4 decoration-accent-strong transition-colors duration-200 hover:text-accent-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
      {...rest}
    >
      {children}
      <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
