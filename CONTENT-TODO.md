# Content TODO

[ ] Hero now plays a shuffled mix of 8 AI-generated clips
    (public/video/header-mix/) instead of one fixed video — deliberate,
    not a placeholder. Raw sources in source-material/video/header-mix-source/.

Case data lives in `lib/data/case-studies/<slug>.ts`.

## Status: 6 cases published, 2 drafted

- the-first-shot, music-prototype, between-real-and-made, daily-pet-goods,
  magic-halloween-props, saveur-savoir — published, every field has real
  content, no `"TODO"` values or strings left anywhere in
  `lib/data/case-studies/`.
- **CTRL.RUE** (clothing-brand-commercial) and **music-video-chihiro** —
  set back to `status: "draft"` at your request: neither is AI-generated
  work, and the site's positioning is specifically AI creative
  technologist. Content is untouched and intact in their files, just not
  rendered anywhere (marquee, grid, or their own case pages all 404) —
  flip `status` back to `"complete"` if you want them live again.

## Not built (P2, still your call, not started)

- **tibo-choquet-portfolio** — harvested (see HARVEST-REPORT.md), not
  built as a case. Its content (NPO 3FM internship, game sound design, a
  VR piece) is old "AV generalist" positioning, against the AI-creative-
  technologist direction you said you want.
- **showreel** — excluded per the brief itself. Video is in
  `source-material/video/showreel.mp4` if you change your mind.

## One open flag, not a content gap (dormant while drafted)

- **music-video-chihiro**'s video is 40MB, still over the brief's 25MB
  target — it's a 2:47 clip, nearly 3x the length of the other three.
  Compressed as far as felt reasonable without visibly hurting quality.
  Moot while the case is drafted; worth another look if it goes back live.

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

## Status: zero open TODOs

Everything below was open in a prior pass and is now resolved with real
values from you:

- **Services pricing** (`lib/data/services.ts`) — flat "€100/hour" on
  every service replaced with per-deliverable `priceLabel`/`priceNote`:
  AI Product Content "From €600 per product set", Websites & Landing
  Pages "From €1,200 per landing page", Apps/Documents/Custom AI
  Solutions "By arrangement". A standalone "All prices excluding VAT"
  note now sits under the price column in `Diensten.tsx`.
- **`contact.whatIAsk`** (`lib/data/site.ts`) — real intake copy, rendered
  as body text directly under the email address in `Contact.tsx` rather
  than in the small mono-label grid it used to sit in.
- **`pricing.startingAt`** — deleted, field and all. A page-level minimum
  on top of three per-service prices was duplicate information that would
  drift out of sync with them.
- **`metadataBase`** (`app/layout.tsx`) — set to `https://umber.studio`.
  Confirmed it actually resolves (real A record, live nameservers) before
  setting it, though DNS reachability doesn't guarantee the production
  deployment is what's currently served there — worth a spot-check once
  it's live.

If you add new content areas, add them back here as they come up.

## Ready for Phase 2 whenever you are

Content is done. Phase 2 (from the original brief) removes the
placeholder cases, wires this content model into the actual UI, and
handles the video-first template work — not started, waiting on you to
say go.
