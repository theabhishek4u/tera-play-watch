import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PlayerSection from "@/components/PlayerSection";
import DomainsMarquee from "@/components/DomainsMarquee";
import HowItWorks from "@/components/HowItWorks";
import FeaturesSection from "@/components/FeaturesSection";
import BenefitsSection from "@/components/BenefitsSection";
import FaqSection from "@/components/FaqSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  // Arriving from another page with a section in the address: scroll to it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return (
  <div className="min-h-screen overflow-x-hidden bg-background">
    <Navbar />
    <main>
      <HeroSection />
      <PlayerSection />
      <DomainsMarquee />
      <HowItWorks />
      <FeaturesSection />
      <BenefitsSection />
      <FaqSection />
      <AboutSection />
    </main>
    <Footer />
  </div>
  );
};

export default Index;
