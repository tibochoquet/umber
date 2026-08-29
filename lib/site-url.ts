// The real production origin, used anywhere an absolute URL is needed
// (metadataBase, sitemap.ts, robots.ts). umber.studio is the intended
// eventual domain but currently redirects to a parked-domain page rather
// than resolving to this site — see the launch-checklist report for
// details. Override with NEXT_PUBLIC_SITE_URL once that's fixed, or once
// a different domain is live.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://umber-blond.vercel.app";
