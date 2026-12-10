import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Container from "../../../components/ui/Container";
import Eyebrow from "../../../components/ui/Eyebrow";
import { site } from "../../../lib/data/site";
import { isLocale, localeHref, type Locale } from "../../../lib/i18n";
import { localeAlternates } from "../../../lib/metadata";
import { SITE_URL } from "../../../lib/site-url";

/**
 * Landingspagina voor verkopers op bol. De link gaat per mail de deur
 * uit, dus de pagina staat bewust niet in de navigatie.
 *
 * Tweetalig, net als de rest van de site: Nederlands op het kale pad,
 * Engels op /en/bol. De cijfers, prijzen en het aanbod komen uit mijn
 * eigen shop en zijn in beide talen gelijk aan wat op de homepage staat
 * (lib/data/services.ts) — alleen de spelling van het bedrag verschilt
 * (€150 tegenover €150, maar €14.600 tegenover €14,600).
 *
 * Gebouwd uit dezelfde bouwstenen als de rest van de site — Container,
 * Eyebrow, de typeschaal (text-display/h1/h2/lead) en de huisstijlkleuren
 * — en niet uit de shop-tokens. Secties staan op dezelfde ritmiek als
 * Diensten en Studies: grote koppen, een 12-koloms raster, haarlijnen in
 * plaats van kaders en beeld dat buiten de kolom breekt.
 */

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

interface WatJeKrijgtItem {
  titel: string;
  tekst: string;
}

interface SetBeeld {
  src: string;
  alt: string;
}

interface Pakket {
  naam: string;
  prijs: string;
  tekst: string;
  knop: string;
  subject: string;
}

interface Stap {
  nummer: string;
  titel: string;
  tekst: string;
}

interface Vraag {
  vraag: string;
  antwoord: string;
}

interface BolCopy {
  meta: { title: string; description: string; ogAlt: string };
  eyebrow: string;
  hero: {
    h1: string;
    subtext: string;
    ctaPrimary: string;
    ctaPrimarySubject: string;
    ctaSecondary: string;
    note: string;
    voorAlt: string;
    voorCaption: string;
    naAlt: string;
    naCaption: string;
  };
  waarom: {
    h2: string;
    p1: string;
    p2: string;
    signature: string;
    cijfers: { waarde: string; label: string }[];
    footnote: string;
  };
  watJeKrijgt: { h2: string; intro: string; items: WatJeKrijgtItem[] };
  completeSet: { h2: string; intro: string; beelden: SetBeeld[]; onderschrift: string };
  pakketten: { h2: string; items: Pakket[]; voetnoot: string };
  zoWerktHet: { h2: string; stappen: Stap[] };
  vragen: { h2: string; items: Vraag[] };
  afsluiter: { h2: string; ctaPrimary: string; ctaPrimarySubject: string; tekst: string };
}

// Op volgorde genummerd aangeleverd; de eerste is de hoofdfoto en krijgt
// op een breed scherm twee kolommen en twee rijen. Bestand staat maar
// één keer op schijf — alleen het alt-text verschilt per taal.
const SET_SRC = [
  "/bol/set/ledtuig-01-hoofdfoto.webp",
  "/bol/set/ledtuig-02-nacht.webp",
  "/bol/set/ledtuig-03-lichtstanden.webp",
  "/bol/set/ledtuig-04-zichtbaar-van-ver.webp",
  "/bol/set/ledtuig-05-kenmerken.webp",
  "/bol/set/ledtuig-06-product-aan.webp",
  "/bol/set/ledtuig-07-product.webp",
  "/bol/set/ledtuig-08-detail-usb.webp",
  "/bol/set/ledtuig-09-detail-gesp-d-ringen.webp",
  "/bol/set/ledtuig-10-overdag.webp",
  "/bol/set/ledtuig-11-inhoud-verpakking.webp",
  "/bol/set/ledtuig-12-maattabel.webp",
  "/bol/set/ledtuig-13-alle-maten.webp",
];

const SET_ALT: Record<Locale, string[]> = {
  nl: [
    "Hoofdfoto: Jack Russell met blauw led-tuig op een witte achtergrond",
    "Jack Russell 's avonds op een parkpad met een oplichtend led-tuig",
    "Infographic met de drie lichtstanden: constant, langzaam en snel knipperen",
    "Hond in het donker, van ver zichtbaar door het led-tuig",
    "Infographic met de kenmerken: lichtjes, opladen via USB, lichtstanden en verstelbaar",
    "Het led-tuig los in beeld met de verlichting aan",
    "Het led-tuig los op een witte achtergrond",
    "Detail van de micro-USB-aansluiting met kabel",
    "Detail van de gespen en D-ringen",
    "Jack Russell overdag in het bos met het led-tuig",
    "Inhoud van de verpakking: led-tuig en USB-oplaadkabel",
    "Maattabel: welke maat past bij jouw hond",
    "Het tuig in vier maten, van Yorkshire Terriër tot Border Collie",
  ],
  en: [
    "Hero image: Jack Russell terrier with a blue LED harness on a white background",
    "Jack Russell terrier at night on a park path with a glowing LED harness",
    "Infographic with the three light modes: steady, slow flash and fast flash",
    "Dog in the dark, visible from a distance thanks to the LED harness",
    "Infographic with the features: lights, USB charging, light modes and adjustable fit",
    "The LED harness on its own with the lights on",
    "The LED harness on its own on a white background",
    "Detail of the micro-USB port with cable",
    "Detail of the buckles and D-rings",
    "Jack Russell terrier in the woods during the day wearing the LED harness",
    "Package contents: LED harness and USB charging cable",
    "Size chart: which size fits your dog",
    "The harness in four sizes, from Yorkshire Terrier to Border Collie",
  ],
};

const COPY: Record<Locale, BolCopy> = {
  nl: {
    meta: {
      title: "Productbeelden voor bol-verkopers | Umber",
      description:
        "Hoofdfoto, sfeerbeelden, infographic en een korte productvideo voor je bestsellers op bol, zonder fotoshoot.",
      ogAlt: "Jack Russell 's avonds op een parkpad met een oplichtend blauw led-tuig",
    },
    eyebrow: "Voor verkopers op bol",
    hero: {
      h1: "Productbeelden en video's die verkopen op bol.",
      subtext: "Hoofdfoto, sfeerbeelden, infographic en een korte productvideo voor je bestsellers, zonder fotoshoot.",
      ctaPrimary: "Vraag een gratis proefbeeld aan",
      ctaPrimarySubject: "Gratis proefbeeld",
      ctaSecondary: "Bekijk de pakketten",
      note: "Gemaakt door een bol-verkoper, voor bol-verkopers.",
      voorAlt: "Telefoonfoto van een blauw led-hondentuig dat in de hand wordt gehouden",
      voorCaption: "Voor: telefoonfoto van het echte product",
      naAlt: "Jack Russell 's avonds op een parkpad met een oplichtend blauw led-tuig",
      naCaption: "Na: AI-sfeerbeeld van hetzelfde tuig",
    },
    waarom: {
      h2: "Tien verkopers, één leveranciersfoto. Dan wint de laagste prijs.",
      p1:
        "Veel producten staan op bol meerdere keren, onder verschillende merknamen en met precies dezelfde leveranciersfoto's. Eigen beelden laten zien hoe jouw product eruitziet in gebruik, en maken je listing herkenbaar tussen de rest.",
      p2:
        "Ik verkoop zelf op bol, Kaufland en in een eigen webshop, en maak al mijn productbeelden zelf. Die werkwijze gebruik ik ook voor jouw producten. Ik weet wat bol wil zien en waar een klant op klikt.",
      signature: "Tibo Choquet, Umber Studio",
      cijfers: [
        { waarde: "358", label: "bestellingen" },
        { waarde: "383", label: "producten verkocht" },
        { waarde: "€14.600", label: "omzet" },
      ],
      footnote: "Mijn eigen shop op bol, 1 september tot en met 3 december 2026.",
    },
    watJeKrijgt: {
      h2: "Wat je krijgt, per product",
      intro: "Tien beelden en een korte video, klaar om te uploaden.",
      items: [
        {
          titel: "Hoofdfoto op wit",
          tekst: "Volgens de bol-richtlijnen: witte achtergrond, geen tekst of logo, je product van voren.",
        },
        {
          titel: "Sfeer en details",
          tekst: "Je product in gebruik, plus close-ups van wat een klant wil zien: gespen, aansluitingen, stof.",
        },
        { titel: "Maattabel of infographic", tekst: "Welke maat past, of je belangrijkste voordelen in één beeld." },
        { titel: "Productvideo", tekst: "Eén video van 10 tot 15 seconden, in web- en socialformaten." },
        { titel: "Groot formaat", tekst: "2000 bij 2000 pixels, zodat klanten op bol kunnen inzoomen." },
        {
          titel: "Twee feedbackrondes",
          tekst: "Klopt er iets niet aan je product, dan pas ik het aan. Werk buiten de afspraak offreer ik vooraf.",
        },
        { titel: "Vrij te gebruiken", tekst: "Op bol, Kaufland, je eigen webshop en social media." },
      ],
    },
    completeSet: {
      h2: "Eén product, een complete set",
      intro:
        "Alle beelden van het led-tuig uit mijn eigen shop. Naast sfeer laten ze zien hoe het werkt, wat erin zit en welke maat past: de vragen die een klant heeft voordat hij koopt.",
      beelden: SET_SRC.map((src, i) => ({ src, alt: SET_ALT.nl[i] })),
      onderschrift:
        "Deze set telt dertien beelden. Een productset bevat tien beelden plus een video; een complete set als deze maak ik op aanvraag.",
    },
    pakketten: {
      h2: "Pakketten",
      items: [
        {
          naam: "Proefbeeld",
          prijs: "Gratis",
          tekst: "Eén sfeerbeeld van één product. Zie eerst wat het wordt, zonder verplichting.",
          knop: "Proefbeeld aanvragen",
          subject: "Gratis proefbeeld",
        },
        {
          naam: "Productset",
          prijs: "Vanaf €150",
          tekst:
            "10 beelden plus één video van 10 tot 15 seconden, geleverd in web- en socialformaten. Meer producten, formaten of varianten in overleg.",
          knop: "Bestellen",
          subject: "Productbeelden per product",
        },
      ],
      voetnoot:
        "Prijzen zijn exclusief btw. 2 feedbackrondes inbegrepen; werk buiten de afspraak wordt vooraf geoffreerd. 50% vooraf, de rest bij levering in 1 tot 2 weken; bronbestanden op aanvraag. Elke maand nieuwe producten? Vraag naar een vast maandtarief.",
    },
    zoWerktHet: {
      h2: "Zo werkt het",
      stappen: [
        {
          nummer: "01",
          titel: "Je stuurt je productlink",
          tekst: "Plus drie tot vijf foto's van het echte product. Met je telefoon is prima.",
        },
        {
          nummer: "02",
          titel: "Ik maak je beelden en video",
          tekst:
            "Met AI, maar productgetrouw: kleur, vorm en details kloppen met wat je klant ontvangt. Een betere foto, geen mooiere versie van je product.",
        },
        {
          nummer: "03",
          titel: "Je zet ze op bol",
          tekst: "Binnen 1 tot 2 weken in je mail, in web- en socialformaten en klaar om te plaatsen.",
        },
      ],
    },
    vragen: {
      h2: "Vragen",
      items: [
        {
          vraag: "Mag dit op bol?",
          antwoord:
            "De beeldregels van bol gaan over wat je laat zien: je product eerlijk in beeld, en een hoofdfoto op wit zonder tekst of logo. Daar houd ik me aan. Voor advertenties vraagt bol een AI-label op fotorealistische AI-beelden; die versie krijg je erbij.",
        },
        {
          vraag: "Wat heb je van mij nodig?",
          antwoord: "De link naar je product op bol en drie tot vijf foto's van het echte product: van voren, opzij en een detail.",
        },
        {
          vraag: "Voor welke producten werkt het?",
          antwoord:
            "Het best voor fysieke producten met een duidelijke vorm, zoals dier, wonen, keuken, sport en accessoires. Twijfel je? Vraag een proefbeeld aan, dan zie je het meteen.",
        },
        {
          vraag: "Hoe betaal ik?",
          antwoord: "50% vooraf, de rest bij levering. Het proefbeeld is gratis.",
        },
      ],
    },
    afsluiter: {
      h2: "Stuur je productlink. Binnen twee werkdagen staat je proefbeeld in je mail.",
      ctaPrimary: "Vraag een gratis proefbeeld aan",
      ctaPrimarySubject: "Gratis proefbeeld",
      tekst:
        "Ook een eigen webshop naast bol, zodat je minder afhankelijk bent van de commissie? Die bouw ik ook. Vraag ernaar in dezelfde mail.",
    },
  },

  en: {
    meta: {
      title: "Product Images for Bol Sellers | Umber",
      description:
        "Hero image, lifestyle shots, an infographic and a short product video for your bestsellers on bol, no photoshoot required.",
      ogAlt: "Jack Russell terrier at night on a park path with a glowing blue LED harness",
    },
    eyebrow: "For sellers on bol",
    hero: {
      h1: "Product images and videos that sell on bol.",
      subtext: "Hero image, lifestyle shots, an infographic and a short product video for your bestsellers, no photoshoot required.",
      ctaPrimary: "Request a free trial image",
      ctaPrimarySubject: "Free trial image",
      ctaSecondary: "See the packages",
      note: "Made by a bol seller, for bol sellers.",
      voorAlt: "Phone photo of a blue LED dog harness held in a hand",
      voorCaption: "Before: phone photo of the real product",
      naAlt: "Jack Russell terrier at night on a park path with a glowing blue LED harness",
      naCaption: "After: AI lifestyle image of the same harness",
    },
    waarom: {
      h2: "Ten sellers, one supplier photo. Then the lowest price wins.",
      p1:
        "Many products appear on bol more than once, under different brand names and with exactly the same supplier photos. Your own images show what your product actually looks like in use, and make your listing recognisable among the rest.",
      p2:
        "I sell on bol, Kaufland and in my own webshop myself, and make all of my own product images. I use that same approach for your products. I know what bol wants to see, and what makes a buyer click.",
      signature: "Tibo Choquet, Umber Studio",
      cijfers: [
        { waarde: "358", label: "orders" },
        { waarde: "383", label: "products sold" },
        { waarde: "€14,600", label: "revenue" },
      ],
      footnote: "My own shop on bol, 1 September to 3 December 2026.",
    },
    watJeKrijgt: {
      h2: "What you get, per product",
      intro: "Ten images and a short video, ready to upload.",
      items: [
        {
          titel: "Hero image on white",
          tekst: "Following bol's image guidelines: white background, no text or logo, your product shot straight-on.",
        },
        {
          titel: "Lifestyle and detail shots",
          tekst: "Your product in use, plus close-ups of what a buyer wants to see: buckles, connectors, fabric.",
        },
        { titel: "Size chart or infographic", tekst: "Which size fits, or your key selling points in a single image." },
        { titel: "Product video", tekst: "One 10–15 second video, in web and social formats." },
        { titel: "Large format", tekst: "2000 by 2000 pixels, so buyers can zoom in on bol." },
        {
          titel: "Two rounds of feedback",
          tekst: "If something about your product isn't right, I'll fix it. Work beyond what we agreed is quoted in advance.",
        },
        { titel: "Free to use", tekst: "On bol, Kaufland, your own webshop and social media." },
      ],
    },
    completeSet: {
      h2: "One product, a complete set",
      intro:
        "All images of the LED harness from my own shop. Alongside mood, they show how it works, what's included and which size fits: the questions a buyer has before they purchase.",
      beelden: SET_SRC.map((src, i) => ({ src, alt: SET_ALT.en[i] })),
      onderschrift:
        "This set has thirteen images. A product set includes ten images plus a video; a complete set like this one is made on request.",
    },
    pakketten: {
      h2: "Packages",
      items: [
        {
          naam: "Trial image",
          prijs: "Free",
          tekst: "One lifestyle image of one product. See what it looks like first, no obligation.",
          knop: "Request a trial image",
          subject: "Free trial image",
        },
        {
          naam: "Product set",
          prijs: "From €150",
          tekst:
            "10 images + one 10–15 second video, delivered in web and social formats. More products, formats or variations by arrangement.",
          knop: "Order",
          subject: "Product images per product set",
        },
      ],
      voetnoot:
        "Prices are excl. VAT. 2 rounds of feedback included; work outside scope is quoted before it starts. 50% upfront, balance on delivery in 1–2 weeks; source files on request. New products every month? Ask about a flat monthly rate.",
    },
    zoWerktHet: {
      h2: "How it works",
      stappen: [
        {
          nummer: "01",
          titel: "You send your product link",
          tekst: "Plus three to five photos of the real product. Taken on your phone is fine.",
        },
        {
          nummer: "02",
          titel: "I make your images and video",
          tekst:
            "With AI, but true to the product: colour, shape and details match what your customer receives. A better photo, not a prettier version of your product.",
        },
        {
          nummer: "03",
          titel: "You put them on bol",
          tekst: "In your inbox within 1 to 2 weeks, in web and social formats and ready to publish.",
        },
      ],
    },
    vragen: {
      h2: "Questions",
      items: [
        {
          vraag: "Is this allowed on bol?",
          antwoord:
            "bol's image guidelines are about what you show: your product shown honestly, and a hero image on white without text or a logo. I stick to that. For ads, bol requires an AI label on photorealistic AI images; you'll get that version included.",
        },
        {
          vraag: "What do you need from me?",
          antwoord: "The link to your product on bol, and three to five photos of the real product: from the front, from the side and one detail shot.",
        },
        {
          vraag: "What kind of products does this work for?",
          antwoord:
            "Works best for physical products with a clear shape, such as pet, home, kitchen, sport and accessories. Not sure? Request a trial image and you'll see straight away.",
        },
        {
          vraag: "How do I pay?",
          antwoord: "50% upfront, the rest on delivery. The trial image is free.",
        },
      ],
    },
    afsluiter: {
      h2: "Send your product link. Your trial image will be in your inbox within two working days.",
      ctaPrimary: "Request a free trial image",
      ctaPrimarySubject: "Free trial image",
      tekst: "Want your own webshop alongside bol, so you're less dependent on commission? I build those too. Just ask in the same email.",
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = COPY[lang];
  return {
    title: meta.title,
    description: meta.description,
    alternates: localeAlternates(lang, "/bol"),
    openGraph: {
      type: "website",
      title: meta.title,
      description: meta.description,
      url: `${SITE_URL}${localeHref(lang, "/bol")}`,
      images: [
        {
          url: "/bol/na-ledtuig-nacht.webp",
          width: 1600,
          height: 1600,
          alt: meta.ogAlt,
        },
      ],
    },
  };
}

export default async function BolPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = COPY[lang];

  return (
    <>
      {/* 1 — Hero. Eerst de belofte in de displayschaal, dan pas beeld:
          dezelfde opbouw als de homepage. De voor/na-strook breekt onder
          de tekst uit de kolom naar de volle breedte, zoals de banden in
          Diensten, want dat contrast ís het argument. */}
      <section className="overflow-x-clip bg-bg px-6 pt-20 pb-section-sm sm:px-8 sm:pt-28 lg:px-12">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        {/* hyphens-auto: de Nederlandse kop is op displaygrootte breder dan
            de kolom op 320px; de Engelse kop breekt vanzelf op de spaties.
            <html lang> staat per taal goed (layout.tsx), dus de browser
            hyphenate't in de juiste taal. */}
        <h1 className="mt-8 max-w-[18ch] text-pretty hyphens-auto text-display">{t.hero.h1}</h1>

        <div className="mt-10 grid grid-cols-1 gap-y-8 lg:mt-14 lg:grid-cols-12 lg:gap-x-12">
          <p className="max-w-[48ch] text-lead text-ink-muted lg:col-span-7">{t.hero.subtext}</p>

          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={MAIL(t.hero.ctaPrimarySubject)} className={SOLID}>
                {t.hero.ctaPrimary}
              </a>
              <a href="#pakketten" className={ARROW}>
                {t.hero.ctaSecondary}
                <Pijl />
              </a>
            </div>
            <p className="mt-5 text-small text-ink-faint">{t.hero.note}</p>
          </div>
        </div>

        <div className="relative left-1/2 mt-14 w-screen -translate-x-1/2 lg:mt-20">
          <div className="grid grid-cols-2">
            <figure className="relative">
              <div className="relative aspect-[4/5] sm:aspect-square">
                <Image
                  src="/bol/voor-ledtuig-telefoonfoto.webp"
                  alt={t.hero.voorAlt}
                  fill
                  priority
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-6 pt-3 text-micro tracking-[0.1em] text-ink-faint uppercase sm:px-8 lg:px-12">
                {t.hero.voorCaption}
              </figcaption>
            </figure>
            <figure className="relative">
              <div className="relative aspect-[4/5] sm:aspect-square">
                <Image
                  src="/bol/na-ledtuig-nacht.webp"
                  alt={t.hero.naAlt}
                  fill
                  priority
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-6 pt-3 text-micro tracking-[0.1em] text-ink-faint uppercase sm:px-8 lg:px-12">
                {t.hero.naCaption}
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
                {t.waarom.h2}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
              <div className="max-w-[58ch] space-y-4 text-body text-ink-on-light-muted">
                <p className="text-pretty">{t.waarom.p1}</p>
                <p className="text-pretty">{t.waarom.p2}</p>
              </div>
              <p className="mt-6 font-display text-base text-ink-on-light-muted">{t.waarom.signature}</p>
            </div>
          </div>

          {/* Onder sm stapelen de cijfers: in drie kolommen is er op een
              smalle telefoon 75px per kolom en breekt "producten verkocht"
              uit zijn vak. */}
          <dl className="grid grid-cols-1 gap-x-6 gap-y-8 border-t border-border-on-light pb-section-sm sm:grid-cols-3 sm:gap-y-0 lg:pb-section">
            {t.waarom.cijfers.map((cijfer) => (
              <div key={cijfer.label} className="pt-8">
                <dt className="sr-only">{cijfer.label}</dt>
                <dd>
                  <span className="block font-display text-ink-on-light text-h2">{cijfer.waarde}</span>
                  <span className="mt-2 block text-small text-ink-on-light-muted">{cijfer.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="pb-10 text-micro text-ink-on-light-muted">{t.waarom.footnote}</p>
        </Container>
      </section>

      {/* 3 — Wat je krijgt. Haarlijnen boven elk item in plaats van
          omkaderde vakjes: dat is hoe de rest van de site een lijst zet.
          Zeven items in een 2/3-koloms raster laat de laatste rij met één
          item over ("Vrij te gebruiken" / "Free to use") — dat leest als
          een afsluitende regel, niet als een gat. */}
      <section aria-labelledby="wat-je-krijgt" className="bg-bg px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
        <h2 id="wat-je-krijgt" className="text-h1">
          {t.watJeKrijgt.h2}
        </h2>
        <p className="mt-6 max-w-[48ch] text-lead text-ink-muted">{t.watJeKrijgt.intro}</p>

        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {t.watJeKrijgt.items.map((item) => (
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
            {t.completeSet.h2}
          </h2>
          <p className="mt-6 max-w-[58ch] text-lead text-ink-muted">{t.completeSet.intro}</p>
        </div>

        <ul className="relative left-1/2 mt-12 grid w-screen -translate-x-1/2 grid-cols-2 gap-1 sm:grid-cols-4 lg:mt-16">
          {t.completeSet.beelden.map((beeld, i) => (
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

        <p className="mt-10 max-w-[58ch] px-6 text-small text-ink-faint sm:px-8 lg:px-12">{t.completeSet.onderschrift}</p>
      </section>

      {/* 5 — Pakketten. Twee kolommen gescheiden door haarlijnen, geen
          dozen: de prijs doet het werk, niet een rand eromheen. */}
      <section id="pakketten" aria-labelledby="pakketten-titel" className="bg-bg px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
        <h2 id="pakketten-titel" className="text-h1">
          {t.pakketten.h2}
        </h2>

        <ul className="mt-12 grid gap-y-12 sm:grid-cols-2 sm:gap-x-12 lg:mt-16">
          {t.pakketten.items.map((pakket) => (
            <li key={pakket.naam} className="flex flex-col border-t border-border-strong pt-8">
              <p className="text-xs tracking-[0.15em] text-ink-faint uppercase">{pakket.naam}</p>
              <p className="mt-4 font-display text-ink text-h2">{pakket.prijs}</p>
              <p className="mt-5 max-w-[38ch] flex-1 text-body text-ink-muted">{pakket.tekst}</p>
              <a href={MAIL(pakket.subject)} className={`${ARROW} mt-7 self-start`}>
                {pakket.knop}
                <Pijl />
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-14 max-w-[64ch] text-small text-ink-faint">{t.pakketten.voetnoot}</p>
      </section>

      {/* 6 — Zo werkt het. Grote nummers en haarlijnen, zoals de vier
          processtappen op de homepage. */}
      <section aria-labelledby="zo-werkt-het" className="bg-bg-raised px-6 py-section-sm sm:px-8 sm:py-section lg:px-12">
        <h2 id="zo-werkt-het" className="text-h1">
          {t.zoWerktHet.h2}
        </h2>

        <ol className="mt-12 grid gap-y-12 lg:mt-16 lg:grid-cols-3 lg:gap-x-12">
          {t.zoWerktHet.stappen.map((stap) => (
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
          {t.vragen.h2}
        </h2>

        <div className="mt-10 lg:mt-14">
          {t.vragen.items.map((item) => (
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
            {t.afsluiter.h2}
          </h2>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={MAIL(t.afsluiter.ctaPrimarySubject)} className={SOLID}>
              {t.afsluiter.ctaPrimary}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {site.email}
            </a>
          </div>

          <p className="mt-10 max-w-[58ch] text-body text-ink-muted">{t.afsluiter.tekst}</p>
        </div>
      </section>
    </>
  );
}
