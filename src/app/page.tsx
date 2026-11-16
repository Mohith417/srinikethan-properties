import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Summary from "@/components/Summary";
import Concept from "@/components/Concept";
import MapSection from "@/components/MapSection";
import Landmarks from "@/components/Landmarks";
import Enquire from "@/components/Enquire";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Summary />
        <Concept />
        <MapSection />
        <Landmarks />
        <Enquire />
      </main>
    </>
  );
}
