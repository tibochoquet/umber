import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  wide?: boolean;
  className?: string;
}

export default function Container({ children, wide = false, className = "" }: Props) {
  return (
    <div
      className={`mx-auto w-full px-6 sm:px-8 lg:px-12 ${wide ? "max-w-7xl" : "max-w-5xl"} ${className}`}
    >
      {children}
    </div>
  );
}
