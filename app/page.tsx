import Hero from "../components/sections/Hero";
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
      <Diensten />
      <Work />
      <Over />
      <Contact />
    </>
  );
}
