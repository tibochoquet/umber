import type { Metadata } from "next";
import LinkKwijtForm from "../../../components/shop/LinkKwijtForm";

export const metadata: Metadata = {
  title: "Link kwijt? — Umber",
  description: "Vraag een nieuwe downloadlink aan voor een boek dat je bij Umber hebt gekocht.",
  alternates: { canonical: "/shop/link-kwijt" },
};

export default function LinkKwijtPage() {
  return (
    <div className="bg-shop-bg text-shop-ink">
      <div className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
        <h1 className="font-display text-[2.25rem] leading-tight text-shop-heading sm:text-[2.75rem]">Link kwijt?</h1>
        <p className="mt-5 text-shop-body text-shop-muted">
          Geen probleem. Vul hieronder het e-mailadres in waarmee je hebt besteld. Je krijgt dan een nieuwe link,
          die weer 60 dagen werkt.
        </p>
        <div className="mt-8">
          <LinkKwijtForm />
        </div>
        <p className="mt-10 border-t border-shop-border pt-8 text-shop-body text-shop-muted">
          Lukt het zo niet? Mail me op{" "}
          <a href="mailto:tibo@umberstudio.nl" className="text-shop-heading underline underline-offset-4">
            tibo@umberstudio.nl
          </a>{" "}
          en ik stuur het boek met de hand.
        </p>
      </div>
    </div>
  );
}
