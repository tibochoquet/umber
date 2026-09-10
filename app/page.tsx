import type { Metadata } from "next";
import Hero from "../components/sections/Hero";
import Proof from "../components/sections/Proof";
import Diensten from "../components/sections/Diensten";
import Work from "../components/sections/Work";
import Over from "../components/sections/Over";
import Contact from "../components/sections/Contact";

// Title/description still come from the root layout's default — this only
// adds what the root doesn't set, resolved against metadataBase into an
// absolute https://umberstudio.nl/ URL.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <Diensten />
      <Work />
      <Over />
      <Contact />
    </>
  );
}
