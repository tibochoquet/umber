import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Eyebrow({ children, className = "" }: Props) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent-strong uppercase ${className}`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-accent-soft" />
      {children}
    </p>
  );
}
