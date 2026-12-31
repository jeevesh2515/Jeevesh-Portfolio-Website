import Navigation from '@/sections/Navigation';
import HeroSection from '@/sections/HeroSection';
import AboutSection from '@/sections/AboutSection';
import SkillsSection from '@/sections/SkillsSection';
import ExperienceSection from '@/sections/ExperienceSection';
import ProjectsSection from '@/sections/ProjectsSection';
import EducationSection from '@/sections/EducationSection';
import ContactSection from '@/sections/ContactSection';
import Footer from '@/sections/Footer';
import DataFluxBackground from '@/components/DataFluxBackground';
import CircuitBoardBackground from '@/components/CircuitBoardBackground';
import ArcReactorHero from '@/components/ArcReactorHero';
import JARVISChatbot from '@/components/JARVISChatbot';
import OpenToWork from '@/components/OpenToWork';

export default function App() {
  return (
    <>
      <ArcReactorHero />
      <div className="relative min-h-screen antialiased selection:bg-primary-container/30 selection:text-primary overflow-x-hidden">
        {/* Background visual components */}
        <DataFluxBackground />
        <CircuitBoardBackground />

        {/* Navigation with top laser scroll progress bar */}
        <Navigation />

        {/* Persistent "Open to Work" banner (dismissible) */}
        <OpenToWork />

        {/* Skip-to-content for accessibility */}
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-primary focus:text-background focus:rounded focus:font-label focus:text-sm"
        >
          Skip to content
        </a>

        {/* Main Content */}
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />

        {/* JARVIS Chatbot */}
        <JARVISChatbot />
      </div>
    </>
  );
}
