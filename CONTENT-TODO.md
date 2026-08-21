# Content TODO

Flat, prioritized. Everything here blocks a case from `status: "complete"`
or is a judgment call left for you. Case data lives in
`lib/data/case-studies/<slug>.ts`.

## P0 — resolved

- [x] **5 video files supplied** in `source-material/video/` (named
      `Eerste Prototype Af.mp4`, `_CHIHIRO_TIBO_LUNA_TESSA_HUGO_FINAL.mp4`,
      `_CTRLRUE_60s_16_9_FINAL.mp4`, `_THE_FIRST_SHOT_TRAILER.mp4`,
      `showreel.mp4`). Compressed (H.264, CRF 28, faststart) into
      `public/video/<slug>.mp4`, poster frames extracted into
      `public/assets/<slug>/poster.jpg`. `showreel.mp4` was left alone —
      still excluded per the brief.
- [x] **LinkedIn data supplied** — not `linkedin.pdf` as asked, but a full
      `Basic_LinkedInDataExport...zip` (already unzipped when I found it).
      Better, actually: `Positions.csv`, `Education.csv` and
      `Rich_Media.csv` gave exact dates. Used to fill in every remaining
      `year` — see per-case notes below and in each file's own comment.
- [x] **ffmpeg installed** — no Homebrew on this machine, so I pulled the
      `ffmpeg-static` npm package's binary into a scratch temp dir instead
      of touching this project's `package.json`. Not a project dependency,
      just a tool I used locally.

## P1 — per case

### the-first-shot (lead, **draft**)
- [x] video + poster — `public/video/the-first-shot.mp4` (22MB, compressed
      from 163MB), poster is a frame of the boot stepping onto the alien
      surface — genuinely reads as "the first shot".
- [x] year: 2026 — file dated 2026-01-08, a LinkedIn video upload 2 days
      later (Jan 10) in Rich_Media.csv confirms it.
- [ ] Outcome — still a real TODO, nothing in the source material answers
      it: *"What actually came of this — has it screened anywhere, what was
      the audience or peer reaction, what would you change now that you
      know more about AI video tools?"* This is the only thing keeping this
      case in draft.

### music-prototype (lead, **complete**)
- [x] video + poster — `public/video/music-prototype.mp4` (8.0MB,
      compressed from 85MB, well under the 25MB flag).
- [x] year: 2026 — file dated 2026-03-10, LinkedIn upload the next day
      (Mar 11) confirms it.
- [x] Outcome — already real (user-testing feedback from the brief).
- **Now fully complete**, nothing left open.

### between-real-and-made (lead, **complete**)
- [x] Fully sourced from the live site, including the real "Bewijs van
      Concept" numbers (12 participants, 100%, 5 profiles, 40+ prompts).
      Poster + 4 gallery stills pulled from `/tool/` on the site.
- [ ] Optional: the site doesn't expose the actual 2:40 film as a static
      file anywhere I could find — likely loaded client-side. `liveUrl`
      covers watching it; say if you want the raw file added later too.
- [ ] The 147-page process PDF (`EXPLORATIE_BETWEENREALANDMADE.pdf`) is
      linked but not read in full — just noted as existing.

### clothing-brand-commercial → **retitled to CTRL.RUE** (supporting, **draft**)
- [x] video + poster — `public/video/clothing-brand-commercial.mp4` (22MB,
      compressed from 145MB).
- [x] **Title resolved**: the video you supplied is itself named
      `_CTRLRUE_60s_16_9_FINAL.mp4` — that's a fact about the file you gave
      me, not a fact borrowed from the old portfolio site, so this time it
      counted as real source material. Case title is now "CTRL.RUE".
- [x] year: 2025 — file dated 2025-12-04, LinkedIn upload 5 days later
      (Dec 9) confirms it.
- [ ] Outcome — still a real TODO: *"What actually came of this — grade,
      screening, what worked or didn't in the final cut, what you'd change
      about the sound or grade with hindsight?"* Only thing keeping this
      one in draft.

### music-video-chihiro (supporting, **draft**)
- [x] video + poster — `public/video/music-video-chihiro.mp4` (40MB,
      compressed from 202MB). Still **over the 25MB flag** — it's a 2:47
      clip, nearly 3x the length of the others, and pushing the compression
      further starts costing visible quality. Flagging rather than
      degrading further; your call on whether 40MB is acceptable to ship.
- [x] year: 2025 — file dated 2025-10-30, LinkedIn upload 3 days later
      (Nov 2) confirms it.
- [ ] Outcome — still a real TODO: *"What came of this — grade, screening,
      audience reaction, what the edit or sound design would look like with
      more time?"* Only thing keeping this one in draft.

### daily-pet-goods (supporting, **complete**)
- [x] year: 2026 — `Positions.csv` lists "Daily Lifegoods, Small Business
      Owner ... Started On: Mar 2026".
- [ ] Outcome — still a real TODO: *"What actually came of this — traffic,
      first sales, customer feedback, what you'd build differently now?"*
      (Doesn't block `status`, this case's completeness was never gated on
      video the way the film cases were.)

### magic-halloween-props (supporting, **complete**)
- [ ] year — no LinkedIn position or other date evidence found for this
      client project specifically. Still `"TODO"`.
- [ ] Outcome — still a real TODO: *"What actually came of this — traffic,
      orders, client feedback, what you'd build differently now?"*

### saveur-savoir (supporting, **complete**)
- [ ] year — same as above, no date evidence found. Still `"TODO"`.
- [ ] Outcome — still a real TODO: *"What actually came of this — traffic,
      orders, client feedback, what you'd build differently now?"*
- [ ] No personal name found behind the "Saveur & Savoir" brand — `client`
      is set to the brand name itself.

## P2 — judgment calls, not started without your say-so

- [ ] **tibo-choquet-portfolio** — harvested, not built as a case. Its
      content (NPO 3FM internship, game sound design, a VR piece) is old
      "AV generalist" positioning, which cuts against the AI-creative-
      technologist direction you said you want. Say the word if you want it
      in anyway.
- [ ] **showreel** — excluded per the brief itself. Video is now in
      `source-material/video/showreel.mp4` if you change your mind.

## What's actually left before every case can go live

Two Outcome questions (`the-first-shot`, `CTRL.RUE`, `music-video-chihiro`
— three, not two) and two missing years (`magic-halloween-props`,
`saveur-savoir`). Everything else that was blocking is resolved.
