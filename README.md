# Umber

Portfolio-/dienstensite voor Umber (AI creative technologist). Next.js 16
(App Router) + TypeScript + Tailwind v4 + `motion`. Geen CMS — alle content
staat in `lib/data/*.ts`.

## Aan de slag

```bash
npm install
npm run dev
```

Draait op `http://localhost:3000`.

```bash
npm run build   # productie-build
npm run lint     # ESLint
```

## Structuur

- `app/page.tsx` — homepage, rijgt alle secties uit `components/sections/`
  aan elkaar (Hero, Diensten, Work, Over, AI-lessen, Contact)
- `app/work/[slug]/page.tsx` — case-detailpagina, gegenereerd uit
  `lib/data/cases.ts`
- `components/ui/` — herbruikbare bouwstenen (Button, Eyebrow, Container,
  CaseCard, CasePlaceholderVisual, Logo, NoiseOverlay)
- `components/motion/Reveal.tsx` — scroll-in animatiewrapper, valt terug op
  een no-op bij `prefers-reduced-motion: reduce`
- `lib/data/` — alle bewerkbare content (diensten, cases, site-copy)
- `app/globals.css` — design tokens (`@theme`-blok): kleuren, fonts,
  spacing. `--color-accent` is de enige regel die je hoeft aan te passen
  om ooit van terracotta naar een andere accentkleur te wisselen.

## Wat nog placeholder is (vervang dit voor livegang)

- **Logo** — `components/ui/Logo.tsx` is een simpele "U"-placeholder.
  Vervang door het echte, aangeleverde logo (SVG aanbevolen).
- **Hero-video/poster** — `lib/data/site.ts` → `heroVideoSrc` én
  `heroPosterSrc` staan beide op `null`, dus de hero toont nu gewoon de
  merkkleur (`bg-bg`) + typografie, zonder placeholder-asset. Zet een
  videobestand in `public/video/` en vul `heroVideoSrc` in om de
  achtergrondvideo te activeren (autoplay/muted/loop, met automatische
  fallback bij `prefers-reduced-motion: reduce`); zet een pad naar een
  stilstaand beeld in `heroPosterSrc` voor een fallback-/posterafbeelding.
  Vul hier nooit een placeholder-asset met zichtbare tekst in — dat leest
  als een bug.
- **Cases** — `lib/data/cases.ts` bevat 5 cases, waarvan 4 fictief
  (`isPlaceholder: true`: Atelier Noir, Kade Koffie, Veldwaarts, Hout & Huid
  — verzonnen klantnamen, puur om de layout te tonen) en 1 echt
  (`isPlaceholder: false`: Eigen webshop — productcontent, lopend werk van
  de maker zelf). Fictieve cases krijgen automatisch een zichtbare
  "Voorbeeld"-badge (`CaseCard.tsx`, case-detailpagina) zodat ze nooit voor
  echt werk kunnen doorgaan. Zolang een case geen `afbeelding`-veld heeft,
  toont de Work-sectie hem als typografische index-regel i.p.v. een leeg
  beeldvlak; vul `afbeelding` in zodra er een echte foto/video-still is.
  `CasePlaceholderVisual` wordt nu alleen nog decoratief gebruikt (het
  vierkantje bij de hoofddienst in `Diensten.tsx`).
- **Social-links** — `lib/data/site.ts` → `socials` wijst nog naar `#`.
- **Contactformulier** — `components/sections/Contact.tsx` doet bewust
  niets met de ingevulde gegevens (`event.preventDefault()` + een
  `// TODO:`-comment). Koppel dit aan een echte verzendservice (bv. Resend,
  Web3Forms, of een eigen API-route) voordat het formulier live gebruikt
  wordt.

## Toegankelijkheid

- `prefers-reduced-motion: reduce` schakelt zowel de hero-video-autoplay
  als de scroll-reveal-animaties (`Reveal.tsx`) uit.
- Placeholder-visuals gebruiken `role="img"` + een beschrijvend
  `aria-label` dat expliciet vermeldt dat het een placeholder is.
- Focus-states zijn zichtbaar via Tailwind's `focus-visible` + de
  accentkleur.
