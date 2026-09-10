# Launch backlog

Found during the pre-launch audit, deliberately deferred to after launch. One
line each, with where to pick it up.

- [ ] **Per-case OG images** — every route currently shares the same
  `app/opengraph-image.png`. A per-case version (using the case's own poster)
  would need its own `opengraph-image` route or a dynamic image generator;
  see `app/work/[slug]/page.tsx`'s `generateMetadata`.
- [ ] **Tap targets under 44px on mobile** — 14 of 24 interactive elements
  (footer nav, social links, the "Start a project" CTA, both copy buttons)
  render shorter than the recommended minimum. See `components/layout/
  Footer.tsx`, `components/sections/Hero.tsx`'s CTA, `components/sections/
  Contact.tsx`'s copy buttons.
- [ ] **`aria-live` on the copy-button state change** — clicking "Copy" in
  `components/sections/Contact.tsx` swaps the button text to "Copied" with no
  live-region announcement, so screen reader users don't hear it happened.
- [ ] **Duplicate `<meta name="robots">` on the case-page 404 state** — two
  separate robots tags render (`"noindex"` and `"noindex, follow"`) instead
  of one. Both say noindex, so it's not a functional bug — see
  `app/work/[slug]/page.tsx`'s `generateMetadata` and `app/not-found.tsx`.
- [ ] **`min-h-[100vh]` → `100dvh` in `components/sections/Hero.tsx`** — the
  classic iOS Safari risk (content behind the address bar, or a jump when it
  collapses on scroll). Not confirmed against a real device from this
  environment; `dvh` is a strict improvement with no downside elsewhere.
