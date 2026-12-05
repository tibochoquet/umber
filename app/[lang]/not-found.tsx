import type { Metadata } from "next";
import NotFoundContent from "../../components/layout/NotFoundContent";

// Server-component, zodat de metadata hier kan blijven staan; de tekst
// zelf staat in een client-component die de taal uit de URL leest. Zie de
// toelichting daar: de taal via `headers()` ophalen zou de hele site
// dynamisch maken.
export const metadata: Metadata = {
  title: "Niet gevonden — Umber",
  description: "Deze pagina bestaat niet. Bekijk het werk van Umber of neem contact op.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundContent />;
}
