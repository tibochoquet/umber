import type { Locale } from "../lib/i18n";
import { getProduct, products, type Product } from "./products";
import { productsEn } from "./products.en";

/**
 * Dutch is the source; English is a layer on top — same shape as the
 * studies and the cases. Nothing here touches prices, files or dates:
 * those live in products.ts and are the same in both languages.
 */
export interface LocalisedProduct extends Product {
  /** Only set on English, where the buyer has to know the book is Dutch. */
  languageNote: string | null;
}

function translate(product: Product, lang: Locale): LocalisedProduct {
  if (lang === "nl") return { ...product, languageNote: null };
  const copy = productsEn[product.slug];
  if (!copy) return { ...product, languageNote: null };

  return {
    ...product,
    subtitle: copy.subtitle,
    promise: copy.promise,
    description: copy.description,
    languageNote: copy.languageNote,
    // De nummers blijven uit de bron komen: die staan zo in het boek.
    chapters: product.chapters.map((chapter, i) => ({ ...chapter, ...copy.chapters[i] })),
    extras: copy.extras,
    requirements: copy.requirements,
    forYou: copy.forYou,
    notForYou: copy.notForYou,
    faq: copy.faq,
    preview: product.preview.map((page) => ({
      ...page,
      caption: copy.previewCaptions[page.src] ?? page.caption,
    })),
  };
}

export function getProducts(lang: Locale): LocalisedProduct[] {
  return products.map((product) => translate(product, lang));
}

export function getLocalisedProduct(lang: Locale, slug: string): LocalisedProduct | undefined {
  const product = getProduct(slug);
  return product ? translate(product, lang) : undefined;
}
