import Button from "../ui/Button";
import { getStudiesSection } from "../../lib/data/studies-i18n";
import { localeHref, type Locale } from "../../lib/i18n";

// Same block at the foot of the index and of all 24 study pages: a study
// is only worth publishing if it leads somewhere, and the price it names
// is the one in lib/data/services.ts.
export default function StudyCta({ lang }: { lang: Locale }) {
  const { cta } = getStudiesSection(lang);
  return (
    <section className="mt-24 border-t border-border pt-12">
      <h2 className="font-display text-h2 text-ink">{cta.heading}</h2>
      <p className="mt-4 max-w-xl text-lead text-ink-muted">{cta.body}</p>
      <Button href={localeHref(lang, cta.href)} className="mt-8">
        {cta.button}
      </Button>
    </section>
  );
}
