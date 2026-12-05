import Container from "../ui/Container";
import { siteCopy } from "../../lib/data/site";
import type { Locale } from "../../lib/i18n";

// Short and un-sectioned on purpose — no id, no nav entry. The point is
// to surface the claim immediately, not to make it a whole destination
// someone has to navigate to.
export default function Proof({ lang }: { lang: Locale }) {
  return (
    <div className="flex min-h-[220px] items-center">
      <Container wide>
        <p className="max-w-[46ch] font-display text-h2 text-ink">{siteCopy[lang].proof}</p>
      </Container>
    </div>
  );
}
