import Container from "../ui/Container";
import { site } from "../../lib/data/site";

// Short and un-sectioned on purpose — no id, no MarginIndex rail entry.
// The point is to surface the claim immediately, not to make it a whole
// destination someone has to navigate to.
export default function Proof() {
  return (
    <div className="py-section-sm">
      <Container wide>
        <p className="max-w-2xl font-display text-2xl leading-snug text-ink sm:text-3xl">{site.proof}</p>
      </Container>
    </div>
  );
}
