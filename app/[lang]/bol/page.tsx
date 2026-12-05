import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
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
 * De pagina is licht terwijl de rest van de site donker is. Dat is geen
 * uitzondering die hier bedacht is: de winkel draait al op dezelfde
 * lichte tokens (--color-shop-*), op contrast nagemeten, en de banden
 * eromheen zijn dezelfde klassen als op de boekpagina. Productbeelden op
 * een witte achtergrond vallen daar beter op dan op het donkere grondvlak.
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

type Tone = "bg" | "raised" | "deeper" | "light";

// Dezelfde vier banden als op de boekpagina (zie globals.css): ze zetten
// de shop-tokens binnen hun eigen blok opnieuw, zodat alles erbinnen
// vanzelf de goede kleuren krijgt. Geen twee buren hetzelfde.
const TONES: Record<Tone, string> = {
  bg: "bg-shop-bg",
  raised: "shop-band-raised bg-shop-bg",
  deeper: "shop-band-deeper bg-shop-bg",
  light: "shop-band-light bg-shop-bg",
};

function Band({
  tone = "bg",
  id,
  labelledBy,
  children,
}: {
  tone?: Tone;
  id?: string;
  labelledBy?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={TONES[tone]}>
      <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">{children}</div>
    </section>
  );
}

const H2 = "font-display text-[1.75rem] leading-tight text-shop-heading sm:text-[2.125rem]";

const PRIMARY =
  "inline-flex min-h-[3.5rem] items-center justify-center bg-shop-heading px-7 text-[1.125rem] font-semibold text-shop-contrast transition-colors hover:bg-shop-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-shop-coral-ink";
const SECONDARY =
  "inline-flex min-h-[3.5rem] items-center justify-center border-2 border-shop-heading px-7 text-[1.125rem] font-semibold text-shop-heading transition-colors hover:bg-shop-heading hover:text-shop-contrast focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-shop-coral-ink";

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
    uitgelicht: false,
  },
  {
    naam: "Per product",
    prijs: "€149",
    perProduct: null,
    tekst: "Zes beelden: hoofdfoto, sfeer, details en een maattabel of infographic. Binnen drie werkdagen.",
    knop: "Bestellen",
    subject: "Productbeelden per product",
    uitgelicht: true,
  },
  {
    naam: "Bestsellers",
    prijs: "€599",
    perProduct: "€120 per product",
    tekst: "Vijf producten, dertig beelden. Voor de producten waar je omzet zit.",
    knop: "Bestellen",
    subject: "Bestsellerspakket",
    uitgelicht: false,
  },
];

const STAPPEN = [
  {
    titel: "Je stuurt je productlink",
    tekst: "Plus drie tot vijf foto's van het echte product. Met je telefoon is prima.",
  },
  {
    titel: "Ik maak je beelden",
    tekst:
      "Met AI, maar productgetrouw: kleur, vorm en details kloppen met wat je klant ontvangt. Een betere foto, geen mooiere versie van je product.",
  },
  {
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
    <div className="text-shop-ink">
      {/* Hero: voor en na naast elkaar, want dat is het hele argument. */}
      <section aria-labelledby="bol-titel" className="bg-shop-bg">
        <div className="mx-auto w-full max-w-5xl px-5 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-20">
          <p className="text-shop-small font-semibold tracking-[0.12em] text-shop-coral-ink uppercase">
            Voor verkopers op bol
          </p>
          <h1
            id="bol-titel"
            className="mt-3 max-w-3xl font-display text-[2.25rem] leading-[1.1] text-shop-heading sm:text-[3rem]"
          >
            Productbeelden die verkopen op bol.
          </h1>
          <p className="mt-5 max-w-2xl text-shop-lead text-shop-ink">
            Hoofdfoto, sfeerbeelden en een infographic voor je bestsellers. Binnen drie werkdagen klaar, zonder
            fotoshoot.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href={MAIL("Gratis proefbeeld")} className={PRIMARY}>
              Vraag een gratis proefbeeld aan
            </a>
            <a href="#pakketten" className={SECONDARY}>
              Bekijk de pakketten
            </a>
          </div>

          <p className="mt-5 text-shop-small text-shop-muted">
            Gemaakt door een bol-verkoper, voor bol-verkopers.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <figure>
              <div className="relative aspect-square overflow-hidden border border-shop-border bg-shop-surface">
                <Image
                  src="/bol/voor-ledtuig-telefoonfoto.webp"
                  alt="Telefoonfoto van een blauw led-hondentuig dat in de hand wordt gehouden"
                  fill
                  priority
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-shop-small text-shop-muted">
                Voor: telefoonfoto van het echte product
              </figcaption>
            </figure>
            <figure>
              <div className="relative aspect-square overflow-hidden border border-shop-border bg-shop-surface">
                <Image
                  src="/bol/na-ledtuig-nacht.webp"
                  alt="Jack Russell 's avonds op een parkpad met een oplichtend blauw led-tuig"
                  fill
                  priority
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-shop-small text-shop-muted">
                Na: AI-sfeerbeeld van hetzelfde tuig
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Waarom, met mijn eigen cijfers eronder. */}
      <Band tone="light" labelledBy="waarom">
        <h2 id="waarom" className={H2}>
          Tien verkopers, één leveranciersfoto. Dan wint de laagste prijs.
        </h2>
        <div className="mt-6 max-w-2xl space-y-4 text-shop-body text-shop-muted">
          <p>
            Veel producten staan op bol meerdere keren, onder verschillende merknamen en met precies dezelfde
            leveranciersfoto&apos;s. Eigen beelden laten zien hoe jouw product eruitziet in gebruik, en maken je listing
            herkenbaar tussen de rest.
          </p>
          <p>
            Ik verkoop zelf op bol, Kaufland en in een eigen webshop, en maak al mijn productbeelden zelf. Die
            werkwijze gebruik ik ook voor jouw producten. Ik weet wat bol wil zien en waar een klant op klikt.
          </p>
        </div>
        <p className="mt-4 text-shop-small text-shop-ink">Tibo Choquet, Umber Studio</p>

        <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-shop-border pt-8">
          {CIJFERS.map((cijfer) => (
            <div key={cijfer.label}>
              <dt className="sr-only">{cijfer.label}</dt>
              <dd>
                <span className="block font-display text-[1.75rem] leading-none text-shop-heading sm:text-[2.25rem]">
                  {cijfer.waarde}
                </span>
                <span className="mt-2 block text-shop-small text-shop-muted">{cijfer.label}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-shop-small text-shop-muted">
          Mijn eigen shop op bol, 1 september tot en met 3 december 2026.
        </p>
      </Band>

      <Band tone="bg" labelledBy="wat-je-krijgt">
        <h2 id="wat-je-krijgt" className={H2}>
          Wat je krijgt, per product
        </h2>
        <p className="mt-3 max-w-xl text-shop-body text-shop-muted">
          Zes beelden die samen je listing vullen, klaar om te uploaden.
        </p>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WAT_JE_KRIJGT.map((item) => (
            <li key={item.titel} className="border border-shop-border bg-shop-surface p-5">
              <h3 className="text-[1.125rem] font-semibold text-shop-ink">{item.titel}</h3>
              <p className="mt-2 text-shop-body text-shop-muted">{item.tekst}</p>
            </li>
          ))}
        </ul>
      </Band>

      {/* De complete set. Vier kolommen vanaf sm, met de hoofdfoto over
          2x2; daaronder twee kolommen, zodat de tegels op een telefoon
          nog groot genoeg blijven om iets aan te zien. */}
      <Band tone="raised" labelledBy="complete-set">
        <h2 id="complete-set" className={H2}>
          Eén product, een complete set
        </h2>
        <p className="mt-3 max-w-2xl text-shop-body text-shop-muted">
          Alle beelden van het led-tuig uit mijn eigen shop. Naast sfeer laten ze zien hoe het werkt, wat erin zit en
          welke maat past: de vragen die een klant heeft voordat hij koopt.
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {SET.map((beeld, i) => (
            <li
              key={beeld.src}
              className={i === 0 ? "col-span-2 row-span-2" : undefined}
            >
              <div className="relative aspect-square overflow-hidden border border-shop-border bg-shop-surface">
                <Image
                  src={beeld.src}
                  alt={beeld.alt}
                  fill
                  loading="lazy"
                  sizes={
                    i === 0
                      ? "(min-width: 640px) 50vw, 100vw"
                      : "(min-width: 640px) 25vw, 50vw"
                  }
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-2xl text-shop-small text-shop-muted">
          Deze set telt dertien beelden. Het pakket per product bevat er zes; een complete set als deze maak ik op
          aanvraag.
        </p>
      </Band>

      <Band tone="deeper" id="pakketten" labelledBy="pakketten-titel">
        <h2 id="pakketten-titel" className={H2}>
          Pakketten
        </h2>
        <ul className="mt-8 grid gap-6 lg:grid-cols-3">
          {PAKKETTEN.map((pakket) => (
            <li
              key={pakket.naam}
              className={`flex flex-col border bg-shop-surface p-6 ${
                pakket.uitgelicht ? "border-2 border-shop-heading" : "border-shop-border"
              }`}
            >
              <h3 className="text-[1.125rem] font-semibold text-shop-ink">{pakket.naam}</h3>
              <p className="mt-2 font-display text-[2rem] leading-none text-shop-heading">{pakket.prijs}</p>
              {pakket.perProduct && (
                <p className="mt-1 text-shop-small text-shop-muted">{pakket.perProduct}</p>
              )}
              <p className="mt-4 flex-1 text-shop-body text-shop-muted">{pakket.tekst}</p>
              <a
                href={MAIL(pakket.subject)}
                className={`mt-6 ${pakket.uitgelicht ? PRIMARY : SECONDARY} w-full`}
              >
                {pakket.knop}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-shop-small text-shop-muted">
          Prijzen zijn exclusief btw. Elke maand nieuwe producten? Vraag naar een vast maandtarief.
        </p>
      </Band>

      <Band tone="bg" labelledBy="zo-werkt-het">
        <h2 id="zo-werkt-het" className={H2}>
          Zo werkt het
        </h2>
        <ol className="mt-8 divide-y divide-shop-border border-y border-shop-border">
          {STAPPEN.map((stap) => (
            <li key={stap.titel} className="py-5">
              <h3 className="text-[1.125rem] font-semibold text-shop-ink">{stap.titel}</h3>
              <p className="mt-2 max-w-2xl text-shop-body text-shop-muted">{stap.tekst}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="raised" labelledBy="vragen">
        <h2 id="vragen" className={H2}>
          Vragen
        </h2>
        {/* Native <details>: opent zonder JavaScript en is met het
            toetsenbord te bedienen zonder dat daar iets voor nodig is. */}
        <div className="mt-8 divide-y divide-shop-border border-y border-shop-border">
          {VRAGEN.map((item) => (
            <details key={item.vraag} className="group">
              <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[1.125rem] font-semibold text-shop-heading marker:content-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-shop-coral-ink">
                {item.vraag}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl leading-none text-shop-muted transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-5 text-shop-body text-shop-muted">{item.antwoord}</p>
            </details>
          ))}
        </div>
      </Band>

      <Band tone="deeper" labelledBy="afsluiter">
        <h2 id="afsluiter" className={H2}>
          Stuur je productlink. Binnen twee werkdagen staat je proefbeeld in je mail.
        </h2>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a href={MAIL("Gratis proefbeeld")} className={PRIMARY}>
            Vraag een gratis proefbeeld aan
          </a>
          <a
            href={`mailto:${site.email}`}
            className="text-shop-body font-medium text-shop-heading underline underline-offset-4 hover:text-shop-coral-ink"
          >
            {site.email}
          </a>
        </div>
        <p className="mt-6 max-w-2xl text-shop-body text-shop-muted">
          Ook een eigen webshop naast bol, zodat je minder afhankelijk bent van de commissie? Die bouw ik ook. Vraag
          ernaar in dezelfde mail.
        </p>
      </Band>
    </div>
  );
}
