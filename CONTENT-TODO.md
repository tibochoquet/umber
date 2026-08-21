# Content TODO

Flat, prioritized. Case data lives in `lib/data/case-studies/<slug>.ts`.

## Status overview

- **Complete**: the-first-shot, music-prototype, between-real-and-made,
  CTRL.RUE (renamed from clothing-brand-commercial), music-video-chihiro
- **Draft**, waiting on an Outcome answer only: daily-pet-goods,
  magic-halloween-props, saveur-savoir
- **Not built** (P2, your call): tibo-choquet-portfolio, showreel

## Resolved this round

- [x] The 3 remaining film-case Outcomes, written by you. Also revealed
      real descriptive detail the original SOURCE TEXT didn't have —
      folded into `context`/`summary` where it clearly helps (CTRL.RUE:
      streetwear/graffiti identity; Chihiro: the yellow/blue memory colour
      system). All three moved to `status: "complete"`.
- [x] Years for magic-halloween-props and saveur-savoir: both 2026.
- [x] **Bug fixed**: daily-pet-goods, magic-halloween-props and
      saveur-savoir were marked `status: "complete"` while still holding a
      literal `"TODO: ..."` string in `body.outcome`. That's exactly what
      Phase 2's build guard is supposed to catch and fail loudly on — I'd
      only been applying the "TODO in body → draft" rule to the film
      cases, not consistently. Fixed: all three are now `status: "draft"`
      until their Outcome is real.

## What's left

### daily-pet-goods (draft)
- [ ] Outcome: *"What actually came of this — traffic, first sales,
      customer feedback, what you'd build differently now?"*

### magic-halloween-props (draft)
- [ ] Outcome: *"What actually came of this — traffic, orders, client
      feedback, what you'd build differently now?"*

### saveur-savoir (draft)
- [ ] Outcome: *"What actually came of this — traffic, orders, client
      feedback, what you'd build differently now?"*
- [ ] Still no personal name found behind the brand — `client` is set to
      "Saveur & Savoir" itself. Say if there's a real name to use instead.

### music-video-chihiro (complete, one flag remains)
- [ ] Video is 40MB, still over the brief's 25MB flag — it's a 2:47 clip,
      nearly 3x the length of the other three. Compressed as far as felt
      reasonable without visibly hurting quality. Your call whether that's
      fine to ship or needs more work.

## P2 — judgment calls, still not started without your say-so

- [ ] **tibo-choquet-portfolio** — harvested, not built as a case. Its
      content (NPO 3FM internship, game sound design, a VR piece) is old
      "AV generalist" positioning, against the AI-creative-technologist
      direction you said you want.
- [ ] **showreel** — excluded per the brief itself. Video is in
      `source-material/video/showreel.mp4` if you change your mind.

## Reference: what's already resolved (for context, not action)

- All 5 video files processed, compressed, posters extracted — see
  HARVEST-REPORT.md.
- All years resolved (file dates cross-checked against LinkedIn Rich_Media
  upload timestamps, or LinkedIn Positions.csv for daily-pet-goods).
- CTRL.RUE title confirmed from the filename you supplied.
