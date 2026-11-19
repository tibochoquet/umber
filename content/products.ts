// The shop's single source of truth. Adding a product is adding an entry
// here; nothing else in /shop is hardcoded to one book.
//
// Every fact about the book below (page count, chapter titles, the time
// per chapter, what you need) is taken from the PDF itself — see
// scripts/book/extract-text.mjs, which is how it was read out. Nothing
// here is estimated.

export interface Chapter {
  /** Printed as a plain number. The book itself numbers them 1 to 9. */
  number: number;
  title: string;
  /** Exactly as the book states it on the chapter opener. */
  time: string;
  summary: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Review {
  quote: string;
  name: string;
  /** 1 to 5. Only ever set from a review that was actually given. */
  rating?: number;
}

export interface SalePeriod {
  label: string;
  priceCents: number;
  /** ISO 8601 with an explicit offset. Europe/Amsterdam is +01:00 in
   *  November, so these are written out rather than computed. */
  startsAt: string;
  endsAt: string;
}

export interface Product {
  slug: string;
  title: string;
  subtitle: string;
  /** One sentence. Used on the card, the hero and the homepage block. */
  promise: string;
  /** Longer, for metadata and the shop card. */
  description: string;
  priceCents: number;
  currency: "eur";
  sale: SalePeriod | null;
  /** What the buyer receives, named plainly. */
  format: string;
  pages: number;
  chapters: Chapter[];
  extras: string[];
  requirements: string[];
  forYou: string[];
  notForYou: string[];
  faq: Faq[];
  /** Empty until someone has actually bought the book and written
   *  something. The reviews section does not render while this is empty,
   *  and nothing in here may be invented. */
  reviews: Review[];
  /** Path inside the private blob store, never under /public. */
  fileKey: string;
  downloadFilename: string;
  samplePath: string;
  coverImage: string;
  /** Pages rendered out of the PDF by scripts/book/render-pages.mjs. */
  preview: { src: string; width: number; height: number; caption: string }[];
}

export const products: Product[] = [
  {
    slug: "gewoon-beginnen-met-ai",
    title: "Gewoon beginnen met AI",
    subtitle: "De stap-voor-stapgids voor 60-plussers",
    promise:
      "Leer AI gebruiken met opdrachten die je letterlijk kunt overnemen, in je eigen tempo, zonder dat je er iets voor hoeft te betalen.",
    description:
      "Een praktische gids van 71 pagina's voor 60-plussers die AI willen leren gebruiken. Negen korte hoofdstukken, opdrachten die je zo kunt overnemen en echte voorbeelden. Alles werkt met de gratis versie van Gemini.",
    priceCents: 1995,
    currency: "eur",
    sale: {
      label: "Black Friday",
      priceCents: 1495,
      startsAt: "2026-11-27T00:00:00+01:00",
      endsAt: "2026-11-30T23:59:59+01:00",
    },
    format: "PDF",
    pages: 71,
    chapters: [
      {
        number: 1,
        title: "Je eerste gesprek met AI",
        time: "ongeveer 45 minuten",
        summary: "Praten met een AI-assistent en vragen stellen die goede antwoorden opleveren.",
      },
      {
        number: 2,
        title: "Laat AI meeschrijven",
        time: "ongeveer 45 minuten",
        summary: "Mails, brieven, kaartjes en lastige berichten.",
      },
      {
        number: 3,
        title: "Hulp bij alledaagse dingen",
        time: "ongeveer 45 minuten",
        summary: "Reizen, recepten, planningen, en brieven of formulieren begrijpen.",
      },
      {
        number: 4,
        title: "Oude foto's herstellen en inkleuren",
        time: "30 tot 45 minuten",
        summary: "Familiefoto's weer scherp, zonder krassen en in kleur.",
      },
      {
        number: 5,
        title: "Mooiere foto's en eigen kaarten",
        time: "ongeveer 45 minuten",
        summary: "Foto's verbeteren en zelf een uitnodiging of wenskaart maken.",
      },
      {
        number: 6,
        title: "Een filmpje voor de familie",
        time: "ongeveer een uur",
        summary: "Een kort filmpje voor een verjaardag, jubileum of reünie.",
      },
      {
        number: 7,
        title: "Een eenvoudige website",
        time: "ongeveer anderhalf uur",
        summary: "Een pagina voor je club, hobby of bedrijfje.",
      },
      {
        number: 8,
        title: "Veilig blijven",
        time: "ongeveer 30 minuten",
        summary: "Nepberichten, nepfoto's, nagemaakte stemmen en je privacy.",
      },
      {
        number: 9,
        title: "Bijblijven zonder stress",
        time: "ongeveer 20 minuten",
        summary: "Hoe je bijblijft terwijl alles snel verandert.",
      },
    ],
    extras: [
      "Een promptkaart met de beste opdrachten op één blad, om uit te printen.",
      "Een woordenlijst die AI-woorden uitlegt in gewone taal.",
      "Een hoofdstuk 'Als het niet lukt', met oplossingen voor de meest voorkomende problemen.",
      "Opdrachten die je kunt kopiëren en plakken, met [haakjes] voor je eigen situatie.",
      "Elk hoofdstuk eindigt met een checklist, zodat je weet dat je het hebt.",
    ],
    requirements: [
      "Een smartphone, tablet of computer met internet.",
      "Een gratis Google-account. Heb je Gmail of een Android-telefoon, dan heb je er al een.",
      "Per hoofdstuk twintig minuten tot anderhalf uur.",
      "Geen geld: alles in het boek werkt met de gratis versie.",
    ],
    forYou: [
      "Je wilt AI leren gebruiken, maar uitleg op internet gaat je te snel.",
      "Je leert het liefst door iets te doen, niet door erover te lezen.",
      "Je wilt weten wat je wel en niet moet delen, en hoe je nepberichten herkent.",
      "Je wilt oude familiefoto's herstellen of een filmpje maken voor een feest.",
      "Of je geeft het cadeau aan je vader of moeder.",
    ],
    notForYou: [
      "Je werkt al dagelijks met ChatGPT of Gemini. Dan staat er weinig nieuws in.",
      "Je zoekt uitleg over programmeren of AI voor je werk.",
      "Je wilt een video-cursus. Dit is een boek om bij te zitten en te doen.",
    ],
    faq: [
      {
        question: "Heb ik een betaald abonnement nodig?",
        answer:
          "Nee. Alles in het boek werkt met de gratis versie van Gemini. Krijg je een melding om te 'upgraden'? Die kun je wegklikken. Achterin staat wel een hoofdstuk over betaalde tools, voor als je later meer wilt.",
      },
      {
        question: "Kan ik het uitprinten?",
        answer:
          "Ja. Het is een gewone PDF zonder beveiliging, dus je kunt hem helemaal of per pagina uitprinten. De promptkaart achterin is er juist op gemaakt om uit te printen en naast je telefoon te leggen.",
      },
      {
        question: "Op welk apparaat kan ik het lezen?",
        answer:
          "Op je telefoon, tablet, laptop of computer. Een PDF opent overal. Veel mensen lezen hem op een tablet naast zich, terwijl ze de opdrachten op hun telefoon doen.",
      },
      {
        question: "Hoe krijg ik het boek?",
        answer:
          "Direct na je betaling krijg je een mail met een downloadknop. Meestal is dat binnen een minuut. Zie je niks? Kijk dan even in je map ongewenste mail.",
      },
      {
        question: "Ik ben mijn link kwijt. Wat nu?",
        answer:
          "Geen probleem. Vul je e-mailadres in op de pagina 'Link kwijt?' en je krijgt een nieuwe link. De link uit je mail blijft 60 dagen werken, dus je kunt het boek ook later nog een keer downloaden.",
      },
      {
        question: "Is betalen veilig?",
        answer:
          "Ja. Je betaalt via Stripe, met iDEAL of je kaart. Umber ziet je rekeningnummer of kaartgegevens nooit; die blijven bij Stripe.",
      },
      {
        question: "Wat als het me niet lukt?",
        answer:
          "Mail me. Achterin het boek staat ook een hoofdstuk 'Als het niet lukt' met de meest voorkomende problemen. En lukt het echt niet? Dan krijg je binnen 14 dagen je geld terug.",
      },
      {
        question: "Kan ik het cadeau geven?",
        answer:
          "Ja. Bij het afrekenen kun je een tweede e-mailadres invullen. De mail met het boek gaat dan ook daarheen.",
      },
    ],
    reviews: [],
    fileKey: "boeken/gewoon-beginnen-met-ai.pdf",
    downloadFilename: "Gewoon-beginnen-met-AI.pdf",
    samplePath: "/shop/gewoon-beginnen-met-ai-voorbeeld.pdf",
    coverImage: "/shop/boek/p01-omslag.webp",
    preview: [
      { src: "/shop/boek/p01-omslag.webp", width: 1100, height: 1557, caption: "De omslag" },
      { src: "/shop/boek/p08-hoofdstuk-1.webp", width: 1100, height: 1557, caption: "Zo begint elk hoofdstuk" },
      { src: "/shop/boek/p10-vraagrecept.webp", width: 1100, height: 1557, caption: "Opdrachten die je kunt overnemen" },
      { src: "/shop/boek/p13-doorvragen.webp", width: 1100, height: 1557, caption: "Doorvragen en controleren" },
      { src: "/shop/boek/p31-foto-herstellen.webp", width: 1100, height: 1557, caption: "Een oude foto, voor en na" },
      { src: "/shop/boek/p33-opdracht-herstellen.webp", width: 1100, height: 1557, caption: "De opdracht om te herstellen" },
      { src: "/shop/boek/p45-uitnodiging.webp", width: 1100, height: 1557, caption: "Zelf een uitnodiging maken" },
      { src: "/shop/boek/p67-promptkaart.webp", width: 1100, height: 1557, caption: "De promptkaart, om uit te printen" },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
