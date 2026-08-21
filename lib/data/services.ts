import type { Service } from "../types";

// Bewuste hiërarchie: de primaire dienst (AI-productcontent) krijgt het
// meeste visuele gewicht in Diensten.tsx — dit is geen platte lijst van
// gelijke items, precies zoals de brief vraagt.
export const services: Service[] = [
  {
    tier: "primary",
    titel: "AI-productcontent",
    omschrijving:
      "Video's en afbeeldingen voor webshops en merken — content die gemaakt is om te verkopen, niet om alleen mooi te ogen.",
  },
  {
    tier: "secondary",
    titel: "Websites & landingspagina's",
    omschrijving:
      "Snelle, doordachte sites en landingspagina's die de content waarmaken waar ze op leunen.",
  },
  {
    tier: "onRequest",
    titel: "Apps, documenten & AI-oplossingen op maat",
    omschrijving: "In overleg — voor vraagstukken die niet in een standaard hokje passen.",
  },
];
