import type { Locale } from "../i18n";

/**
 * De vaste schermteksten: navigatie, knoppen, kopjes die in een component
 * staan in plaats van in een inhoudsbestand.
 *
 * De inhoud van de pagina's zelf staat niet hier maar bij zijn eigen
 * gegevens (site.ts, services.ts, studies.ts, products.ts), elk per taal.
 * Dit bestand gaat alleen over het meubilair eromheen.
 *
 * De ankers (`/#services`) blijven Engels: dat zijn technische id's die
 * in de secties staan en door `useActiveSection` worden gelezen. Ze
 * verschijnen nergens als leesbare tekst.
 */
export interface UiCopy {
  nav: { label: string; href: string }[];
  menuLabel: string;
  /** Wat de taalknop aankondigt voor een schermlezer. */
  switchLanguage: string;
  footer: {
    privacy: string;
    terms: string;
    /** Staat alleen op de Engelse pagina's: de juridische teksten zijn
     *  Nederlands en blijven leidend. */
    legalNote: string | null;
  };
  skipToContent: string;
  /** Staat onder elke prijs bij Diensten. */
  vatNote: string;
  /** De vaste kopjes op de studiepagina's. */
  studies: {
    role: string;
    tools: string;
    year: string;
    count: string;
    brief: string;
    approach: string;
    brand: string;
    theSet: string;
    film: string;
    previous: string;
    next: string;
    styles: string;
    seasons: string;
    sector: string;
    delivered: string;
    allStudies: string;
    /** {count} wordt vervangen door het aantal studies. */
    seeAll: string;
  };
  /** De vaste kopjes op de werkpagina's. */
  work: {
    heading: string;
    role: string;
    client: string;
    tools: string;
    site: string;
    credits: string;
    context: string;
    approach: string;
    outcome: string;
    allWork: string;
    visit: string;
    medium: { film: string; web: string; product: string; research: string };
  };
}

const navHrefs = ["/#services", "/#studies", "/#work", "/shop", "/#about", "/#contact"];

export const ui: Record<Locale, UiCopy> = {
  nl: {
    nav: ["Diensten", "Studies", "Werk", "Shop", "Over", "Contact"].map((label, i) => ({
      label,
      href: navHrefs[i],
    })),
    menuLabel: "Menu",
    switchLanguage: "Switch to English",
    footer: {
      privacy: "Privacy",
      terms: "Voorwaarden",
      legalNote: null,
    },
    skipToContent: "Naar de inhoud",
    vatNote: "Excl. btw",
    studies: {
      role: "Rol",
      tools: "Tools",
      year: "Jaar",
      count: "Studies",
      brief: "Briefing",
      approach: "Aanpak",
      brand: "Merk",
      theSet: "De set",
      film: "Film",
      previous: "Vorige",
      next: "Volgende",
      styles: "Stijlen",
      seasons: "Seizoenen",
      sector: "Sector",
      delivered: "Geleverd",
      allStudies: "Alle studies",
      seeAll: "Bekijk alle {count} studies",
    },
    work: {
      heading: "Geselecteerd werk",
      role: "Rol",
      client: "Opdrachtgever",
      tools: "Tools",
      site: "Site",
      credits: "Credits",
      context: "Context",
      approach: "Aanpak",
      outcome: "Resultaat",
      allWork: "Al het werk",
      visit: "Bezoeken \u2197",
      medium: { film: "Film", web: "Website", product: "Product", research: "Onderzoek" },
    },
  },
  en: {
    nav: ["Services", "Studies", "Work", "Shop", "About", "Contact"].map((label, i) => ({
      label,
      href: navHrefs[i],
    })),
    menuLabel: "Menu",
    switchLanguage: "Schakel over naar Nederlands",
    footer: {
      privacy: "Privacy",
      terms: "Terms & conditions",
      legalNote: "Privacy and terms are published in Dutch; the Dutch text is the binding one.",
    },
    skipToContent: "Skip to content",
    vatNote: "Excl. VAT",
    studies: {
      role: "Role",
      tools: "Tools",
      year: "Year",
      count: "Studies",
      brief: "Brief",
      approach: "Approach",
      brand: "Brand",
      theSet: "The set",
      film: "Film",
      previous: "Previous",
      next: "Next",
      styles: "Styles",
      seasons: "Seasons",
      sector: "Sector",
      delivered: "Delivered",
      allStudies: "All studies",
      seeAll: "See all {count} studies",
    },
    work: {
      heading: "Selected work",
      role: "Role",
      client: "Client",
      tools: "Tools",
      site: "Site",
      credits: "Credits",
      context: "Context",
      approach: "Approach",
      outcome: "Outcome",
      allWork: "All work",
      visit: "Visit \u2197",
      medium: { film: "Film", web: "Website", product: "Product", research: "Research" },
    },
  },
};
