"use client";

import { useEffect, useState } from "react";

// Tracks which of the given section ids is currently "active" — the one
// whose element intersects the vertical center band of the viewport.
// Shared by MarginIndex (the rail) and Header (nav active-state) so
// there's one IntersectionObserver driving both instead of two
// independent ones doing the same work.
export function useActiveSection(sectionIds: string[]): string {
  const [active, setActive] = useState(sectionIds[0]);
  const key = sectionIds.join(",");

  useEffect(() => {
    const ids = key.split(",").filter(Boolean);
    if (ids.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}
