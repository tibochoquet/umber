import type { Case } from "../../types";
import { theFirstShot } from "./the-first-shot";
import { musicPrototype } from "./music-prototype";
import { betweenRealAndMade } from "./between-real-and-made";
import { clothingBrandCommercial } from "./clothing-brand-commercial";
import { musicVideoChihiro } from "./music-video-chihiro";
import { dailyPetGoods } from "./daily-pet-goods";
import { magicHalloweenProps } from "./magic-halloween-props";
import { saveurSavoir } from "./saveur-savoir";

// Real case-study content model. See lib/types.ts (Case).
//
// Not built as a case, deliberately — see CONTENT-TODO.md:
//   - tibo-choquet-portfolio: harvested (the staging URL could disappear),
//     but its content (school portfolio, NPO 3FM internship, game sound
//     design) reflects the old "AV generalist" positioning this site is
//     explicitly moving away from. Not integrated without sign-off.
//   - showreel: explicitly excluded by the content brief itself.
// Carousel line-up (tier: "lead") is Daily Pet Goods, Between Real and
// Made, Magic Halloween Props, Saveur & Savoir — getLeadCases() preserves
// this array's order, so their position here is also their position in
// the carousel.
//
// The First Shot and Music Prototype are status: "draft" on request, so
// no supporting case is published any more and Selected Work is the
// carousel alone. Work.tsx already guards on that, so the row under it
// simply doesn't render.
export const caseStudies: Case[] = [
  dailyPetGoods,
  betweenRealAndMade,
  magicHalloweenProps,
  saveurSavoir,
  theFirstShot,
  musicPrototype,
  clothingBrandCommercial,
  musicVideoChihiro,
];

// A case with status: "draft" must never render, and a literal "TODO"
// string must never reach a published page. This runs at module load, so
// a violation fails `next build` loudly instead of shipping quietly.
function assertPublishableCasesAreClean(cases: Case[]) {
  for (const c of cases) {
    if (c.status === "draft") continue;
    const stringFields = [
      c.title,
      c.summary,
      c.poster,
      String(c.year),
      c.client ?? "",
      c.liveUrl ?? "",
      c.body.context,
      c.body.approach,
      c.body.outcome,
      ...c.role,
      ...c.tools,
      ...c.gallery.flatMap((img) => [img.src, img.alt]),
      ...c.credits.flatMap((credit) => [credit.name, credit.role]),
    ];
    const leaked = stringFields.find((field) => field.includes("TODO"));
    if (leaked) {
      throw new Error(
        `Case "${c.slug}" is status: "complete" but still contains a literal "TODO" string ` +
          `("${leaked}"). Fix the content, or set status back to "draft".`
      );
    }
  }
}

assertPublishableCasesAreClean(caseStudies);

function isPublished(c: Case): boolean {
  return c.status !== "draft";
}

export function getPublishedCases(): Case[] {
  return caseStudies.filter(isPublished);
}

export function getCaseBySlug(slug: string): Case | undefined {
  return caseStudies.find((c) => c.slug === slug && isPublished(c));
}

export function getLeadCases(): Case[] {
  return getPublishedCases().filter((c) => c.tier === "lead");
}

export function getSupportingCases(): Case[] {
  return getPublishedCases().filter((c) => c.tier === "supporting");
}
