import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import NoiseOverlay from "../components/ui/NoiseOverlay";
import { SITE_URL } from "../lib/site-url";
import "./globals.css";

// Instrument Serif for display and Inter for everything else — two
// faces, not three. Fraunces has a lot of personality (the optical
// sizing swells the serifs and the default axis carries a wobble) and
// at headline scale it read as characterful rather than composed.
// Instrument Serif is quieter and higher contrast: it holds a full-bleed
// headline over a photograph without competing with it, which is what
// this site asks of it. Inter carries the body and every label; the mono
// is gone, since it was only ever doing "small label" and that is a
// weight and a size, not a third typeface.
const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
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
      className={`${instrumentSerif.variable} ${inter.variable} h-full`}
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
