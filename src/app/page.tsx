import HeroSection from "./components/home/HeroSection";
import StatsSection from "./components/home/StatsSection";
import EmployersSection from "./components/home/EmployersSection";
import MicrostepsSection from "./components/home/MicrostepsSection";
import ServicesSection from "./components/home/ServicesSection";
import HowItWorksSection from "./components/home/HowItWorksSection";
import CaseStudiesSection from "./components/home/CaseStudiesSection";
import TestimonialSection from "./components/home/TestimonialSection";
import AdvisorsSection from "./components/home/AdvisorsSection";
import FooterCTASection from "./components/home/FooterCTASection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <EmployersSection />
      <ServicesSection />
      <HowItWorksSection />
      <MicrostepsSection />
      <CaseStudiesSection />
      <AdvisorsSection />
      <TestimonialSection />
      <FooterCTASection />
    </main>
  );
}
