import type { MetadataRoute } from "next";
import { getPublishedCases } from "../lib/data/case-studies";
import { studies } from "../lib/data/studies";
import { products } from "../content/products";
import { SITE_URL } from "../lib/site-url";

// Draft cases are excluded by getPublishedCases() itself, the same filter
// that keeps them off the marquee/grid and 404s their own page — one
// source of truth for what's actually live.
export default function sitemap(): MetadataRoute.Sitemap {
  // No per-page "last changed" data exists in the content model yet, so
  // every entry uses build time rather than a fabricated per-case date.
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/studies`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/shop`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/voorwaarden`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  const caseRoutes: MetadataRoute.Sitemap = getPublishedCases().map((c) => ({
    url: `${SITE_URL}/work/${c.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const studyRoutes: MetadataRoute.Sitemap = studies.map((study) => ({
    url: `${SITE_URL}/studies/${study.slug}`,
    lastModified,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const shopRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/shop/${product.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...caseRoutes, ...studyRoutes, ...shopRoutes];
}
