import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Eyebrow({ children, className = "" }: Props) {
  return (
    <p
      className={`flex items-baseline gap-3 font-display text-sm text-accent italic ${className}`}
    >
      <span aria-hidden="true" className="h-px w-6 translate-y-[-0.3em] bg-accent-soft" />
      {children}
    </p>
  );
}
