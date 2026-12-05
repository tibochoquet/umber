import type { StudiesSection, Study, StudyImage, StudySpecial } from "../types";
import type { Locale } from "../i18n";
import { studies, studiesSection } from "./studies";
import { studiesNl, studiesSectionNl, type StudyCopy } from "./studies.nl";

/**
 * Engels is de gegenereerde bron, Nederlands ligt er als een laag overheen.
 *
 * Ontbreekt een studie of een bijschrift in de Nederlandse laag, dan blijft
 * het Engels staan in plaats van dat er een lege plek valt. Dat maakt het
 * veilig om de generator opnieuw te draaien: nieuwe tekst verschijnt dan
 * eerst in het Engels en kan daarna vertaald worden.
 */

function withCaption<T extends StudyImage>(image: T, captions: Record<string, string>): T {
  const caption = captions[image.id];
  return caption ? { ...image, caption } : image;
}

/** De labels van de schakelaars, op volgorde vervangen en niet op tekst. */
function translateSpecial(special: StudySpecial | null, copy: StudyCopy): StudySpecial | null {
  if (!special) return null;
  const labels = copy.specialLabels;

  if (special.type === "beforeAfter") {
    return {
      ...special,
      label: copy.specialLabel ?? special.label,
      pairs: special.pairs.map((pair, i) => ({ ...pair, room: labels?.[i] ?? pair.room })),
    };
  }

  return {
    ...special,
    options: special.options.map((option, i) => ({ ...option, label: labels?.[i] ?? option.label })),
  } as StudySpecial;
}

export function getStudiesSection(lang: Locale): StudiesSection {
  if (lang === "en") return studiesSection;
  // Het jaartal is een getal en staat alleen in de gegenereerde bron.
  return { ...studiesSectionNl, year: studiesSection.year };
}

export function getStudies(lang: Locale): Study[] {
  if (lang === "en") return studies;

  return studies.map((study) => {
    const copy = studiesNl[study.slug];
    if (!copy) return study;

    // De sector koppelt op positie in de lijst, niet op de tekst zelf:
    // zo blijft de groepering op /studies kloppen als een naam verandert.
    const sectorIndex = studiesSection.sectors.indexOf(study.sector);
    const sector = sectorIndex >= 0 ? studiesSectionNl.sectors[sectorIndex] : study.sector;

    return {
      ...study,
      sector,
      subsector: copy.subsector,
      oneLiner: copy.oneLiner,
      brief: copy.brief,
      brand: {
        ...study.brand,
        positioning: copy.positioning,
        tone: copy.tone,
        visualLanguage: copy.visualLanguage,
      },
      approach: copy.approach,
      deliverables: copy.deliverables,
      hero: withCaption(study.hero, copy.captions),
      heroVideo: study.heroVideo ? withCaption(study.heroVideo, copy.captions) : null,
      gallery: study.gallery.map((image) => withCaption(image, copy.captions)),
      videos: study.videos.map((clip) => withCaption(clip, copy.captions)),
      special: translateSpecial(study.special, copy),
    };
  });
}

export function getStudyBySlug(lang: Locale, slug: string): Study | undefined {
  return getStudies(lang).find((study) => study.slug === slug);
}

export function getFeaturedStudies(lang: Locale): Study[] {
  return getStudies(lang).filter((study) => study.featured);
}

/** Sectors in the order the section declares them, each with its studies. */
export function getStudiesBySector(lang: Locale): { sector: string; studies: Study[] }[] {
  const all = getStudies(lang);
  return getStudiesSection(lang)
    .sectors.map((sector) => ({ sector, studies: all.filter((study) => study.sector === sector) }))
    .filter((group) => group.studies.length > 0);
}
