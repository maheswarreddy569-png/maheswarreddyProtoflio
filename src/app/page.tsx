import { EffectsOverlay } from "@/components/EffectsOverlay";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import {
  CertificationsSection,
  EducationSection,
} from "@/components/CertificationsAndEducation";
import { BeyondDevelopmentSection } from "@/components/BeyondDevelopmentSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <EffectsOverlay />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <ProjectsSection />
        <CertificationsSection />
        <EducationSection />
        <BeyondDevelopmentSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
