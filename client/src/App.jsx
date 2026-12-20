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
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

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
      lightMode={!isDark}
      count={260}
      size={2.6}
      spread={85}
      swirl={0.6}
      clickEffect="burst"
      dpr={1.25}
      color={isDark ? "#CBD5E1" : "#111318"}
      accentColor={isDark ? "#60A5FA" : "#0057FF"}
    >
      <AuroraBackground />

      <div className="relative min-h-screen">
        <Navbar
          activeSection={activeSection}
          onNavigate={navigateTo}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <main>
          <HeroSection
            profile={portfolioData.profile}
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

        <footer className="border-t border-[#CFD7E6] bg-[#F1F4F9]/60 py-8 pb-28 text-center font-mono text-xs text-[#525866] transition-colors duration-200 dark:border-[#242936] dark:bg-[#0B0D12]/80 dark:text-[#9CA3AF]">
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
