import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhatIsGimie from "@/components/WhatIsGimie";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorks from "@/components/HowItWorks";
import CreatorsBrands from "@/components/CreatorsBrands";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhatIsGimie />
        <FeaturesSection />
        <HowItWorks />
        <CreatorsBrands />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
