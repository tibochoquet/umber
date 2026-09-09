import type { Metadata } from "next";
import { Fraunces, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import NoiseOverlay from "../components/ui/NoiseOverlay";
import { SITE_URL } from "../lib/site-url";
import "./globals.css";

// Variable font — full weight range (300-900) available via arbitrary
// font-weight, not just the handful Cormorant Garamond offered. Warmer
// and more substantial at display sizes, which is the point.
const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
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
      className={`${fraunces.variable} ${dmSans.variable} ${plexMono.variable} h-full`}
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
