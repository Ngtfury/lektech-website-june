import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import EcosystemSection from "@/components/EcosystemSection";
import EducationSection from "@/components/EducationSection";
import CareerPathBuilder from "@/components/CareerPathBuilder";
import InternshipSection from "@/components/InternshipSection";
import DevelopmentSection from "@/components/DevelopmentSection";
import ResearchSection from "@/components/ResearchSection";
import DesignSection from "@/components/DesignSection";
import MarketplaceSection from "@/components/MarketplaceSection";
import PortfolioSection from "@/components/PortfolioSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";

export default function Page() {
  return (
    <main className="relative">
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <EcosystemSection />
      <EducationSection />
      <CareerPathBuilder />
      <InternshipSection />
      <DevelopmentSection />
      <ResearchSection />
      <DesignSection />
      <MarketplaceSection />
      <PortfolioSection />
      <AboutSection />
      <ContactSection />
      <FinalCTA />
    </main>
  );
}
