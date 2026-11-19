import type { Metadata } from "next";
import { preload } from "react-dom";
import Hero from "../components/sections/Hero";
import Proof from "../components/sections/Proof";
import Diensten from "../components/sections/Diensten";
import Work from "../components/sections/Work";
import Studies from "../components/sections/Studies";
import HowItWorks from "../components/sections/HowItWorks";
import BookFeature from "../components/sections/BookFeature";
import Over from "../components/sections/Over";
import Contact from "../components/sections/Contact";
import { site } from "../lib/data/site";

// Title/description still come from the root layout's default — this only
// adds what the root doesn't set, resolved against metadataBase into an
// absolute https://umberstudio.nl/ URL.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  // Hero renders this as a CSS background-image (see Hero.tsx), which the
  // browser's preload scanner can't discover from the initial HTML the way
  // it would an <img> — that discovery delay is why this was the page's LCP
  // bottleneck (measured ~1.8s of the ~4s LCP was just the browser not
  // starting the fetch sooner, not the 76KB file itself being slow).
  // preload() during a Server Component's render emits a real <link
  // rel="preload"> in <head>, without touching Hero's markup or the CSS
  // background approach at all. Scoped to this page only — heroPosterSrc
  // isn't used anywhere else, so preloading it site-wide would waste
  // bandwidth on every other route.
  if (site.heroPosterSrc) {
    preload(site.heroPosterSrc, { as: "image" });
  }

  return (
    <>
      <Hero />
      <Proof />
      <Diensten />
      <Studies />
      <Work />
      <BookFeature />
      {/* The four steps sit here rather than at the foot of Services:
          they are the answer to "how does this actually go", which only
          lands once the work has been seen. They now run straight into
          About, which is the claim the whole process is in service of. */}
      <HowItWorks />
      <Over />
      <Contact />
    </>
  );
}
