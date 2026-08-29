import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site-url";

// Disallow-all while the site is unfinished — deliberate, not an
// oversight. The sitemap stays correct and ready underneath it for
// whenever this flips to allow.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
