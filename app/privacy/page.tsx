import type { Metadata } from "next";
import LegalPage from "../../components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Privacy — Umber",
  description:
    "How Umber collects, stores and uses data when you get in touch or use this site. The full privacy statement is being written and will replace this placeholder.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy statement" lastUpdated="2026-08-29">
      <p className="font-mono text-xs tracking-[0.15em] text-accent-strong uppercase">TODO</p>
      <p>The privacy statement for this site is being written and will appear here.</p>
    </LegalPage>
  );
}
