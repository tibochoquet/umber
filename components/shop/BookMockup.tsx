import Image from "next/image";
import type { Product } from "../../content/products";

/**
 * The book, shown as an object rather than as a flat file icon.
 *
 * Built out of the real rendered pages and CSS alone — no generated
 * imagery. The cover is the actual first page of the PDF; the two
 * sheets fanned behind it are real interior pages, so what you see is
 * what you get. The tablet frame is a rounded div with a bezel, which
 * is all a tablet is at this size.
 */
export default function BookMockup({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [, behindA, behindB] = product.preview;

  return (
    <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[25rem]">
      {/* Two interior pages, offset behind the cover. aria-hidden: they
          are texture, and the cover below carries the real alt text. */}
      <div aria-hidden="true" className="absolute inset-0 translate-x-[7%] translate-y-[3%] rotate-[4deg]">
        <Image
          src={behindB.src}
          alt=""
          width={behindB.width}
          height={behindB.height}
          sizes="(min-width: 640px) 25rem, 22rem"
          className="h-auto w-full rounded-[2px] shadow-[0_18px_40px_-18px_rgba(19,48,61,0.45)]"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 translate-x-[3.5%] translate-y-[1.5%] rotate-[2deg]">
        <Image
          src={behindA.src}
          alt=""
          width={behindA.width}
          height={behindA.height}
          sizes="(min-width: 640px) 25rem, 22rem"
          className="h-auto w-full rounded-[2px] shadow-[0_18px_40px_-18px_rgba(19,48,61,0.45)]"
        />
      </div>

      {/* The cover, with a spine: a narrow dark gradient down the left
          edge is the whole trick that makes a flat image read as a book. */}
      <div className="relative">
        <Image
          src={product.coverImage}
          alt={`De omslag van ${product.title}: ${product.subtitle}`}
          width={1100}
          height={1557}
          priority={priority}
          sizes="(min-width: 640px) 25rem, 22rem"
          className="h-auto w-full rounded-[2px] shadow-[0_28px_60px_-24px_rgba(19,48,61,0.55)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[3.5%] rounded-l-[2px] bg-gradient-to-r from-black/35 via-black/10 to-transparent"
        />
      </div>
    </div>
  );
}

/**
 * The same book on a tablet, for the "works on any screen" claim. The
 * bezel is a rounded border and the camera a 6px dot: at this size a
 * drawn device is more convincing than a photographed one, and it costs
 * no bytes.
 */
export function TabletMockup({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto w-full max-w-[26rem]">
      <div className="rounded-[1.75rem] border border-shop-border bg-shop-ink p-3 shadow-[0_24px_50px_-26px_rgba(19,48,61,0.6)] sm:rounded-[2rem] sm:p-4">
        <div className="relative flex justify-center pb-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white/35" />
        </div>
        <div className="overflow-hidden rounded-[0.5rem] bg-white">
          <Image src={src} alt={alt} width={1100} height={1557} sizes="26rem" className="h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
