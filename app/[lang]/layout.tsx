import type { Metadata } from "next";
import { Marcellus, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { notFound } from "next/navigation";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import NoiseOverlay from "../../components/ui/NoiseOverlay";
import { SITE_URL } from "../../lib/site-url";
import { isLocale, locales, localeTag, type Locale } from "../../lib/i18n";
import "../globals.css";

// Marcellus for display, chosen off the logo rather than off a mood.
// The wordmark is drawn as outlines, but it is classical inscriptional
// capitals — wide, low contrast, open. Instrument Serif was the
// opposite of that: narrow and high contrast, so the headline and the
// logo in the same header read as two different brands. Marcellus is
// cut on the same Roman-capital model, so they agree.
const marcellus = Marcellus({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

// De root-layout staat onder `app/[lang]/` zodat `<html lang>` echt
// meeschakelt. Dat mag van Next: elke layout zonder layout erboven is een
// root-layout, en een dynamisch segment is daarbij toegestaan. `app/`
// houdt daardoor geen eigen layout.tsx meer.
const meta: Record<Locale, { title: string; description: string }> = {
  nl: {
    title: "Umber: content en producten die verkopen",
    description:
      "Umber is een AI creative technologist die productcontent maakt en de sites waar die content op staat, voor webshops en merken die willen verkopen en niet alleen mooi willen staan.",
  },
  en: {
    title: "Umber: content and products that sell",
    description:
      "Umber is an AI creative technologist making product content and the websites it lives on, for webshops and brands that want to sell, not just look good.",
  },
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: meta[lang].title,
    description: meta[lang].description,
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={localeTag[lang]} className={`${marcellus.variable} ${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-bg font-body text-ink antialiased">
        <NoiseOverlay />
        <Header lang={lang} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} />
        <Analytics />
      </body>
    </html>
  );
}
