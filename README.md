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

- Alle pagina's staan onder `app/[lang]/`. Zie "Twee talen" hieronder:
  Nederlands draait op de kale paden, Engels op `/en/...`.
- `app/[lang]/page.tsx` — homepage, rijgt alle secties uit
  `components/sections/` aan elkaar (Hero, Diensten, Work, Over, AI-lessen,
  Contact)
- `app/[lang]/work/[slug]/page.tsx` — case-detailpagina (video-first
  template), gegenereerd uit `lib/data/case-studies/`. Alleen niet-draft
  cases krijgen een route; een draft-case bestaat simpelweg niet als pagina.
- `app/[lang]/bol/page.tsx` — landingspagina voor verkopers op bol. Staat
  bewust niet in de navigatie; zie "De bol-pagina" hieronder.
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

## Twee talen

Nederlands is de hoofdtaal en staat op de kale paden (`/shop`), Engels zit
onder een voorvoegsel (`/en/shop`). Dat is een bewuste keuze: de winkel
verkoopt een Nederlandstalig boek en die links staan al in verstuurde
mails. Was Nederlands naar `/nl/...` verhuisd, dan had elke bestaande link
een omleiding nodig gehad.

**Hoe het werkt.** Alle routes staan onder `app/[lang]/`, en `proxy.ts`
(in Next 16 heet middleware zo) herschrijft een kaal pad intern naar
`/nl/...` zonder dat de bezoeker dat in de balk ziet. `/nl/...` zelf stuurt
permanent terug naar het kale pad, zodat geen pagina op twee URL's staat.
De root-layout staat onder `app/[lang]/layout.tsx`, zodat `<html lang>`
echt meeschakelt; `app/` heeft daardoor geen eigen `layout.tsx` meer.

**Waar de tekst staat.** Per taal, naast elkaar:

| Wat | Bestand |
| --- | --- |
| Navigatie, knoppen, vaste kopjes | `lib/data/ui.ts` |
| Alles van de winkel | `lib/data/ui-shop.ts` |
| Homepage-copy (hero, over, contact) | `lib/data/site.ts` |
| Diensten en processtappen | `lib/data/services.ts`, `lib/data/process.ts` |
| De 24 studies | Engels in `lib/data/studies.ts` (gegenereerd), Nederlands in `lib/data/studies.nl.ts` |
| De cases | Engels in `lib/data/case-studies/`, Nederlands in `lib/data/case-studies/nl.ts` |
| Het boek | Nederlands in `content/products.ts`, Engels in `content/products.en.ts` |

Voor studies, cases en het boek ligt de vertaling als een laag over de
bron heen (`*-i18n.ts`). Ontbreekt er een stuk, dan blijft de brontaal
staan in plaats van dat er een gat valt. Dat maakt het veilig om
`scripts/build-studies.mjs` opnieuw te draaien: nieuwe Engelse tekst
verschijnt gewoon, en kan daarna vertaald worden.

**Wat alleen Nederlands is.** `/privacy` en `/voorwaarden` — een vertaalde
versie naast een Nederlandse maakt onduidelijk welke geldt, dus `/en/...`
stuurt daar door naar het kale pad en op de Engelse kant staat in de voet
dat de Nederlandse tekst de geldende is. `/bol` idem: dat is een
Nederlandse en Belgische markt.

**De taalknop** staat rechts in de kop en gaat naar dezelfde pagina in de
andere taal. De zichtbare tekst is "NL" of "EN" en de uitleg staat erachter
als `sr-only`; als `aria-label` zou die de zichtbare tekst vervangen en dan
klopt de toegankelijke naam niet meer met wat er staat (WCAG 2.5.3).

**Een nieuwe pagina toevoegen:** zet hem onder `app/[lang]/`, lees `lang`
uit `params`, haal je tekst uit een `Record<Locale, ...>` en zet
`alternates: localeAlternates(lang, "/pad")` in de metadata. Die helper
schrijft de canonical en de hreflang-verwijzingen. Voeg het pad daarna toe
aan `app/sitemap.ts`.

## De bol-pagina

`/bol` is een landingspagina voor verkopers op bol, bedoeld om per mail te
versturen. Hij staat niet in de navigatie en bestaat alleen in het
Nederlands.

De pagina is licht terwijl de rest van de site donker is. Dat is geen
uitzondering die daar bedacht is: hij draait op dezelfde `--color-shop-*`
tokens als de winkel, die al op contrast zijn nagemeten, en gebruikt
dezelfde band-klassen (`shop-band-cool/warm/deep`) als de boekpagina.
Productbeelden op een witte achtergrond vallen daar beter op.

De beelden staan in `public/bol/` (de set in `public/bol/set/`), omgezet
naar webp op kwaliteit 82 — van 3,2 MB naar 1,5 MB. De twee hero-beelden
laden met `priority`, de rest lazy. Het raster is vier kolommen vanaf
640 px met de hoofdfoto over 2×2, en twee kolommen daaronder.

Alle cijfers op de pagina (358 bestellingen, 383 verkocht, €14.600 omzet
over 1 september tot en met 3 december 2026) en de prijzen (€149 en €599,
exclusief btw) komen uit de aangeleverde referentie en zijn niet berekend
of afgerond.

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

---

# De shop

Eén digitaal product: het boek *Gewoon beginnen met AI*. De opzet is
uitbreidbaar — een tweede boek is een extra object in
`content/products.ts` en verder niets.

## Hoe het in elkaar zit

| Onderdeel | Waar |
| --- | --- |
| Product, prijs, actie, teksten | `content/products.ts` |
| Prijslogica (één bron, server-side) | `lib/shop/pricing.ts` |
| Checkout, webhook, download, nieuwe link | `app/api/…` |
| Privé-opslag en bestel-logboek | `lib/shop/storage.ts` |
| Pagina's | `app/shop/…` |
| Blok op de homepage | `components/sections/BookFeature.tsx` |

**De prijs wordt altijd op de server bepaald.** De browser stuurt alleen
een slug; `/api/checkout` zoekt het bedrag op het moment van afrekenen
op. Een prijs die uit de browser komt wordt nooit gelezen. De
Black Friday-actie loopt van vrijdag 27 t/m maandag 30 november
(Europe/Amsterdam) en springt daarna vanzelf terug naar € 19,95 — zonder
deploy.

**Het boek staat nooit in de repo en nooit in `/public`.** Het ligt in
een privé Vercel Blob-store en wordt door `/api/download/[token]` naar de
koper gestreamd. Er bestaat geen publieke URL van het bestand. Alleen de
acht gerenderde voorbeeldpagina's en de gratis 17-pagina's-PDF staan in
`/public`.

**Leveren gebeurt alleen via de webhook,** na controle van de
handtekening, en precies één keer per bestelling: het logboekregel in
Blob wordt geschreven vóór de mail en gecontroleerd vóór het versturen,
zodat Stripe's herhaalpogingen niemand twee keer een boek sturen.

## Scripts

```bash
# Tekst uit de PDF halen (alle feiten op de pagina's komen hiervandaan)
node scripts/book/extract-text.mjs private/book/gewoon-beginnen-met-ai.pdf uit.txt

# De 8 voorbeeldpagina's opnieuw renderen
node scripts/book/render-pages.mjs private/book/gewoon-beginnen-met-ai.pdf public/shop/boek

# De gratis voorbeeld-PDF (pagina 1 t/m 17) opnieuw maken
node scripts/book/make-sample.mjs private/book/gewoon-beginnen-met-ai.pdf \
  public/shop/gewoon-beginnen-met-ai-voorbeeld.pdf

# Het boek naar de privé-opslag uploaden (eenmalig, en bij elke nieuwe versie)
node --env-file=.env.local scripts/shop/upload-book.mjs \
  private/book/gewoon-beginnen-met-ai.pdf boeken/gewoon-beginnen-met-ai.pdf

# Een hele testaankoop: betalen, webhook, download
node --env-file=.env.local scripts/shop/testkoop.mjs

# Het Umber-logo voor de afrekenpagina opnieuw renderen
node scripts/shop/make-logo.mjs

# Stripe afmaken: webhook aanmaken en de signing secret tonen
node --env-file=.env.local scripts/shop/setup-stripe.mjs

# Resend afmaken: domein registreren en de DNS-records tonen
node --env-file=.env.local scripts/shop/setup-resend.mjs

# Controles (server moet net opnieuw gestart zijn: de rate limiter onthoudt)
node --env-file=.env.local scripts/shop/check.mjs
node scripts/shop/a11y.mjs
node scripts/shop/lighthouse.mjs http://localhost:3001/shop/gewoon-beginnen-met-ai
```

## Wat al is ingesteld

Dit is op 19 november 2026 vanaf de CLI gedaan; je hoeft er niets meer aan te doen.

| Wat | Waar | Stand |
| --- | --- | --- |
| Blob-store `umber-shop` (private, regio iad1) | Vercel → Storage | gemaakt en aan het project `umber` gekoppeld |
| `BLOB_READ_WRITE_TOKEN` | Production, Preview, Development | gezet |
| `DOWNLOAD_SECRET` | Production, Preview, Development | gezet als *sensitive*, 48 willekeurige bytes |
| `SHOP_MAIL_FROM` | Production, Preview, Development | `Umber <boeken@umberstudio.nl>` |
| `SHOP_OWNER_EMAIL` | Production, Preview, Development | `tibo@umberstudio.nl` |
| Het boek | blob-key `boeken/gewoon-beginnen-met-ai.pdf` | geüpload, 8.656.813 bytes, privé — de blob-URL zelf geeft 403 |
| `STRIPE_SECRET_KEY` | Preview, Development | testsleutel, *sensitive* — bewust niet live, zodat proberen nooit geld kost |
| `STRIPE_SECRET_KEY` | Production | **live**sleutel, *sensitive* — een afrekensessie komt terug als `cs_live_…` |
| `STRIPE_WEBHOOK_SECRET` | Production | de live-sleutel van het live endpoint, *sensitive* |
| `STRIPE_WEBHOOK_SECRET` | Preview, Development | testsleutel, *sensitive* |
| `RESEND_API_KEY` | Production, Preview, Development | gezet als *sensitive* |
| Stripe-webhook (test) | `we_1UdVJs82FwgME8uz3Hg7dTh6` | testmodus, `https://umberstudio.nl/api/stripe/webhook`, alleen `checkout.session.completed` |
| Stripe-webhook (live) | `we_1UdbQG82FwgME8uzdAzxkQnm` | live-modus, zelfde URL, alleen `checkout.session.completed`; productie accepteert die handtekening en weigert elke andere |
| Umber-logo op de afrekenpagina | `public/shop/umber-lockup.png` | wordt per sessie meegegeven als URL, gelijk in test- en live-modus |
| Maildomein | Resend, `umberstudio.nl` | geverifieerd (DKIM-TXT + twee CNAME's), verzenden staat aan |

## Wat er nog van jou nodig is

### 1. Het Stripe-account blijft gedeeld

De sleutel hoort bij het account **Daily Pet Goods**
(`acct_1U91Yr82FwgME8uz`), en dat blijft zo. De afrekenpagina van *deze*
shop is per bestelling aangekleed als Umber — eigen logo, de cremekleur
en de donkerblauwe knop van de shop-pagina's, en Inter als letter. De
afrekenpagina van Daily Pet Goods verandert daar niets van: dit staat op
de sessie, niet op het account.

Wat er níét mee verandert: de bon van Stripe, de tenaamstelling op het
bankafschrift en de administratie blijven Daily Pet Goods. Dat kan
alleen met een eigen Stripe-account.

Het logo is geen los ontwerp maar wordt gelezen uit
`components/ui/LogoLockupHorizontal.tsx`, zodat het niet kan afwijken
van de site. Verandert het logo, draai dan:

```bash
node scripts/shop/make-logo.mjs
```

Dat schrijft `public/shop/umber-lockup.png`, en die URL geeft de
afrekensessie aan Stripe mee. Bewust een URL en geen geüpload bestand:
bestands-id's werken niet in beide Stripe-modussen, dus dat had bij
elke overstap opnieuw gemoeten — en erger, een verouderd id laat het
afrekenen vastlopen. Een verkoop mag nooit op een logo stuklopen.

### 2. Wat beide winkels op dit account van elkaar merken

Stripe stuurt een webhook-endpoint **alle** gebeurtenissen van het
account, niet alleen die van de site waar het endpoint bij hoort. Op
`acct_1U91Yr82FwgME8uz` staan er twee:

| Endpoint | Van |
| --- | --- |
| `we_1UdbQG82FwgME8uzdAzxkQnm` → `umberstudio.nl/api/stripe/webhook` | deze shop |
| `we_1UAoCw82FwgME8uzBt57Qu6g` → `dailypetgoods.nl/api/webhooks/stripe` | Daily Pet Goods, sinds 1 september 2026 |

Allebei zijn ze geabonneerd op `checkout.session.completed`. Elke
boekverkoop komt dus óók binnen bij Daily Pet Goods, en elke
pakketbestelling óók hier. Beide kanten moeten daarom herkennen wat niet
van hen is:

- **Hier** gebeurde dat al: de webhook levert alleen op `productSlug` uit
  de metadata, en die zet alleen `app/api/checkout/route.ts` van deze
  shop. Een sessie van Daily Pet Goods heeft hem niet en wordt
  overgeslagen. Die wordt nu als gewone informatie gelogd in plaats van
  als fout — het is geen fout, het is de andere winkel.
- **Daar** gebeurde dat niet. De webhook van Daily Pet Goods handelde
  elke betaalde sessie op het account af. Een boekkoper zou daar een
  bestelbevestiging van Daily Pet Goods bij krijgen, met verzendtekst en
  14 dagen bedenktijd, en er zou een order zonder adres in de
  verzendlijst zijn gekomen. Dat is gerepareerd in
  `app/api/webhooks/stripe/route.ts` van dát project: geen `orderRef` op
  de sessie betekent "niet van ons".

Wat er met één account níét te scheiden is: de bon van Stripe, de
tenaamstelling op het bankafschrift en de administratie blijven Daily
Pet Goods. Alleen een eigen Stripe-account verandert dat.

### 3. Teksten om na te lopen

- **"Wie dit boek maakte"** (`app/shop/[slug]/page.tsx`, sectie 10) —
  geschreven op alleen de feiten die je gaf: Tibo, Umber Studio, werkt
  dagelijks met AI voor video, websites en foto's, maakte de gids omdat
  uitleg voor beginners onnodig ingewikkeld is. Er is geen ervaring,
  geen aantal jaren en geen cijfer bij verzonnen. **Lees hem na.**
- **Artikel 18 van de voorwaarden** en de shop-sectie in de
  privacyverklaring zijn een eerste opzet. Laat ze nakijken door iemand
  die consumentenrecht doet voordat je live gaat.
- **Reviews:** `reviews: []` in `content/products.ts`. De sectie
  verschijnt pas als er een echte in staat. Er is niets verzonnen.

### 4. Pas als de rest werkt: e-mailadres in de voettekst

`SHOP_STAMP_PDF=1` zet het e-mailadres van de koper klein onderaan elke
pagina van het geleverde bestand. Het staat standaard uit, omdat het
betekent dat de hele 8 MB door de functie gaat in plaats van te streamen.
Zet het pas aan als de rest van de keten loopt, en controleer daarna één
echte download.

### 5. De sfeerfoto vervangen

De foto achter de hero is `public/shop/woonkamer.webp` (1344 × 752). Hij
is de achtergrond van de hele sectie, van rand tot rand. Het boek staat
er niet in gefotografeerd maar wordt er in de browser overheen gezet:
`BookMockup.tsx` is de echte omslag met twee echte binnenpagina's
erachter, in CSS.

Vervang je de foto, let dan op drie dingen:

- **Er moet een rustig vlak in zitten waar het boek kan staan.** De
  uitsnede verschilt per scherm, want een smal scherm snijdt een
  liggende foto tot een strook: op een telefoon staat hij rechts
  (`object-[76%_58%]`, waar de kast en de plant staan), vanaf lg in het
  midden (`lg:object-[50%_72%]`). Midden in déze foto zit alleen muur,
  en op een telefoon werd dat een beige vlak in plaats van een kamer.
- **De schaduw van het boek valt naar rechtsonder**, omdat het licht
  hier links door het raam komt. Komt het licht in een nieuwe foto van
  rechts, draai de schaduw in `BookMockup.tsx` dan om — anders klopt het
  niet en zie je precies niet waarom.
- **Meet de tekst na.** Er liggen twee sluiers over de foto: op een
  breed scherm van links naar rechts (links dicht waar de tekst staat,
  rechts open waar de kamer is), op een telefoon van boven naar beneden
  (boven open met het boek erin, onder dicht met de tekst). Een andere
  foto verschuift die balans. Hoe je het nameet staat hieronder.

## Wat er echt doorlopen is

Met de testsleutels is op 19 november 2026 een hele aankoop gedaan, geen
simulatie: `scripts/shop/testkoop.mjs` maakt een sessie, betaalt hem met
kaart 4242 in een echte browser op Stripe's eigen pagina, stuurt Stripe's
eigen `checkout.session.completed` ondertekend naar de webhook en haalt
daarna het boek op.

- de afrekenpagina toont € 19,95, iDEAL en kaart, en het verplichte
  vinkje over het herroepingsrecht;
- een prijs uit de browser (`priceCents: 1`) wordt genegeerd — Stripe
  rekent 1995 cent af;
- de sessie komt terug als `paid`, met klant en e-mailadres;
- de webhook levert één keer, en een tweede keer hetzelfde event is een
  herhaling, geen tweede levering;
- `/api/download/<token>` geeft voor die betaalde sessie 8.656.813 bytes
  `application/pdf` terug, en de blob-URL zelf blijft 403;
- de bedankpagina controleert de sessie bij Stripe en toont pas daarna
  een downloadknop;
- "Link kwijt?" antwoordt voor elk adres hetzelfde, en logt een
  mislukte verzending alleen server-side.

Daarnaast draaien de 17 controles in `scripts/shop/check.mjs` groen, nu
tegen het echte Stripe-account.

Ook de mail is echt verstuurd, nadat het domein geverifieerd werd: de
webhook antwoordt 200 met `delivered`, en een tweede keer hetzelfde
event met `duplicate`.

Eén ding is onderweg stukgegaan en weer gerepareerd. Het logboek bleek
vlak na het schrijven niet altijd meteen terug te lezen: een herhaling
die een seconde later binnenkwam zag de bestelling nog als
"niet-gemaild" en stuurde een tweede mail. Daarom draagt de mail aan de
koper nu een idempotentiesleutel (`boek-<sessie>`), en is de
downloadlink per bestelling vast — geteld vanaf het moment van
bestellen, niet vanaf de poging — zodat elke herhaling exact dezelfde
mail is. Resend stuurt die dan één keer en geeft daarna hetzelfde
bericht-id terug. Nagemeten: twee verzendingen met dezelfde sleutel
leveren hetzelfde id op, dus één mail.

### En op productie zelf

Na het uitrollen van 19 november 2026, zonder ook maar één echte betaling
te doen:

- `/`, `/shop`, `/shop/gewoon-beginnen-met-ai`, `/shop/bedankt`,
  `/voorwaarden` en `/privacy` geven alle 200;
- de prijs die de server noemt is € 19,95, zonder actie;
- een afrekensessie komt terug als `cs_live_…`: productie draait op de
  live-sleutel en kan echt geld aannemen;
- een prijs uit de browser wordt ook daar genegeerd;
- de webhook: geen handtekening → 400, verkeerde sleutel → 400, een
  handtekening van een uur oud → 400, de live-handtekening → 200. De
  proef gebruikte met opzet een ander event dan
  `checkout.session.completed`, zodat er niets geleverd kon worden;
- het gratis voorbeeld is 1,2 MB `application/pdf`; het hele boek staat
  nergens onder `/public` en `/api/download/<onzin>` geeft 403;
- `robots.txt` staat op `Allow: /`. De shop mag dus gevonden worden — dat
  was al zo sinds commit `3873763` en is niet door mij aangeraakt.

### De tekst op de foto, op de echte pixels gemeten

Niet geschat en niet op de kleurcodes afgegaan: de pagina wordt geladen,
de hele inhoud van de hero wordt onzichtbaar gezet zonder hem te
verplaatsen, en van wat overblijft — precies de achtergrond die onder de
tekst door loopt — wordt een schermafdruk gemaakt. Daarna wordt voor elke
regel tekst elke pixel binnen zijn eigen rechthoek nagelopen en de
slechtste gebruikt.

Zo kwam eruit dat "← Terug naar de shop" op een telefoon precies op een
donkergroen blad viel: 1.0:1, oftewel onzichtbaar. Die hoort nu bij de
tekst in plaats van bovenaan de foto: op een breed scherm staat hij
daardoor gewoon linksboven op de dichte kant van de sluier, en op een
telefoon onder het boek in plaats van erboven. Een strook egale kleur
bovenaan werkte ook, maar dat is een witte balk over de foto heen en
dat is precies wat de foto als achtergrond kapotmaakt.

De sluier op een telefoon sluit nu op 31% van de hoogte, en het boek
eindigt op 29,6% — vlak boven de eerste regel tekst, zodat de kamer zo
lang mogelijk open blijft. Alles haalt 7.6:1 of meer, op beide
breedtes.


## Bekend probleem buiten de shop

`axe` vindt 15 contrastfouten op de **homepage bij 390px**, allemaal in
de vier processtappen (`#process-step-2/3/4`): niet-actieve stappen staan
op `max-lg:opacity-40`, waardoor `text-ink-muted` onder 4.5:1 zakt. Dat
is bestaand gedrag van `HowItWorks.tsx`, niet van de shop — alle
shop-pagina's zijn schoon — en het is hier bewust niet aangepast, omdat
het de interactie van die sectie verandert. Los het in een eigen wijziging op.
