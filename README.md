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
- `app/work/[slug]/page.tsx` — case-detailpagina (video-first template),
  gegenereerd uit `lib/data/case-studies/`. Alleen niet-draft cases krijgen
  een route; een draft-case bestaat simpelweg niet als pagina.
- `components/ui/` — herbruikbare bouwstenen (Button, Eyebrow, Container,
  CaseCard, CasePlaceholderVisual, Logo, NoiseOverlay). CasePlaceholderVisual
  is puur decoratief (het accentvierkantje in `Diensten.tsx`) — niets meer
  met case-content te maken.
- `components/motion/Reveal.tsx` — scroll-in animatiewrapper, valt terug op
  een no-op bij `prefers-reduced-motion: reduce`
- `lib/data/` — alle bewerkbare content (diensten, case-studies, site-copy)
- `lib/data/case-studies/` — één bestand per case (zie `lib/types.ts` →
  `Case`), aggregatie + helpers in `index.ts`. Die index filtert overal
  `status: "draft"` cases eruit én gooit een build-time error als een
  niet-draft case toch nog een letterlijke `"TODO"`-string bevat.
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
- **Social-links** — `lib/data/site.ts` → `socials` wijst nog naar `#`.
- **Contactformulier** — `components/sections/Contact.tsx` doet bewust
  niets met de ingevulde gegevens (`event.preventDefault()` + een
  `// TODO:`-comment). Koppel dit aan een echte verzendservice (bv. Resend,
  Web3Forms, of een eigen API-route) voordat het formulier live gebruikt
  wordt.

## Toegankelijkheid

- `prefers-reduced-motion: reduce` schakelt zowel de hero-video-autoplay
  als de scroll-reveal-animaties (`Reveal.tsx`) uit.
- Case-video's (`app/work/[slug]/page.tsx`) autoplayen nooit, gebruiken
  altijd native `controls`, en laden pas bytes (`preload="none"`) zodra de
  bezoeker zelf op play drukt.
- Focus-states zijn zichtbaar via Tailwind's `focus-visible` + de
  accentkleur.
- Bekende, bewuste afwijking: `--color-ink-faint` (labels, cijfers,
  mono-tekst) haalt maar ~3.7:1 contrast tegen `--color-bg`, onder de
  WCAG AA-norm van 4.5:1 voor normale tekst. Dat is het "laag contrast"-
  effect dat `MarginIndex.tsx` bewust gebruikt voor de sectienummering.
  Niet aangepast tijdens de content-integratie (zou de kleurtoken
  site-breed veranderen) — designbeslissing, geen bug.
