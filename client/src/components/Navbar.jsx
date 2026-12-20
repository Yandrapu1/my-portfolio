import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FileText, Moon, Sun } from "lucide-react";
import { Magnet } from "./reactbits/Magnet";

const NAV_LINKS = [
  { id: "pipeline", label: "Architecture" },
  { id: "projects", label: "Platforms" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" }
];

export function Navbar({ activeSection, onNavigate, isDark, onToggleTheme }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 28, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-30 border-b border-[#CFD7E6] bg-[#E5EAF2]/90 backdrop-blur-md transition-colors duration-200 dark:border-[#242936] dark:bg-[#0B0D12]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate("hero")}
          className="group flex items-center gap-3 rounded-xl text-left focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
        >
          <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#0057FF]/30 bg-[#F1F4F9] transition-transform group-hover:scale-105 dark:border-[#3B82F6]/40 dark:bg-[#13161E]">
            <img
              src="/images/image.png"
              alt="Yandrapu Pradeep"
              className="h-full w-full scale-[1.06] object-cover"
            />
          </span>
          <div>
            <p className="font-display text-sm font-bold tracking-tight text-[#111318] dark:text-[#F1F3F7]">
              Yandrapu Pradeep
            </p>
            <p className="font-mono text-[11px] text-[#525866] dark:text-[#9CA3AF]">
              Full-Stack Software Engineer
            </p>
          </div>
        </button>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-xs font-semibold md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`relative py-1 transition-colors focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none ${
                  isActive
                    ? "text-[#0057FF] dark:text-[#60A5FA]"
                    : "text-[#525866] hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-[#F1F3F7]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#0057FF] dark:bg-[#60A5FA]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#CFD7E6] bg-[#F1F4F9] text-[#111318] shadow-2xs transition hover:border-[#0057FF]/45 hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:border-[#242936] dark:bg-[#13161E] dark:text-[#F1F3F7] dark:hover:border-[#3B82F6]/50 dark:hover:text-[#60A5FA]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex"
                >
                  <Sun className="h-4 w-4 text-amber-400" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex"
                >
                  <Moon className="h-4 w-4 text-[#525866]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <Magnet strength={0.14}>
            <a
              href="/pradeep_resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0057FF] px-4 py-2 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(0,87,255,0.22)] transition hover:bg-[#0046CC] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </Magnet>
        </div>
      </div>

      {/* Scroll-linked spring progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-[#0057FF] dark:bg-[#3B82F6]"
      />
    </header>
  );
}
