"use client";

import { motion, useReducedMotion } from "motion/react";

interface Props {
  className?: string;
}

// A horizontal line that draws itself in once, left to right, as it
// scrolls into view — used to connect the How It Works steps. Kept as
// its own tiny client component so the section around it (Diensten.tsx)
// can stay a server component; this is the only piece that needs
// motion/react's viewport tracking.
export default function ScrollLine({ className = "" }: Props) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className={`origin-left ${className}`}
      initial={shouldReduceMotion ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
