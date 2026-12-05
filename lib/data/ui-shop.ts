import type { Locale } from "../i18n";

/**
 * Alle vaste tekst van de winkel: het blok op de homepage, het
 * overzicht, de boekpagina, de bedankpagina en het formulier voor een
 * kwijtgeraakte link.
 *
 * Apart van ui.ts omdat het er anders twee keer zo lang van wordt, en
 * omdat dit het enige deel van de site is waar geld omgaat — dan is het
 * prettig als alle woorden eromheen op één plek staan.
 *
 * Wat tussen accolades staat wordt ingevuld: {title}, {label}, {date},
 * {price}, {count}, {caption}.
 */
export interface ShopUi {
  /** Het boekblok op de homepage. */
  feature: { eyebrow: string; view: string };
  /** Gedeeld door elke plek waar een prijs staat. */
  price: { inclVat: string; saleUntil: string; upcoming: string; coverAlt: string };
  index: { title: string; metaDescription: string; intro: string; morePrefix: string; moreSuffix: string };
  book: {
    backToShop: string;
    delivery: string;
    seeSample: string;
    forWho: string;
    yesIf: string;
    noIf: string;
    whatYouLearn: string;
    whatYouLearnIntro: string;
    lookInside: string;
    lookInsideIntro: string;
    sampleHeading: string;
    sampleIntro: string;
    sampleButton: string;
    whatsInside: string;
    specLength: string;
    specFile: string;
    specReadOn: string;
    specLanguage: string;
    pagesUnit: string;
    readOnValue: string;
    languageValue: string;
    tabletNote: string;
    tabletAlt: string;
    whatYouNeed: string;
    faqHeading: string;
    aboutHeading: string;
    about: string[];
    buyHeading: string;
    buyIntro: string;
    afterSale: string;
    notFound: string;
  };
  buy: { label: string; busy: string; failed: string; failedNetwork: string };
  viewer: { previous: string; next: string; badge: string };
  thanks: {
    metaTitle: string;
    heading: string;
    paid: string;
    /** Met de titel van het boek erin, als Stripe hem teruggaf. */
    paidWith: string;
    alsoByMail: string;
    /** Met het adres erin waar de mail naartoe ging. */
    alsoByMailTo: string;
    download: string;
    checkMail: string;
    pendingBody: string;
    noMailHeading: string;
    noMailPrefix: string;
    lostLink: string;
    noMailMiddle: string;
    noMailSuffix: string;
  };
  lost: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    intro: string;
    button: string;
    busy: string;
    failed: string;
    failedNetwork: string;
    helpPrefix: string;
    helpSuffix: string;
  };
}

export const shopUi: Record<Locale, ShopUi> = {
  nl: {
    feature: { eyebrow: "Nieuw: het boek", view: "Bekijk het boek" },
    price: {
      inclVat: "incl. btw",
      saleUntil: "{label} t/m {date}",
      upcoming: "{label}-actie vanaf {date}: {price}",
      coverAlt: "Omslag van {title}",
    },
    index: {
      title: "Shop",
      metaDescription:
        "Praktische gidsen van Umber Studio. Nu: Gewoon beginnen met AI, de stap-voor-stapgids voor 60-plussers.",
      intro: "Boeken die je meteen kunt gebruiken. Je koopt ze hier, je krijgt ze direct per mail.",
      morePrefix: "Er komen er meer bij. Wil je het weten? Mail me op",
      moreSuffix: ".",
    },
    book: {
      backToShop: "Terug naar de shop",
      delivery: "Direct na betaling in je mailbox · PDF · betaal met iDEAL",
      seeSample: "Bekijk eerst gratis een voorbeeld",
      forWho: "Is dit iets voor jou?",
      yesIf: "Ja, als je dit herkent",
      noIf: "Nee, dit boek is niet voor je als",
      whatYouLearn: "Wat je leert",
      whatYouLearnIntro:
        "Negen korte hoofdstukken. Elk hoofdstuk eindigt met iets wat je zelf hebt gemaakt.",
      lookInside: "Kijk in het boek",
      lookInsideIntro: "Acht echte pagina's uit het boek. Zo ziet een opdracht eruit.",
      sampleHeading: "Lees eerst gratis een stuk",
      sampleIntro:
        "Het voorbeeld is 17 pagina's: de inleiding en het hele eerste hoofdstuk. Je hoeft geen e-mailadres achter te laten, je kunt het meteen openen.",
      sampleButton: "Download het gratis voorbeeld (PDF)",
      whatsInside: "Wat zit erin",
      specLength: "Omvang",
      specFile: "Bestand",
      specReadOn: "Lezen op",
      specLanguage: "Taal",
      pagesUnit: "{count} pagina's",
      readOnValue: "Tablet, telefoon, computer of uitgeprint",
      languageValue: "Nederlands",
      tabletNote: "Veel lezers leggen het boek op een tablet naast zich.",
      tabletAlt: "{title} op een tablet: {caption}",
      whatYouNeed: "Wat heb je nodig",
      faqHeading: "Veelgestelde vragen",
      aboutHeading: "Wie dit boek maakte",
      about: [
        "Ik ben Tibo, van Umber Studio. Ik werk elke dag met AI: voor video, voor websites en voor foto's.",
        "Ik maakte deze gids omdat uitleg over AI voor beginners onnodig ingewikkeld is. Alles in het boek heb ik zelf gedaan voordat het erin kwam: de schermafbeeldingen en de voorbeeldantwoorden komen uit echte gesprekken met de app.",
      ],
      buyHeading: "Gewoon beginnen",
      buyIntro:
        "Je krijgt het boek direct na je betaling per mail. De downloadlink blijft 60 dagen werken.",
      afterSale: "Daarna is de prijs weer {price}, vanaf {date}.",
      notFound: "Niet gevonden — Umber",
    },
    buy: {
      label: "Koop het boek",
      busy: "Een moment…",
      failed: "Afrekenen lukt nu niet.",
      failedNetwork: "Afrekenen lukt nu niet. Controleer je internet en probeer het nog eens.",
    },
    viewer: { previous: "Vorige pagina", next: "Volgende pagina", badge: "Voorbeeld" },
    thanks: {
      metaTitle: "Bedankt voor je bestelling — Umber",
      heading: "Bedankt voor je bestelling",
      paid: "Je betaling is gelukt.",
      paidWith: "Je betaling is gelukt en {title} staat klaar.",
      alsoByMail:
        "Je krijgt het boek ook per mail. Zie je niets? Kijk dan even in je map ongewenste mail. De link in die mail blijft 60 dagen werken.",
      alsoByMailTo:
        "Je krijgt het boek ook per mail, op {email}. Zie je niets? Kijk dan even in je map ongewenste mail. De link in die mail blijft 60 dagen werken.",
      download: "Download het boek nu (PDF)",
      checkMail: "Check je mail.",
      pendingBody:
        "Zodra je betaling binnen is, sturen we het boek naar het e-mailadres dat je hebt ingevuld. Dat is meestal binnen een minuut. Zie je niets? Kijk dan even in je map ongewenste mail.",
      noMailHeading: "Geen mail gekregen?",
      noMailPrefix: "Vraag een nieuwe link aan op",
      lostLink: "Link kwijt?",
      noMailMiddle: "of mail me op",
      noMailSuffix: ". Ik antwoord zelf.",
    },
    lost: {
      metaTitle: "Link kwijt? — Umber",
      metaDescription: "Vraag een nieuwe downloadlink aan voor een boek dat je bij Umber hebt gekocht.",
      heading: "Link kwijt?",
      intro:
        "Geen probleem. Vul hieronder het e-mailadres in waarmee je hebt betaald. Je krijgt dan een nieuwe link, die weer 60 dagen werkt.",
      button: "Stuur mij een nieuwe link",
      busy: "Versturen…",
      failed: "Dat lukte niet. Probeer het zo nog eens.",
      failedNetwork: "Dat lukte niet. Controleer je internet en probeer het nog eens.",
      helpPrefix: "Lukt het zo niet? Mail me op",
      helpSuffix: ", dan stuur ik je het boek met de hand.",
    },
  },

  en: {
    feature: { eyebrow: "New: the book", view: "View the book" },
    price: {
      inclVat: "incl. VAT",
      saleUntil: "{label} until {date}",
      upcoming: "{label} sale from {date}: {price}",
      coverAlt: "Cover of {title}",
    },
    index: {
      title: "Shop",
      metaDescription:
        "Practical guides from Umber Studio. Out now: Gewoon beginnen met AI, the step-by-step guide for over-60s, written in Dutch.",
      intro: "Books you can use straight away. You buy them here and they arrive by email at once.",
      morePrefix: "More are on the way. Want to know when? Email me at",
      moreSuffix: ".",
    },
    book: {
      backToShop: "Back to the shop",
      delivery: "In your inbox right after payment · PDF · pay by iDEAL or card",
      seeSample: "Read a free sample first",
      forWho: "Is this for you?",
      yesIf: "Yes, if this sounds like you",
      noIf: "No, this book is not for you if",
      whatYouLearn: "What you learn",
      whatYouLearnIntro: "Nine short chapters. Each one ends with something you have made yourself.",
      lookInside: "Look inside the book",
      lookInsideIntro: "Eight real pages from the book. This is what an exercise looks like.",
      sampleHeading: "Read part of it free first",
      sampleIntro:
        "The sample is 17 pages: the introduction and the whole first chapter. You do not have to leave an email address, you can open it straight away.",
      sampleButton: "Download the free sample (PDF)",
      whatsInside: "What is in it",
      specLength: "Length",
      specFile: "File",
      specReadOn: "Read on",
      specLanguage: "Language",
      pagesUnit: "{count} pages",
      readOnValue: "Tablet, phone, computer or printed",
      languageValue: "Dutch",
      tabletNote: "Many readers keep the book open on a tablet beside them.",
      tabletAlt: "{title} on a tablet: {caption}",
      whatYouNeed: "What you need",
      faqHeading: "Frequently asked questions",
      aboutHeading: "Who made this book",
      about: [
        "I am Tibo, of Umber Studio. I work with AI every day: for video, for websites and for photographs.",
        "I made this guide because explanations of AI for beginners are needlessly complicated. Everything in the book I did myself before it went in: the screenshots and the example answers come from real conversations with the app.",
      ],
      buyHeading: "Just get started",
      buyIntro: "You get the book by email right after you pay. The download link keeps working for 60 days.",
      afterSale: "After that the price goes back to {price}, from {date}.",
      notFound: "Not found — Umber",
    },
    buy: {
      label: "Buy the book",
      busy: "One moment…",
      failed: "Checkout is not working right now.",
      failedNetwork: "Checkout is not working right now. Check your connection and try again.",
    },
    viewer: { previous: "Previous page", next: "Next page", badge: "Sample" },
    thanks: {
      metaTitle: "Thank you for your order — Umber",
      heading: "Thank you for your order",
      paid: "Your payment went through.",
      paidWith: "Your payment went through and {title} is ready.",
      alsoByMail:
        "You will also get the book by email. Nothing there? Have a look in your junk mail. The link in that email keeps working for 60 days.",
      alsoByMailTo:
        "You will also get the book by email, at {email}. Nothing there? Have a look in your junk mail. The link in that email keeps working for 60 days.",
      download: "Download the book now (PDF)",
      checkMail: "Check your email.",
      pendingBody:
        "As soon as your payment comes in we send the book to the email address you entered, usually within a minute. Nothing there? Have a look in your junk mail.",
      noMailHeading: "No email?",
      noMailPrefix: "Ask for a new link at",
      lostLink: "Lost your link?",
      noMailMiddle: "or email me at",
      noMailSuffix: ". I answer personally.",
    },
    lost: {
      metaTitle: "Lost your link? — Umber",
      metaDescription: "Request a new download link for a book you bought from Umber.",
      heading: "Lost your link?",
      intro:
        "No problem. Enter the email address you paid with below and you will get a new link, good for another 60 days.",
      button: "Send me a new link",
      busy: "Sending…",
      failed: "That did not work. Try again in a moment.",
      failedNetwork: "That did not work. Check your connection and try again.",
      helpPrefix: "Still not working? Email me at",
      helpSuffix: " and I will send you the book by hand.",
    },
  },
};
