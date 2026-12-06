import { useEffect, useState } from "react";
import { Briefcase, Cpu, GitBranch, Home, Layers, Mail } from "lucide-react";
import { ContactSection } from "./components/ContactSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ProjectsSection } from "./components/ProjectsSection";
import { AuroraBackground } from "./components/reactbits/AuroraBackground";
import { FloatingDock } from "./components/reactbits/FloatingDock";
import SwarmCursor from "./components/reactbits/SwarmCursor";
import { SkillsSection } from "./components/SkillsSection";
import { SystemPipelineSection } from "./components/SystemPipelineSection";
import { portfolioData } from "./data/portfolioData";

const DOCK_ITEMS = [
  { id: "hero", label: "Overview", icon: Home },
  { id: "pipeline", label: "Pipeline", icon: GitBranch },
  { id: "projects", label: "Platforms", icon: Layers },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Stack", icon: Cpu },
  { id: "contact", label: "Contact", icon: Mail }
];

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = DOCK_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const navigateTo = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <SwarmCursor
      count={280}
      size={2.8}
      spread={85}
      swirl={0.6}
      clickEffect="burst"
      dpr={1.25}
      color="#e2e8f0"
      accentColor="#818cf8"
    >
        <AuroraBackground />

        <div className="relative min-h-screen">
          <Navbar activeSection={activeSection} onNavigate={navigateTo} />

          <main>
            <HeroSection
              profile={portfolioData.profile}
              metrics={portfolioData.metrics}
              onNavigate={navigateTo}
            />
            <SystemPipelineSection stages={portfolioData.pipelineStages} />
            <ProjectsSection projects={portfolioData.projects} />
            <ExperienceSection
              experience={portfolioData.experience}
              education={portfolioData.education}
            />
            <SkillsSection skills={portfolioData.skills} />
            <ContactSection profile={portfolioData.profile} />
          </main>

          <footer className="border-t border-white/[0.06] py-8 pb-28 text-center font-mono text-xs text-slate-400">
            <div className="mx-auto max-w-6xl px-4">
              Built with React.js, Framer Motion &amp; Node.js Express ·{" "}
              {portfolioData.profile.name} ({new Date().getFullYear()})
            </div>
          </footer>

          <FloatingDock
            items={DOCK_ITEMS}
            activeId={activeSection}
            onNavigate={navigateTo}
          />
        </div>
    </SwarmCursor>
  );
}
