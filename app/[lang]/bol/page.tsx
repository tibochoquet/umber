import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import Container from "../../../components/ui/Container";
import Eyebrow from "../../../components/ui/Eyebrow";
import { site } from "../../../lib/data/site";
import { SITE_URL } from "../../../lib/site-url";

/**
 * Landingspagina voor verkopers op bol. De link gaat per mail de deur
 * uit, dus de pagina staat bewust niet in de navigatie.
 *
 * Alleen in het Nederlands: bol is een Nederlandse en Belgische markt en
 * de hele tekst spreekt die verkopers aan. /en/bol stuurt hierheen door,
 * net als de juridische pagina's.
 *
 * Gebouwd uit dezelfde bouwstenen als de rest van de site — Container,
 * Eyebrow, de typeschaal (text-display/h1/h2/lead) en de huisstijlkleuren
 * — en niet uit de shop-tokens. Dat is het verschil met de eerste versie:
 * die had wel de kleuren van Umber maar nog de vorm van een algemene
 * landingspagina (smalle kolom, kaders met randen, gevulde knoppen).
 * Hier staan de secties op dezelfde ritmiek als Diensten en Studies:
 * grote koppen, een 12-koloms raster, haarlijnen in plaats van kaders en
 * beeld dat buiten de kolom breekt.
 */
export const metadata: Metadata = {
  title: "Productbeelden voor bol-verkopers | Umber",
  description:
    "Hoofdfoto, sfeerbeelden en een infographic voor je bestsellers op bol. Binnen drie werkdagen klaar, zonder fotoshoot.",
  alternates: { canonical: `${SITE_URL}/bol` },
  openGraph: {
    type: "website",
    title: "Productbeelden voor bol-verkopers | Umber",
    description:
      "Hoofdfoto, sfeerbeelden en een infographic voor je bestsellers op bol. Binnen drie werkdagen klaar, zonder fotoshoot.",
    url: `${SITE_URL}/bol`,
    images: [
      {
        url: "/bol/na-ledtuig-nacht.webp",
        width: 1600,
        height: 1600,
        alt: "Jack Russell 's avonds op een parkpad met een oplichtend blauw led-tuig",
      },
    ],
  },
};

const MAIL = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

/** De enige gevulde knop op de pagina: crème vlak, donkere tekst (14.8:1).
 *  Hij staat twee keer, bovenaan en onderaan, en nergens anders — de rest
 *  van de site werkt met tekstlinks en dat blijft hier zo. */
const SOLID =
  "inline-flex min-h-[3.25rem] items-center justify-center bg-ink px-7 text-sm font-medium tracking-[0.05em] text-accent-ink transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

/** De pijllink uit components/ui/Button, maar als <a> zodat mailto werkt. */
const ARROW =
  "group inline-flex items-center gap-2 text-xs tracking-[0.15em] text-ink uppercase underline-offset-4 decoration-accent-strong transition-colors duration-200 hover:text-accent-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

function Pijl() {
  return (
    <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">
      →
    </span>
  );
}

/** De cijfers uit mijn eigen shop op bol. Niet afronden, niet opsmukken. */
const CIJFERS = [
  { waarde: "358", label: "bestellingen" },
  { waarde: "383", label: "producten verkocht" },
  { waarde: "€14.600", label: "omzet" },
];

const WAT_JE_KRIJGT = [
  {
    titel: "Hoofdfoto op wit",
    tekst: "Volgens de bol-richtlijnen: witte achtergrond, geen tekst of logo, je product van voren.",
  },
  {
    titel: "Sfeer en details",
    tekst: "Je product in gebruik, plus close-ups van wat een klant wil zien: gespen, aansluitingen, stof.",
  },
  { titel: "Maattabel of infographic", tekst: "Welke maat past, of je belangrijkste voordelen in één beeld." },
  { titel: "Groot formaat", tekst: "2000 bij 2000 pixels, zodat klanten op bol kunnen inzoomen." },
  { titel: "Eén correctieronde", tekst: "Klopt er iets niet aan je product, dan pas ik het aan." },
  { titel: "Vrij te gebruiken", tekst: "Op bol, Kaufland, je eigen webshop en social media." },
];

// Op volgorde genummerd aangeleverd; de eerste is de hoofdfoto en krijgt
// op een breed scherm twee kolommen en twee rijen.
const SET = [
  { src: "/bol/set/ledtuig-01-hoofdfoto.webp", alt: "Hoofdfoto: Jack Russell met blauw led-tuig op een witte achtergrond" },
  { src: "/bol/set/ledtuig-02-nacht.webp", alt: "Jack Russell 's avonds op een parkpad met een oplichtend led-tuig" },
  { src: "/bol/set/ledtuig-03-lichtstanden.webp", alt: "Infographic met de drie lichtstanden: constant, langzaam en snel knipperen" },
  { src: "/bol/set/ledtuig-04-zichtbaar-van-ver.webp", alt: "Hond in het donker, van ver zichtbaar door het led-tuig" },
  { src: "/bol/set/ledtuig-05-kenmerken.webp", alt: "Infographic met de kenmerken: lichtjes, opladen via USB, lichtstanden en verstelbaar" },
  { src: "/bol/set/ledtuig-06-product-aan.webp", alt: "Het led-tuig los in beeld met de verlichting aan" },
  { src: "/bol/set/ledtuig-07-product.webp", alt: "Het led-tuig los op een witte achtergrond" },
  { src: "/bol/set/ledtuig-08-detail-usb.webp", alt: "Detail van de micro-USB-aansluiting met kabel" },
  { src: "/bol/set/ledtuig-09-detail-gesp-d-ringen.webp", alt: "Detail van de gespen en D-ringen" },
  { src: "/bol/set/ledtuig-10-overdag.webp", alt: "Jack Russell overdag in het bos met het led-tuig" },
  { src: "/bol/set/ledtuig-11-inhoud-verpakking.webp", alt: "Inhoud van de verpakking: led-tuig en USB-oplaadkabel" },
  { src: "/bol/set/ledtuig-12-maattabel.webp", alt: "Maattabel: welke maat past bij jouw hond" },
  { src: "/bol/set/ledtuig-13-alle-maten.webp", alt: "Het tuig in vier maten, van Yorkshire Terriër tot Border Collie" },
];

const PAKKETTEN = [
  {
    naam: "Proefbeeld",
    prijs: "Gratis",
    perProduct: null,
    tekst: "Eén sfeerbeeld van één product. Zie eerst wat het wordt, zonder verplichting.",
    knop: "Proefbeeld aanvragen",
    subject: "Gratis proefbeeld",
  },
  {
    naam: "Per product",
    prijs: "€149",
    perProduct: null,
    tekst: "Zes beelden: hoofdfoto, sfeer, details en een maattabel of infographic. Binnen drie werkdagen.",
    knop: "Bestellen",
    subject: "Productbeelden per product",
  },
  {
    naam: "Bestsellers",
    prijs: "€599",
    perProduct: "€120 per product",
    tekst: "Vijf producten, dertig beelden. Voor de producten waar je omzet zit.",
    knop: "Bestellen",
    subject: "Bestsellerspakket",
  },
];

const STAPPEN = [
  {
    nummer: "01",
    titel: "Je stuurt je productlink",
    tekst: "Plus drie tot vijf foto's van het echte product. Met je telefoon is prima.",
  },
  {
    nummer: "02",
    titel: "Ik maak je beelden",
    tekst:
      "Met AI, maar productgetrouw: kleur, vorm en details kloppen met wat je klant ontvangt. Een betere foto, geen mooiere versie van je product.",
  },
  {
    nummer: "03",
    titel: "Je zet ze op bol",
    tekst: "Binnen drie werkdagen in je mail, op het juiste formaat en klaar om te plaatsen.",
  },
];

const VRAGEN = [
  {
    vraag: "Mag dit op bol?",
    antwoord:
      "De beeldregels van bol gaan over wat je laat zien: je product eerlijk in beeld, en een hoofdfoto op wit zonder tekst of logo. Daar houd ik me aan. Voor advertenties vraagt bol een AI-label op fotorealistische AI-beelden; die versie krijg je erbij.",
  },
  {
    vraag: "Wat heb je van mij nodig?",
    antwoord:
      "De link naar je product op bol en drie tot vijf foto's van het echte product: van voren, opzij en een detail.",
  },
  {
    vraag: "Voor welke producten werkt het?",
    antwoord:
      "Het best voor fysieke producten met een duidelijke vorm, zoals dier, wonen, keuken, sport en accessoires. Twijfel je? Vraag een proefbeeld aan, dan zie je het meteen.",
  },
  {
    vraag: "Hoe betaal ik?",
    antwoord: "Per factuur, na levering. Bij het bestsellerspakket betaal je de helft vooraf.",
  },
];

export default async function BolPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "nl") redirect("/bol");

  return (
    <>
      {/* 1 — Hero. Eerst de belofte in de displayschaal, dan pas beeld:
          dezelfde opbouw als de homepage. De voor/na-strook breekt onder
          de tekst uit de kolom naar de volle breedte, zoals de banden in
          Diensten, want dat contrast ís het argument. */}
      <section className="overflow-x-clip bg-bg px-6 pt-20 pb-section-sm sm:px-8 sm:pt-28 lg:px-12">
        <Eyebrow>Voor verkopers op bol</Eyebrow>
        {/* hyphens-auto: op 320px is "Productbeelden" op displaygrootte
            breder dan de kolom. De pagina is Nederlands, dus de browser
            weet waar hij mag afbreken. */}
        <h1 className="mt-8 max-w-[18ch] text-pretty hyphens-auto text-display">
          Productbeelden die verkopen op bol.
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-y-8 lg:mt-14 lg:grid-cols-12 lg:gap-x-12">
          <p className="max-w-[48ch] text-lead text-ink-muted lg:col-span-7">
            Hoofdfoto, sfeerbeelden en een infographic voor je bestsellers. Binnen drie werkdagen klaar, zonder
            fotoshoot.
          </p>

          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={MAIL("Gratis proefbeeld")} className={SOLID}>
                Vraag een gratis proefbeeld aan
              </a>
              <a href="#pakketten" className={ARROW}>
                Bekijk de pakketten
                <Pijl />
              </a>
            </div>
            <p className="mt-5 text-small text-ink-faint">Gemaakt door een bol-verkoper, voor bol-verkopers.</p>
          </div>
        </div>

        <div className="relative left-1/2 mt-14 w-screen -translate-x-1/2 lg:mt-20">
          <div className="grid grid-cols-2">
            <figure className="relative">
              <div className="relative aspect-[4/5] sm:aspect-square">
                <Image
                  src="/bol/voor-ledtuig-telefoonfoto.webp"
                  alt="Telefoonfoto van een blauw led-hondentuig dat in de hand wordt gehouden"
                  fill
                  priority
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-6 pt-3 text-micro tracking-[0.1em] text-ink-faint uppercase sm:px-8 lg:px-12">
                Voor: telefoonfoto van het echte product
              </figcaption>
            </figure>
            <figure className="relative">
              <div className="relative aspect-[4/5] sm:aspect-square">
                <Image
                  src="/bol/na-ledtuig-nacht.webp"
                  alt="Jack Russell 's avonds op een parkpad met een oplichtend blauw led-tuig"
                  fill
                  priority
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-6 pt-3 text-micro tracking-[0.1em] text-ink-faint uppercase sm:px-8 lg:px-12">
                Na: AI-sfeerbeeld van hetzelfde tuig
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2 — Het argument, op de lichte pivot van de huisstijl. Eén keer
          per pagina, net als de Over-sectie op de homepage: dat is wat
          hem een moment maakt in plaats van een tweede grondkleur. */}
      <section aria-labelledby="waarom" className="bg-bg-light">
        <Container wide>
          <div className="grid grid-cols-1 gap-y-10 py-section-sm lg:grid-cols-12 lg:gap-x-12 lg:py-section">
            <div className="lg:col-span-7">
              <h2 id="waarom" className="text-pretty text-ink-on-light text-h1">
                Tien verkopers, één leveranciersfoto. Dan wint de laagste prijs.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
              <div className="max-w-[58ch] space-y-4 text-body text-ink-on-light-muted">
                <p className="text-pretty">
                  Veel producten staan op bol meerdere keren, onder verschillende merknamen en met precies dezelfde
                  leveranciersfoto&apos;s. Eigen beelden laten zien hoe jouw product eruitziet in gebruik, en maken je
                  listing herkenbaar tussen de rest.
                </p>
                <p className="text-pretty">
                  Ik verkoop zelf op bol, Kaufland en in een eigen webshop, en maak al mijn productbeelden zelf. Die
                  werkwijze gebruik ik ook voor jouw producten. Ik weet wat bol wil zien en waar een klant op klikt.
                </p>
              </div>
              <p className="mt-6 font-display text-base text-ink-on-light-muted">Tibo Choquet, Umber Studio</p>
            </div>
          </div>

          {/* Onder sm stapelen de cijfers: in drie kolommen is er op een
              smalle telefoon 75px per kolom en breekt "producten verkocht"
              uit zijn vak. */}
          <dl className="grid grid-cols-1 gap-x-6 gap-y-8 border-t border-border-on-light pb-section-sm sm:grid-cols-3 sm:gap-y-0 lg:pb-section">
            {CIJFERS.map((cijfer) => (
              <div key={cijfer.label} className="pt-8">
                <dt className="sr-only">{cijfer.label}</dt>
                <dd>
                  <span className="block font-display text-ink-on-light text-h2">{cijfer.waarde}</span>
                  <span className="mt-2 block text-small text-ink-on-light-muted">{cijfer.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="pb-10 text-micro text-ink-on-light-muted">
            Mijn eigen shop op bol, 1 september tot en met 3 december 2026.
          </p>
        </Container>
      </section>

      {/* 3 — Wat je krijgt. Haarlijnen boven elk item in plaats van zes
          omkaderde vakjes: dat is hoe de rest van de site een lijst zet. */}
      <section aria-labelledby="wat-je-krijgt" className="bg-bg px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
        <h2 id="wat-je-krijgt" className="text-h1">
          Wat je krijgt, per product
        </h2>
        <p className="mt-6 max-w-[48ch] text-lead text-ink-muted">
          Zes beelden die samen je listing vullen, klaar om te uploaden.
        </p>

        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {WAT_JE_KRIJGT.map((item) => (
            <li key={item.titel} className="border-t border-border pt-6">
              <h3 className="font-display text-ink text-h3">{item.titel}</h3>
              <p className="mt-3 max-w-[40ch] text-body text-ink-muted">{item.tekst}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4 — De complete set, van rand tot rand. Dertien vierkanten in
          één raster, met de hoofdfoto over 2×2; op een telefoon twee
          kolommen, zodat een tegel groot genoeg blijft om iets aan te
          zien. */}
      <section aria-labelledby="complete-set" className="overflow-x-clip bg-bg-raised py-section-sm sm:py-section">
        <div className="px-6 sm:px-8 lg:px-12">
          <h2 id="complete-set" className="text-h1">
            Eén product, een complete set
          </h2>
          <p className="mt-6 max-w-[58ch] text-lead text-ink-muted">
            Alle beelden van het led-tuig uit mijn eigen shop. Naast sfeer laten ze zien hoe het werkt, wat erin zit en
            welke maat past: de vragen die een klant heeft voordat hij koopt.
          </p>
        </div>

        <ul className="relative left-1/2 mt-12 grid w-screen -translate-x-1/2 grid-cols-2 gap-1 sm:grid-cols-4 lg:mt-16">
          {SET.map((beeld, i) => (
            <li key={beeld.src} className={i === 0 ? "col-span-2 row-span-2" : undefined}>
              <div className="relative aspect-square">
                <Image
                  src={beeld.src}
                  alt={beeld.alt}
                  fill
                  loading="lazy"
                  sizes={i === 0 ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 25vw, 50vw"}
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-[58ch] px-6 text-small text-ink-faint sm:px-8 lg:px-12">
          Deze set telt dertien beelden. Het pakket per product bevat er zes; een complete set als deze maak ik op
          aanvraag.
        </p>
      </section>

      {/* 5 — Pakketten. Drie kolommen gescheiden door haarlijnen, geen
          dozen: de prijs doet het werk, niet een rand eromheen. */}
      <section id="pakketten" aria-labelledby="pakketten-titel" className="bg-bg px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
        <h2 id="pakketten-titel" className="text-h1">
          Pakketten
        </h2>

        <ul className="mt-12 grid gap-y-12 lg:mt-16 lg:grid-cols-3 lg:gap-x-12">
          {PAKKETTEN.map((pakket) => (
            <li key={pakket.naam} className="flex flex-col border-t border-border-strong pt-8">
              <p className="text-xs tracking-[0.15em] text-ink-faint uppercase">{pakket.naam}</p>
              <p className="mt-4 font-display text-ink text-h2">{pakket.prijs}</p>
              {pakket.perProduct && <p className="mt-1 text-small text-ink-faint">{pakket.perProduct}</p>}
              <p className="mt-5 max-w-[38ch] flex-1 text-body text-ink-muted">{pakket.tekst}</p>
              <a href={MAIL(pakket.subject)} className={`${ARROW} mt-7 self-start`}>
                {pakket.knop}
                <Pijl />
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-14 max-w-[58ch] text-small text-ink-faint">
          Prijzen zijn exclusief btw. Elke maand nieuwe producten? Vraag naar een vast maandtarief.
        </p>
      </section>

      {/* 6 — Zo werkt het. Grote nummers en haarlijnen, zoals de vier
          processtappen op de homepage. */}
      <section aria-labelledby="zo-werkt-het" className="bg-bg-raised px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
        <h2 id="zo-werkt-het" className="text-h1">
          Zo werkt het
        </h2>

        <ol className="mt-12 grid gap-y-12 lg:mt-16 lg:grid-cols-3 lg:gap-x-12">
          {STAPPEN.map((stap) => (
            <li key={stap.nummer} className="border-t border-border pt-8">
              <p className="font-display text-h3 text-ink-faint">{stap.nummer}</p>
              <h3 className="mt-4 font-display text-ink text-h3">{stap.titel}</h3>
              <p className="mt-3 max-w-[40ch] text-body text-ink-muted">{stap.tekst}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 7 — Vragen. Native <details>: opent zonder JavaScript en is met
          het toetsenbord te bedienen zonder dat daar iets voor nodig is. */}
      <section aria-labelledby="vragen" className="bg-bg px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
        <h2 id="vragen" className="text-h1">
          Vragen
        </h2>

        <div className="mt-10 lg:mt-14">
          {VRAGEN.map((item) => (
            <details key={item.vraag} className="group border-t border-border last:border-b">
              <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-ink text-h3 marker:content-none transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                {item.vraag}
                <span
                  aria-hidden="true"
                  className="shrink-0 font-display text-h3 text-ink-faint transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 text-body text-ink-muted">{item.antwoord}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 8 — Afsluiter, in dezelfde vorm als de contactsectie: één zin op
          sectieschaal en daaronder de manier om te beginnen. */}
      <section aria-labelledby="afsluiter" className="bg-bg px-6 pb-section-sm sm:px-8 sm:pb-section lg:px-12">
        <div className="border-t border-border-strong pt-12 lg:pt-16">
          <h2 id="afsluiter" className="max-w-[24ch] text-pretty text-h1">
            Stuur je productlink. Binnen twee werkdagen staat je proefbeeld in je mail.
          </h2>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={MAIL("Gratis proefbeeld")} className={SOLID}>
              Vraag een gratis proefbeeld aan
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {site.email}
            </a>
          </div>

          <p className="mt-10 max-w-[58ch] text-body text-ink-muted">
            Ook een eigen webshop naast bol, zodat je minder afhankelijk bent van de commissie? Die bouw ik ook. Vraag
            ernaar in dezelfde mail.
          </p>
        </div>
      </section>
    </>
  );
}
