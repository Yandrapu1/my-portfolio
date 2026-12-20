import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Layers,
  Lock,
  Maximize2,
  Server,
  Shield,
  X
} from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";

const CATEGORIES = [
  "All Systems",
  "Admin Portals & RBAC",
  "E-Commerce & Payments",
  "Cloud & Migration"
];

export function ProjectsSection({ projects }) {
  const [selectedCategory, setSelectedCategory] = useState("All Systems");
  const [selectedId, setSelectedId] = useState(() => projects[0]?.id || "");
  const [viewMode, setViewMode] = useState("frontend");
  const [zoomOpen, setZoomOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All Systems") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const activeIndex = useMemo(() => {
    const idx = filteredProjects.findIndex((p) => p.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [filteredProjects, selectedId]);

  const activeProject = filteredProjects[activeIndex] || projects[0];
  if (!activeProject) return null;

  const hasAdmin = Boolean(activeProject.adminImage);
  const currentMode = hasAdmin && viewMode === "admin" ? "admin" : "frontend";
  const primaryImage =
    currentMode === "admin" ? activeProject.adminImage : activeProject.image;
  const activeUrl =
    currentMode === "admin" && activeProject.adminUrl
      ? activeProject.adminUrl
      : activeProject.liveUrl;
  const activeDomain = activeUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const selectProject = (project) => {
    setSelectedId(project.id);
    if (!project.adminImage) setViewMode("frontend");
  };

  const stepProject = (dir) => {
    if (!filteredProjects.length) return;
    const nextIdx =
      (activeIndex + dir + filteredProjects.length) % filteredProjects.length;
    selectProject(filteredProjects[nextIdx]);
  };

  return (
    <section
      id="projects"
      className="border-b border-[#CFD7E6] py-20 transition-colors duration-200 dark:border-[#242936] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Single-Row Filter Pills */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0057FF] uppercase dark:text-[#60A5FA]">
              Featured Production Work
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F1F3F7] sm:text-4xl"
            >
              Live Storefronts &amp; Admin Portals
            </motion.h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
              Inspect live customer storefronts and RBAC-secured admin consoles side-by-side.
            </p>
          </div>

          <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl border border-[#CFD7E6] bg-[#F1F4F9] p-1.5 shadow-2xs dark:border-[#242936] dark:bg-[#13161E] lg:shrink-0 lg:flex-nowrap">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setViewMode("frontend");
                  }}
                  className={`relative whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none ${
                    active
                      ? "text-white"
                      : "text-[#525866] hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-[#F1F3F7]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-category-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#0057FF] shadow-[0_4px_12px_rgba(0,87,255,0.22)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 12-Column Studio Stage */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid items-stretch gap-5 lg:grid-cols-12"
        >
          {/* Left Column: Proportionally Matched Index Rail */}
          <div className="flex flex-col justify-start gap-3 lg:col-span-4">
            <div className="flex flex-col gap-2.5">
              {filteredProjects.map((proj, idx) => {
                const isSelected = proj.id === activeProject.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => selectProject(proj)}
                    className={`group relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none ${
                      isSelected
                        ? "border-[#0057FF]/45 bg-[#F1F4F9] shadow-[0_8px_24px_rgba(0,87,255,0.08)] dark:border-[#3B82F6]/55 dark:bg-[#13161E] dark:shadow-[0_8px_24px_rgba(0,87,255,0.16)]"
                        : "border-[#CFD7E6] bg-[#F1F4F9]/75 hover:border-[#0057FF]/30 hover:bg-[#F1F4F9] dark:border-[#242936] dark:bg-[#13161E]/60 dark:hover:border-[#3B82F6]/35 dark:hover:bg-[#13161E]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projects-active-rail"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-y-2.5 left-0 w-1 rounded-r-full bg-[#0057FF] dark:bg-[#60A5FA]"
                      />
                    )}

                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              isSelected
                                ? "text-[#0057FF] dark:text-[#60A5FA]"
                                : "text-[#9CA3AF] dark:text-[#6B7280]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <h3 className="truncate font-display text-[15px] font-bold text-[#111318] dark:text-[#F1F3F7]">
                            {proj.title}
                          </h3>
                        </div>
                        <p className="mt-1 line-clamp-1 text-xs text-[#525866] dark:text-[#9CA3AF]">
                          {proj.subtitle}
                        </p>
                      </div>

                      {proj.adminImage && (
                        <span className="shrink-0 rounded-md border border-[#0057FF]/20 bg-[#EBF1FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0057FF] dark:border-[#3B82F6]/30 dark:bg-[#0057FF]/15 dark:text-[#60A5FA]">
                          2 Views
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Compact Pager Controls */}
            <div className="flex items-center justify-between rounded-2xl border border-[#CFD7E6] bg-[#F1F4F9] px-4 py-3 dark:border-[#242936] dark:bg-[#13161E]">
              <span className="font-mono text-xs font-medium text-[#525866] dark:text-[#9CA3AF]">
                Platform{" "}
                <strong className="text-[#111318] dark:text-[#F1F3F7]">
                  0{activeIndex + 1}
                </strong>{" "}
                / 0{filteredProjects.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepProject(-1)}
                  aria-label="Previous platform"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#CFD7E6] bg-[#E5EAF2] text-[#111318] transition hover:border-[#0057FF]/45 hover:text-[#0057FF] dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#F1F3F7] dark:hover:border-[#3B82F6]/50 dark:hover:text-[#60A5FA]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepProject(1)}
                  aria-label="Next platform"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#CFD7E6] bg-[#E5EAF2] text-[#111318] transition hover:border-[#0057FF]/45 hover:text-[#0057FF] dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#F1F3F7] dark:hover:border-[#3B82F6]/50 dark:hover:text-[#60A5FA]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Tightly Proportioned Preview & Architecture Panel */}
          <div className="lg:col-span-8">
            <SpotlightCard className="flex h-full flex-col overflow-hidden">
              {/* Browser Window Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CFD7E6] bg-[#DCE3EE] px-4 py-2.5 dark:border-[#242936] dark:bg-[#171B26]">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="hidden items-center gap-1 sm:flex">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D8D4CA] dark:bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D8D4CA] dark:bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <a
                    href={activeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-w-0 items-center gap-1.5 rounded-lg border border-[#CFD7E6] bg-[#F1F4F9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111318] transition hover:border-[#0057FF]/45 hover:text-[#0057FF] dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#E2E8F0] dark:hover:border-[#3B82F6]/50 dark:hover:text-[#60A5FA]"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[#0057FF] dark:text-[#60A5FA]" />
                    <span className="truncate">{activeDomain}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 opacity-65" />
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  {hasAdmin && (
                    <div className="relative flex items-center rounded-lg border border-[#CFD7E6] bg-[#F1F4F9] p-0.5 dark:border-[#242936] dark:bg-[#0E1117]">
                      {["frontend", "admin"].map((mode) => {
                        const selected = currentMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setViewMode(mode)}
                            className={`relative rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold capitalize transition-colors ${
                              selected
                                ? "text-white"
                                : "text-[#525866] hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-[#F1F3F7]"
                            }`}
                          >
                            {selected && (
                              <motion.span
                                layoutId="stage-view-pill"
                                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                className="absolute inset-0 rounded-md bg-[#0057FF]"
                              />
                            )}
                            <span className="relative z-10 inline-flex items-center gap-1">
                              {mode === "admin" && <Lock className="h-3 w-3" />}
                              {mode}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    aria-label="Expand screenshot"
                    title="Expand screenshot"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#CFD7E6] bg-[#F1F4F9] text-[#525866] transition hover:border-[#0057FF]/45 hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#9CA3AF] dark:hover:border-[#3B82F6]/50 dark:hover:text-[#60A5FA]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Proportionally Capped, 100% Unobstructed Screenshot */}
              <div className="relative h-[220px] w-full overflow-hidden border-b border-[#CFD7E6] bg-[#F1F4F9] dark:border-[#242936] dark:bg-[#090B10] sm:h-[265px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={primaryImage}
                    src={primaryImage}
                    alt={`${activeProject.title} ${currentMode} interface`}
                    initial={{ opacity: 0.28, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.28 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>

              {/* Compact Spec Sheet & Actions */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#111318] dark:text-[#F1F3F7]">
                          {activeProject.title}
                        </h3>
                        <span className="rounded-full border border-[#0057FF]/20 bg-[#EBF1FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0057FF] dark:border-[#3B82F6]/35 dark:bg-[#0057FF]/15 dark:text-[#60A5FA]">
                          {activeProject.category}
                        </span>
                      </div>

                      <span className="font-mono text-[11px] text-[#525866] dark:text-[#9CA3AF]">
                        {activeProject.period} · {activeProject.client}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF] sm:text-sm">
                      {activeProject.description}
                    </p>

                    {/* Slim 3-Column Architecture Bar */}
                    <div className="mt-3.5 grid gap-2 sm:grid-cols-3">
                      {[
                        {
                          icon: Shield,
                          label: "Auth & RBAC",
                          value: activeProject.architecture?.auth
                        },
                        {
                          icon: Layers,
                          label: "Payments & Sync",
                          value: activeProject.architecture?.payments
                        },
                        {
                          icon: Server,
                          label: "Infrastructure",
                          value: activeProject.architecture?.infra
                        }
                      ].map((spec) => {
                        const SpecIcon = spec.icon;
                        return (
                          <div
                            key={spec.label}
                            className="rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-3 py-2.5 dark:border-[#242936] dark:bg-[#0E1117]"
                          >
                            <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#0057FF] uppercase dark:text-[#60A5FA]">
                              <SpecIcon className="h-3 w-3 shrink-0" />
                              <span>{spec.label}</span>
                            </div>
                            <p className="mt-1 line-clamp-2 text-[11px] leading-snug font-medium text-[#111318] dark:text-[#E2E8F0]">
                              {spec.value}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Stack Footer */}
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#CFD7E6] pt-3.5 dark:border-[#242936]">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#CFD7E6] bg-[#E5EAF2] px-2 py-0.5 font-mono text-[10px] font-medium text-[#111318] dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#E2E8F0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </motion.div>

        {/* Visual Thumbnail Filmstrip */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {filteredProjects.map((proj) => {
            const isSelected = proj.id === activeProject.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => selectProject(proj)}
                className={`group overflow-hidden rounded-xl border p-1.5 text-left transition-all focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none ${
                  isSelected
                    ? "border-[#0057FF] bg-[#F1F4F9] shadow-[0_6px_18px_rgba(0,87,255,0.14)] dark:border-[#3B82F6] dark:bg-[#13161E]"
                    : "border-[#CFD7E6] bg-[#F1F4F9]/70 opacity-75 hover:border-[#0057FF]/40 hover:opacity-100 dark:border-[#242936] dark:bg-[#13161E]/70"
                }`}
              >
                <div className="overflow-hidden rounded-lg bg-[#E5EAF2] dark:bg-[#090B10]">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    className="aspect-video w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="mt-1.5 truncate px-1 font-mono text-[11px] font-semibold text-[#111318] dark:text-[#F1F3F7]">
                  {proj.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Inspection Modal */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B10]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl overflow-hidden rounded-2xl border border-[#242936] bg-[#13161E] shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#242936] px-4 py-3 text-white">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <Globe className="h-4 w-4 text-[#60A5FA]" />
                  <span>{activeProject.title}</span>
                  <span className="text-slate-500">·</span>
                  <span className="text-slate-300">{activeDomain}</span>
                </div>

                <div className="flex items-center gap-2">
                  {hasAdmin && (
                    <div className="flex items-center rounded-lg border border-white/15 bg-[#0B0D12] p-0.5">
                      {["frontend", "admin"].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setViewMode(mode)}
                          className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold capitalize transition ${
                            currentMode === mode
                              ? "bg-[#0057FF] text-white"
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setZoomOpen(false)}
                    aria-label="Close fullscreen preview"
                    className="rounded-lg border border-white/15 bg-[#0B0D12] p-1.5 text-slate-300 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="max-h-[80vh] overflow-auto bg-[#090B10]">
                <img
                  src={primaryImage}
                  alt={`${activeProject.title} ${currentMode} enlarged preview`}
                  className="w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
