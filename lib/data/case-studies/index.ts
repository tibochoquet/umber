import type { Case } from "../../types";
import { theFirstShot } from "./the-first-shot";
import { musicPrototype } from "./music-prototype";
import { betweenRealAndMade } from "./between-real-and-made";
import { clothingBrandCommercial } from "./clothing-brand-commercial";
import { musicVideoChihiro } from "./music-video-chihiro";
import { dailyPetGoods } from "./daily-pet-goods";
import { magicHalloweenProps } from "./magic-halloween-props";
import { saveurSavoir } from "./saveur-savoir";

// Nieuw, echt case-model — zie lib/types.ts (Case) voor waarom dit een
// APART bestand is naast lib/data/cases.ts (de placeholders). Niets hier
// wordt nog gerenderd; Phase 2 wiert dit in en verwijdert de placeholders.
//
// Niet gebouwd als case, bewuste keuze — zie CONTENT-TODO.md:
//   - tibo-choquet-portfolio: harvest wél gedaan (staging-URL kon
//     verdwijnen), maar de inhoud (schoolportfolio, NPO3FM-stage,
//     game-sounddesign) weerspiegelt de oude "AV-generalist"-positionering
//     die je expliciet niet meer wilt. Niet geïntegreerd zonder akkoord.
//   - showreel: expliciet uitgesloten door de brief zelf.
export const caseStudies: Case[] = [
  theFirstShot,
  musicPrototype,
  betweenRealAndMade,
  clothingBrandCommercial,
  musicVideoChihiro,
  dailyPetGoods,
  magicHalloweenProps,
  saveurSavoir,
];

export function getCaseBySlug(slug: string): Case | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function getLeadCases(): Case[] {
  return caseStudies.filter((c) => c.tier === "lead");
}

export function getSupportingCases(): Case[] {
  return caseStudies.filter((c) => c.tier === "supporting");
}
