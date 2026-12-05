// The real production origin, used anywhere an absolute URL is needed
// (metadataBase, sitemap.ts, robots.ts). umberstudio.nl is now attached
// to this Vercel project, replacing the earlier umber.studio (which
// redirected to a parked-domain page — see the launch-checklist report)
// as the intended domain. De site draait er inmiddels op en robots.txt
// staat crawlen toe (app/robots.ts, `allow: "/"`); de opmerking die hier
// eerst stond, dat alles nog geblokkeerd was, klopte niet meer.
// Override with NEXT_PUBLIC_SITE_URL if a different domain becomes live
// instead.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://umberstudio.nl";
