import HeroSection from "./components/home/HeroSection";
import MicrostepsSection from "./components/home/MicrostepsSection";
import ServicesSection from "./components/home/ServicesSection";
import TestimonialSection from "./components/home/TestimonialSection";
import AdvisorsSection from "./components/home/AdvisorsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <MicrostepsSection />
      <AdvisorsSection />
      <TestimonialSection />
    </main>
  );
}
