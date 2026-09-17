import type { Metadata } from "next";
import { Marcellus, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import NoiseOverlay from "../components/ui/NoiseOverlay";
import { SITE_URL } from "../lib/site-url";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Umber: content and products that sell",
  description:
    "Umber is an AI creative technologist making product content and the websites it lives on, for webshops and brands that want to sell, not just look good.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-bg font-body text-ink antialiased">
        <NoiseOverlay />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
