import Hero from "../components/sections/Hero";
import Proof from "../components/sections/Proof";
import Diensten from "../components/sections/Diensten";
import Work from "../components/sections/Work";
import Over from "../components/sections/Over";
import Contact from "../components/sections/Contact";
import MarginIndex from "../components/layout/MarginIndex";

export default function Home() {
  return (
    <>
      <MarginIndex />
      <Hero />
      <Proof />
      <Diensten />
      <Work />
      <Over />
      <Contact />
    </>
  );
}
