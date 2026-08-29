import type { Metadata } from "next";
import LegalPage from "../../components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Algemene voorwaarden — Umber",
  description:
    "The terms and conditions that apply when you work with Umber on a project. The full text is being written and will replace this placeholder.",
};

export default function VoorwaardenPage() {
  return (
    <LegalPage title="Algemene voorwaarden" lastUpdated="2026-08-29">
      <p className="font-mono text-xs tracking-[0.15em] text-accent-strong uppercase">TODO</p>
      <p>De algemene voorwaarden voor dit bedrijf worden nog geschreven en verschijnen hier.</p>
    </LegalPage>
  );
}
