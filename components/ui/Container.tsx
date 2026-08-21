import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  wide?: boolean;
  className?: string;
}

// lg:pl-20 (i.p.v. een symmetrische lg:px-12) reserveert bewust extra
// linkermarge: dat is de zone waarin MarginIndex.tsx zijn sectienummers
// toont, zodat die nooit over content heen kan vallen. Zie MarginIndex.tsx.
export default function Container({ children, wide = false, className = "" }: Props) {
  return (
    <div
      className={`mx-auto w-full px-6 sm:px-8 lg:pr-12 lg:pl-20 ${wide ? "max-w-7xl" : "max-w-5xl"} ${className}`}
    >
      {children}
    </div>
  );
}
