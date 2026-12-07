import { FileText } from "lucide-react";
import { Magnet } from "./reactbits/Magnet";

const NAV_LINKS = [
  { id: "pipeline", label: "Architecture" },
  { id: "projects", label: "Platforms" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" }
];

export function Navbar({ activeSection, onNavigate }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E6E4DD] bg-[#F8F7F4]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate("hero")}
          className="group flex items-center gap-3 rounded-xl text-left focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
        >
          <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#0057FF]/30 bg-white transition-transform group-hover:scale-105">
            <img
              src="/images/image.png"
              alt="Yandrapu Pradeep"
              className="h-full w-full scale-[1.06] object-cover"
            />
          </span>
          <div>
            <p className="font-display text-sm font-bold tracking-tight text-[#111318]">
              Yandrapu Pradeep
            </p>
            <p className="font-mono text-[11px] text-[#525866]">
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
                  isActive ? "text-[#0057FF]" : "text-[#525866] hover:text-[#111318]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#0057FF]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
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
    </header>
  );
}
