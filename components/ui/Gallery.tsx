import Image from "next/image";
import type { CaseGalleryImage } from "../../lib/types";

// Six columns, so a row can be one image, two, or three, and a case can
// change pace between them. Everything is authored per image in the case
// file (span + aspect + position) rather than being poured into one
// uniform grid — which is the difference between a gallery that was art
// directed and one that was generated.
const spanClass: Record<NonNullable<CaseGalleryImage["span"]>, string> = {
  // Runs to the viewport edges. The row is inside a Container, so it
  // breaks back out with the same left-1/2 + w-screen trick the service
  // rows and the process stage use.
  full: "col-span-6",
  wide: "col-span-6",
  half: "col-span-6 sm:col-span-3",
  third: "col-span-3 sm:col-span-2",
};

const aspectClass: Record<NonNullable<CaseGalleryImage["aspect"]>, string> = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
};

// What the browser should expect each slot to measure, so it can pick a
// candidate that holds up on a retina screen instead of one sized for
// the CSS pixel count.
const sizesFor: Record<NonNullable<CaseGalleryImage["span"]>, string> = {
  full: "100vw",
  wide: "(max-width: 640px) 100vw, 80rem",
  half: "(max-width: 640px) 100vw, 40rem",
  third: "(max-width: 640px) 50vw, 27rem",
};

export default function Gallery({ images }: { images: CaseGalleryImage[] }) {
  return (
    <div className="mt-20 grid grid-cols-6 gap-3 sm:gap-4">
      {images.map((img) => {
        const span = img.span ?? "half";
        const aspect = img.aspect ?? "video";
        const isFull = span === "full";

        return (
          <figure key={img.src} className={`${spanClass[span]} ${isFull ? "relative left-1/2 w-screen -translate-x-1/2" : ""}`}>
            <div className={`relative overflow-hidden bg-bg-raised ${aspectClass[aspect]}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                quality={90}
                sizes={sizesFor[span]}
                style={{ objectPosition: img.position }}
                className="object-cover"
              />
            </div>
          </figure>
        );
      })}
    </div>
  );
}
