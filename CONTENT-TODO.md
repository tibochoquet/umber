# Content TODO

[ ] Hero now plays a shuffled mix of 8 AI-generated clips
    (public/video/header-mix/) instead of one fixed video — deliberate,
    not a placeholder. Raw sources in source-material/video/header-mix-source/.

Case data lives in `lib/data/case-studies/<slug>.ts`.

## Status: all 8 cases complete

- the-first-shot, music-prototype, between-real-and-made, CTRL.RUE
  (renamed from clothing-brand-commercial), music-video-chihiro,
  daily-pet-goods, magic-halloween-props, saveur-savoir — every case now
  has real content in every field, no `"TODO"` values or strings left
  anywhere in `lib/data/case-studies/`.

## Not built (P2, still your call, not started)

- **tibo-choquet-portfolio** — harvested (see HARVEST-REPORT.md), not
  built as a case. Its content (NPO 3FM internship, game sound design, a
  VR piece) is old "AV generalist" positioning, against the AI-creative-
  technologist direction you said you want.
- **showreel** — excluded per the brief itself. Video is in
  `source-material/video/showreel.mp4` if you change your mind.

## One open flag, not a content gap

- **music-video-chihiro**'s video is 40MB, still over the brief's 25MB
  target — it's a 2:47 clip, nearly 3x the length of the other three.
  Compressed as far as felt reasonable without visibly hurting quality.
  Your call whether that's fine to ship or needs more work.

## Corrections made along the way (for your awareness)

- **daily-pet-goods**: your Outcome answer revealed the webshop runs
  *alongside* the brand's bol.com presence, not instead of it — the
  original `approach` text wrongly implied a replacement. Fixed.
- **CTRL.RUE / music-video-chihiro**: your Outcome answers also contained
  real descriptive detail the original SOURCE TEXT never had (CTRL.RUE's
  streetwear/graffiti identity; Chihiro's yellow/blue memory colour
  system). Folded into `context`/`summary` since it's straight from you,
  not borrowed from anywhere else.
- **saveur-savoir**: still no personal name found behind the brand on the
  site itself, and your Outcome answer didn't name one either — `client`
  stays set to "Saveur & Savoir". Say if there's a real name to swap in.

## Services pricing — needs real figures (replaces the old hourly line)

The flat "€100/hour" line on every service is gone: hourly billing fought
the AI-speed pitch, and identical numbers on all three told buyers
nothing. Replaced with per-deliverable `priceLabel`/`priceNote` fields in
`lib/data/services.ts`, but no prices or package contents were invented:

- [ ] `primary` (AI Product Content) — `priceLabel`/`priceNote` both TODO.
      Needs something like "From €X per product set" plus what that
      includes (e.g. "10 images + 1 short video").
- [ ] `secondary` (Websites & Landing Pages) — same, both TODO.
- [x] `onRequest` (Apps, Documents & Custom AI Solutions) — "By
      arrangement" / "Scoped and quoted per project." is a real final
      value, not a placeholder: bespoke work doesn't get a pre-quoted price.

## Other open TODOs in `lib/data/site.ts`

- [ ] `contact.whatIAsk` — what you need from a lead before starting
      (scope, timeline, budget range, brand assets, etc).
- [ ] `pricing.startingAt` — a real starting price or project minimum.
      Briefly held "€100/hour, every project's different..." but reverted
      to TODO once the hourly model was scrapped above; needs a value that
      fits the per-deliverable model instead.

## Not content, but still open

- **`metadataBase`** (`app/layout.tsx`) is unset, so Next.js resolves the
  OG/Twitter image URLs against `localhost:3000` at build time. No
  confirmed production domain exists yet (a previous placeholder,
  `umber.studio`, was never a real working domain) — needs the actual
  domain once you have one.

## Ready for Phase 2 whenever you are

Content is done. Phase 2 (from the original brief) removes the
placeholder cases, wires this content model into the actual UI, and
handles the video-first template work — not started, waiting on you to
say go.
