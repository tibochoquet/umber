import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, isLocale } from "./lib/i18n";

/**
 * Heet in Next 16 `proxy`, niet meer `middleware` — zelfde werking.
 *
 * Alle pagina's staan onder `app/[lang]/`, maar Nederlands hoort op de
 * kale paden te staan. Dit bestand doet die vertaling, en wel met een
 * rewrite: de bezoeker blijft `/shop` in de balk zien terwijl de route
 * `/nl/shop` rendert. Een redirect zou de taal zichtbaar maken en elke
 * bestaande link een omweg geven.
 *
 * `/nl/...` gaat de andere kant op en wordt permanent naar het kale pad
 * gestuurd: anders zou elke pagina op twee URL's te bereiken zijn, wat
 * zoekmachines als dubbele inhoud lezen.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [first] = pathname.split("/").filter(Boolean);

  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(`/${defaultLocale}`.length) || "/";
    return NextResponse.redirect(url, 308);
  }

  // Engels draagt zijn taal al in het pad en matcht de routeboom zoals hij is.
  if (first && isLocale(first)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Buiten schot: de API, alles wat Next zelf serveert, en elk pad met een
  // punt erin. Dat laatste dekt robots.txt, sitemap.xml, icon.svg en de
  // opengraph-afbeelding, die allemaal in de wortel van `app/` zijn
  // blijven staan en geen taal kennen.
  matcher: ["/((?!api|_next/static|_next/image|.*\\.).*)"],
};
