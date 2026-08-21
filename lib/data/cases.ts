import type { CaseStudy } from "../types";

// LET OP: fictieve voorbeeldcases. NIET publiceren. Vervang door echt werk.
//
// Atelier Noir, Kade Koffie, Veldwaarts en Hout & Huid zijn verzonnen
// klantnamen — puur om te tonen hoe een case-layout eruitziet. Ze hebben
// `isPlaceholder: true` en krijgen daardoor een zichtbare "VOORBEELD"-
// markering in de UI (zie CaseCard.tsx en app/work/[slug]/page.tsx), zodat
// dit onmogelijk per ongeluk als echt klantwerk gelezen kan worden.
// "Eigen webshop — productcontent" is wél echt (lopend werk van de maker
// zelf) en krijgt daarom `isPlaceholder: false`, zonder markering.
export const cases: CaseStudy[] = [
  {
    slug: "atelier-noir-productvideo",
    titel: "Atelier Noir — productvideo's",
    type: "content",
    omschrijving:
      "Een serie AI-gegenereerde productvideo's voor een sieradenmerk, gebouwd om conversie op de productpagina te verhogen.",
    rolResultaat: "Content & concept — placeholder-resultaat: nog aan te vullen.",
    isPlaceholder: true,
    inhoud: [
      "Dit is placeholder-inhoud voor de case-detailpagina. Hier komt straks een korte beschrijving van de opdracht, de aanpak en het resultaat.",
      "Vervang dit blok door echte tekst, beeldmateriaal en (waar mogelijk) meetbare resultaten zodra het echte werk beschikbaar is.",
    ],
  },
  {
    slug: "kade-koffie-webshop",
    titel: "Kade Koffie — webshop",
    type: "site",
    omschrijving:
      "Een snelle, rustige webshop voor een koffiebranderij, met de content en fotografie geïntegreerd in hetzelfde ontwerp.",
    rolResultaat: "Design & development — placeholder-resultaat: nog aan te vullen.",
    isPlaceholder: true,
    inhoud: [
      "Dit is placeholder-inhoud voor de case-detailpagina. Hier komt straks een korte beschrijving van de opdracht, de aanpak en het resultaat.",
      "Vervang dit blok door echte tekst, beeldmateriaal en (waar mogelijk) meetbare resultaten zodra het echte werk beschikbaar is.",
    ],
  },
  {
    slug: "veldwaarts-campagnebeelden",
    titel: "Veldwaarts — campagnebeelden",
    type: "content",
    omschrijving:
      "Een set AI-productbeelden voor een outdoormerk, ingezet op de website en social kanalen tijdens een seizoenscampagne.",
    rolResultaat: "Content & artdirection — placeholder-resultaat: nog aan te vullen.",
    isPlaceholder: true,
    inhoud: [
      "Dit is placeholder-inhoud voor de case-detailpagina. Hier komt straks een korte beschrijving van de opdracht, de aanpak en het resultaat.",
      "Vervang dit blok door echte tekst, beeldmateriaal en (waar mogelijk) meetbare resultaten zodra het echte werk beschikbaar is.",
    ],
  },
  {
    slug: "hout-en-huid-landingspagina",
    titel: "Hout & Huid — landingspagina",
    type: "site",
    omschrijving:
      "Eén scherpe landingspagina rond een productlancering, gebouwd om binnen enkele weken live te kunnen staan.",
    rolResultaat: "Design & development — placeholder-resultaat: nog aan te vullen.",
    isPlaceholder: true,
    inhoud: [
      "Dit is placeholder-inhoud voor de case-detailpagina. Hier komt straks een korte beschrijving van de opdracht, de aanpak en het resultaat.",
      "Vervang dit blok door echte tekst, beeldmateriaal en (waar mogelijk) meetbare resultaten zodra het echte werk beschikbaar is.",
    ],
  },
  {
    slug: "eigen-webshop-producten",
    titel: "Eigen webshop — productcontent",
    type: "content",
    omschrijving:
      "De eigen producten van de maker, gebruikt als proeftuin voor nieuwe content-technieken voordat ze bij klanten worden ingezet.",
    rolResultaat: "Content, concept & verkoop — placeholder-resultaat: nog aan te vullen.",
    isPlaceholder: false,
    inhoud: [
      "Dit is placeholder-inhoud voor de case-detailpagina — bedoeld om straks te vervangen door echte producten en resultaten uit de eigen webshop.",
      "Precies dit is de wedge uit de positionering: eerst zelf getest en verkocht, dan pas aangeboden aan klanten.",
    ],
  },
];
