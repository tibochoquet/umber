# Harvest Report

What each source yielded, what failed, what still needs manual attention.
Raw output lives in `source-material/harvest/<slug>/`. Method used per site:
probe with curl first (per the brief), fall back to a real crawl since none
of these needed JS rendering — curl got full server-rendered HTML on all 5.

## betweenrealandmade.nl

- **Method**: crawl (no sitemap.xml). Only 1 real HTML page — this is a
  single, long scrolling page, plus a link to a 147-page PDF process
  document (`EXPLORATIE_BETWEENREALANDMADE.pdf`), which I do **not** try to
  parse as HTML (that bug is fixed in `harvest.py`, see below).
- **Yield**: 7.8k chars of real text, 247 images (240 from the page + 7
  fetched by name once I found their paths in the JS bundle).
- **Notable**: the "Bewijs van Concept" stat block renders as `0` in static
  HTML (animated counters). The real values — 12 participants, 100%, 5
  profiles, 40+ prompts — are hardcoded in the page's own JS bundle
  (`page-e87563740bd9ea47.js`), so I pulled them from there. Still a fact
  from the site, not invented.
- **Assets used**: `filmcover.jpg` and `scene1–4.jpg` found by guessing
  their path from a JS bundle reference (`/tool/magnific_...png` naming
  convention led me to check for plain `/tool/<name>.jpg` files too — it
  worked). Optimized into `public/assets/between-real-and-made/`.
- **Not pulled**: the actual 2:40 film — no `<video>` tag, no mp4/webm
  reference anywhere in the HTML or the page JS bundle I checked. Likely
  loaded some other way I didn't chase down. `liveUrl` covers it for now.

## saveursavoir.nl

- **Method**: crawl, 40 pages (mostly webshop product pages).
- **Yield**: 41 images, 4 skipped (too small). Text extraction has a known
  encoding bug on this source (see "harvest.py bugs" below) — visible as
  mojibake (`CrÃ¨me` instead of `Crème`) on several product pages. Didn't
  block understanding the content, but don't quote the raw `.md` files
  verbatim without fixing this first.
- **Notable**: runs on Shopify (explicit in the cookie policy and terms).
  No personal name found behind the "Saveur & Savoir" brand.
- **Poster**: a stuffed-tomatoes recipe photo, picked manually from the
  larger images in the set — optimized into `public/assets/saveur-savoir/`.

## daily-pet-goods.vercel.app

- **Method**: crawl. This one ran **much** slower than the other three —
  312 images across 20 pages, ~79MB, and I killed it after several minutes
  once the case itself no longer needed it (poster fetched directly by
  known path instead). Raw partial harvest is still in
  `source-material/harvest/daily-pet-goods/` if you want more from it later
  — mostly product photography, could seed a gallery for this case.
- **Case content**: not sourced from the harvest at all — written from
  direct, firsthand knowledge of this project (I built and maintain it in a
  related work session). Poster fetched directly:
  `/assets/images/heromain.jpeg` on the live site.

## magic-halloween-props.vercel.app

- **Method**: crawl, 24 pages (store + 8 product pages + category filters).
- **Yield**: 73 images, 12 skipped.
- **Notable**: real client confirmed on the site's own /about page — All
  Season Toys (Slegers import vof), KvK 64942708, Nederweert.
- **Poster**: a hero-style "Terror Clown" animatronic shot, the largest/
  highest-quality image in the set — optimized into
  `public/assets/magic-halloween-props/`.

## tibo-choquet-portfolio

- **You gave**: `tibo-choquet-portfolio.design.webflow.com` — this is
  Webflow's private Designer preview domain, not a published site. It
  returned an 883-byte stub with an empty `<body>` (og:meta only, no
  content, no auth possible from here).
- **What I did**: found and used the actual published site instead, at
  `tibo-choquet-portfolio.webflow.io` (standard Webflow publish-domain
  pattern). That one returned full content — harvested successfully, 2
  pages (home + "pillars-of-society"), 80 images. Secured before it can
  disappear, as asked.
- **Not built as a case** — see CONTENT-TODO.md P2. Its content (NPO 3FM
  internship, game sound design, a VR piece, general AV work) is old "AV
  generalist" positioning, which conflicts with your stated goal for this
  site. Left as harvested reference material only, pending your call.
- **Cross-reference find**: this portfolio names a project "CTRL.RUE — a
  concept commercial for a fictional clothing brand, exploring the full
  process from creative development to post-production" — almost certainly
  the same project as `clothing-brand-commercial`. Not merged into that
  case (source-text-only rule for the film cases), flagged in
  CONTENT-TODO.md for you to confirm.

## Video files + LinkedIn data (supplied after this report was first written)

- **5 videos** landed in `source-material/video/` under their own original
  names, not the `<slug>.mp4` names from the brief. Mapped by content:
  `Eerste Prototype Af.mp4` → music-prototype, `_CTRLRUE_60s_16_9_FINAL.mp4`
  → clothing-brand-commercial (and confirmed its real title, see
  CONTENT-TODO.md), `_THE_FIRST_SHOT_TRAILER.mp4` → the-first-shot,
  `_CHIHIRO_TIBO_LUNA_TESSA_HUGO_FINAL.mp4` → music-video-chihiro,
  `showreel.mp4` → left alone, still excluded.
- All 5 originals were 1920x1080 H.264 masters at 9.5–20 Mbps, 85–212MB —
  far past the brief's 25MB flag. Compressed each (H.264, CRF 28,
  `+faststart`, AAC 128k audio) into `public/video/<slug>.mp4`:
  - the-first-shot: 72.5s, 163MB → **22MB**
  - music-prototype: 71.8s, 85MB → **8.0MB**
  - CTRL.RUE: 60.1s, 145MB → **22MB**
  - music-video-chihiro: 167.5s (2:47), 202MB → **40MB** — still over the
    25MB flag, it's just a much longer clip than the other three; flagged
    rather than pushed to a quality level that starts looking compressed.
  - showreel: 55.4s, 131MB — left uncompressed and unused, per the brief.
- Poster frames extracted with ffmpeg's `thumbnail` filter (picks a
  representative frame automatically rather than a blind fixed timestamp —
  a fixed-timestamp guess on the-first-shot landed on a pure black frame
  the first time).
- **LinkedIn data**: you supplied a `Basic_LinkedInDataExport...zip`
  (already extracted), not a `linkedin.pdf`. `Positions.csv` gave a real
  start date for the Daily Pet Goods business; `Rich_Media.csv`'s "you
  uploaded a video on [date]" entries independently confirmed every video
  file's modification-date-based year, within a few days each time.

## Tooling notes

- No `cwebp`, `imagemagick`, or `brew` on this machine. Installed
  `requests`, `beautifulsoup4`, `lxml` and `pillow-avif-plugin` via pip to
  do the harvest and image optimization (Pillow itself was already
  present). `ffmpeg` wasn't available either — pulled the `ffmpeg-static`
  npm package's binary into a scratch temp dir instead of installing
  anything system-wide or touching this project's `package.json`.
- `source-material/harvest.py` — the harvester. One real bug found and
  fixed mid-run: it initially tried to HTML-parse the PDF linked from
  betweenrealandmade.nl as if it were a page, producing a 137MB garbage
  `.md` file. Fixed by checking `content-type` before treating a response
  as HTML; the bad file was deleted.
- `source-material/optimize.py` — takes one source image, writes a
  near-original-quality canonical JPG into `public/assets/<slug>/` (what
  the site will actually serve via next/image's own on-demand resizing),
  plus explicit webp+avif at 640/1280/1920 into
  `source-material/harvest/<slug>/optimized/`, as the brief asked for.
- `source-material/` is git-ignored — it's scratch/working material (raw
  scrapes, the two scripts), not a shipped asset. The processed images that
  matter are already copied into `public/assets/`.
