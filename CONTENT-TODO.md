# Content TODO

Flat, prioritized. Everything here blocks a case from `status: "complete"`
or is a judgment call left for you. Case data lives in
`lib/data/case-studies/<slug>.ts`.

## P0 — the actual blocker

- [ ] **Supply the 5 video files** in `source-material/video/`: `the-first-shot.mp4`,
      `music-prototype.mp4`, `commercial.mp4`, `music-video-chihiro.mp4`, and
      `showreel.mp4` if you're keeping it. None were present — I could not
      start this task's prerequisite step, so all 4 film cases below are
      `status: "draft"` and have no `video`/real `poster`.
- [ ] **Supply `source-material/linkedin.pdf`** (or confirm you don't have
      one) — needed for real `year` values. Every case currently has
      `year: "TODO"` except Between Real and Made (2026, confirmed on the
      site itself).
- [ ] **Install ffmpeg** on this machine (`ffmpeg not found`) — needed once
      videos arrive, to extract poster frames and report duration/resolution/
      file size per video, as the brief requires.

## P1 — per case

### the-first-shot (lead, draft)
- [ ] video + poster (blocked on P0)
- [ ] year (blocked on P0)
- [ ] Outcome — no outcome content exists anywhere in the source text. TODO
      question written into `body.outcome`: *"What actually came of this —
      has it screened anywhere, what was the audience or peer reaction, what
      would you change now that you know more about AI video tools?"*

### music-prototype (lead, draft)
- [ ] video + poster (blocked on P0)
- [ ] year (blocked on P0)
- [x] Outcome — already real, sourced from the brief's user-testing feedback.
      Nothing to write here, just needs the video to stop being `draft`.

### between-real-and-made (lead, **complete**)
- [x] Fully sourced from the live site, including the real "Bewijs van
      Concept" numbers (12 participants, 100%, 5 profiles, 40+ prompts —
      found in the site's own JS bundle, not on the animated-counter's
      pre-render "0"). Poster + 4 gallery stills pulled from `/tool/` on the
      site and optimized into `public/assets/between-real-and-made/`.
- [ ] Optional: the site doesn't expose the actual 2:40 film as a static
      video URL anywhere I could find (likely loaded client-side). If you
      want the actual film file for this case too, that's a 6th video to
      add to `source-material/video/` — not required, `liveUrl` covers it.
- [ ] The site links to a 147-page process PDF
      (`EXPLORATIE_BETWEENREALANDMADE.pdf`) — not read in full, just noted
      as existing. Say if you want more pulled from it.

### clothing-brand-commercial (supporting, draft)
- [ ] video + poster (blocked on P0)
- [ ] year (blocked on P0)
- [ ] Outcome — no outcome content in the source text. TODO question
      written into `body.outcome`: *"What actually came of this — grade,
      screening, what worked or didn't in the final cut, what you'd change
      about the sound or grade with hindsight?"*
- [ ] **Possible real title found**: the older Webflow portfolio
      (`tibo-choquet-portfolio.webflow.io`) lists a "CTRL.RUE — concept
      commercial for a fictional clothing brand, exploring the full process
      from creative development to post-production" — this matches this
      case closely enough that it's very likely the same project. I did
      **not** merge this into the case, per the brief's own rule that the
      SOURCE TEXT block is the only factual source for the film cases.
      Confirm and I'll add `title: "CTRL.RUE"`.

### music-video-chihiro (supporting, draft)
- [ ] video + poster (blocked on P0)
- [ ] year (blocked on P0)
- [ ] Outcome — no outcome content in the source text. TODO question
      written into `body.outcome`: *"What came of this — grade, screening,
      audience reaction, what the edit or sound design would look like with
      more time?"*

### daily-pet-goods (supporting, **complete**)
- [ ] year (blocked on P0)
- [ ] Outcome — TODO question written into `body.outcome`: *"What actually
      came of this — traffic, first sales, customer feedback, what you'd
      build differently now?"*
- [x] Poster pulled directly from the live site, everything else sourced
      from firsthand build knowledge of this project.

### magic-halloween-props (supporting, **complete**)
- [ ] year (blocked on P0)
- [ ] Outcome — TODO question written into `body.outcome`: *"What actually
      came of this — traffic, orders, client feedback, what you'd build
      differently now?"*
- [x] Client confirmed from the site's own /about page: All Season Toys
      (Slegers import vof), KvK 64942708.

### saveur-savoir (supporting, **complete**)
- [ ] year (blocked on P0)
- [ ] Outcome — TODO question written into `body.outcome`: *"What actually
      came of this — traffic, orders, client feedback, what you'd build
      differently now?"*
- [ ] No personal name found behind the "Saveur & Savoir" brand on the site
      (contact/terms pages are generic Shopify boilerplate) — `client` is
      set to the brand name itself. Tell me if there's a real name to use
      instead.

## P2 — judgment calls, not started without your say-so

- [ ] **tibo-choquet-portfolio** — harvested successfully (secured before
      the staging URL disappears; the `.design.webflow.com` link you gave
      was a private, empty Designer stub — I found and used the real
      published one at `tibo-choquet-portfolio.webflow.io` instead, noted
      in HARVEST-REPORT.md). I did **not** build this as a shipping case.
      Its content — NPO 3FM internship, game sound design, a VR experience,
      general AV/sound-design work — is exactly the "AV generalist"
      positioning your own closing note says you want to move away from.
      Building it as a Work entry on the new site would work against that.
      Say the word if you want it in anyway, as a supporting case.
- [ ] **showreel** — excluded per the brief itself. Not built.

## Reminder: what "Outcome" TODOs actually need

Every draft-outcome above is a placeholder question, not filled-in content.
These are the ones worth answering first — they're the part a client or
collaborator actually wants to know, and none of the source LinkedIn posts
contained it.
