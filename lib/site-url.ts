// The real production origin, used anywhere an absolute URL is needed
// (metadataBase, sitemap.ts, robots.ts). umberstudio.nl is now attached
// to this Vercel project, replacing the earlier umber.studio (which
// redirected to a parked-domain page — see the launch-checklist report)
// as the intended domain. DNS for umberstudio.nl isn't verified yet
// (needs an A record at the registrar), but robots.txt still disallows
// all crawling, so nothing depends on it resolving before that lands.
// Override with NEXT_PUBLIC_SITE_URL if a different domain becomes live
// instead.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://umberstudio.nl";
