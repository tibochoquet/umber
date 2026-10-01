import Image from "next/image";
import Link from "next/link";
import type { Study } from "../../lib/types";

interface Props {
  study: Study;
  /** Only the first row of the first grid on a page should set this. */
  priority?: boolean;
  /** Has to be passed in: the same card runs four-across on the home
   *  page and three-across on the index, and next/image can only pick
   *  the right file if it is told which. */
  sizes: string;
}

// Every frame in the bank is portrait 9:16, so the card is built around
// that rather than cropping a tall picture into a landscape tile — which
// is what would throw away the composition on all 147 of them.
export default function StudyCard({ study, priority = false, sizes }: Props) {
  return (
    <Link href={`/studies/${study.slug}`} className="group block">
      <div className="relative aspect-[9/16] overflow-hidden bg-bg-raised">
        <Image
          src={study.hero.src}
          alt={study.hero.caption ?? study.oneLiner}
          fill
          sizes={sizes}
          quality={85}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
        />
      </div>

      <h3 className="mt-4 font-display text-h3 text-ink transition-colors group-hover:text-accent-strong">
        {study.name}
      </h3>
      <p className="mt-1 text-small text-ink-faint">{study.subsector}</p>
    </Link>
  );
}
