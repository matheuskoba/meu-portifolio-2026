import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import StatsSection from "@/components/portfolio/StatsSection";
import AboutSection from "@/components/portfolio/AboutSection";
import StackSection from "@/components/portfolio/StackSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import CtaSection from "@/components/portfolio/CtaSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <StackSection />
      <ExperienceSection />
      <ProjectsSection />
      <CtaSection />
      <footer className="py-8 text-center text-muted-foreground text-xs section-container">
        &copy; {new Date().getFullYear()} Matheus Kobayashi. All rights reserved.
      </footer>
    </div>
  );
};

export default Index;
