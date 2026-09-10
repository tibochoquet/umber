import type { Metadata } from "next";
import LegalPage from "../../components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Terms & conditions — Umber",
  description:
    "The terms and conditions that apply when you work with Umber on a project. The full text is being written and will replace this placeholder.",
  alternates: { canonical: "/voorwaarden" },
};

export default function VoorwaardenPage() {
  return (
    <LegalPage title="Terms & conditions" lastUpdated="2026-08-31">
      <p className="font-mono text-xs tracking-[0.15em] text-accent-strong uppercase">TODO</p>
      <p>The terms and conditions for this business are being written and will appear here.</p>
    </LegalPage>
  );
}
