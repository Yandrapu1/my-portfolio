import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Database,
  Globe,
  Layers,
  Lock,
  Server,
  Shield,
  X
} from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";
import { TiltedCard } from "./reactbits/TiltedCard";

const CATEGORIES = [
  "All Systems",
  "Admin Portals & RBAC",
  "E-Commerce & Payments",
  "Cloud & Migration"
];

export function ProjectsSection({ projects }) {
  const [selectedCategory, setSelectedCategory] = useState("All Systems");
  const [inspectedProject, setInspectedProject] = useState(null);
  const [viewModeByProject, setViewModeByProject] = useState({});

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All Systems") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const setProjectView = (id, mode) => {
    setViewModeByProject((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <section id="projects" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-indigo-400 uppercase">
              Featured Production Work
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35 }}
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
            >
              Live Storefronts &amp; Admin Portals
            </motion.h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400">
              Real production screenshots and direct links to live customer platforms and RBAC-secured administrative consoles.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none ${
                    active
                      ? "border border-indigo-400/50 bg-indigo-500/20 text-indigo-200"
                      : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isFeatured = filteredProjects.length % 2 === 1 && index === 0;
            const hasAdminPreview = Boolean(project.adminImage);
            const activeMode =
              hasAdminPreview && viewModeByProject[project.id] === "admin"
                ? "admin"
                : "frontend";
            const activeImage =
              activeMode === "admin" ? project.adminImage : project.image;
            const activeUrl =
              activeMode === "admin" && project.adminUrl
                ? project.adminUrl
                : project.liveUrl;
            const domain =
              activeMode === "frontend" && project.previewLabel
                ? project.previewLabel
                : activeUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

            return (
              <TiltedCard
                key={project.id}
                maxTilt={isFeatured ? 1.8 : 2.6}
                className={isFeatured ? "lg:col-span-2" : ""}
              >
                <SpotlightCard className="group h-full overflow-hidden">
                  <div
                    className={
                      isFeatured
                        ? "flex h-full flex-col lg:grid lg:grid-cols-12"
                        : "flex h-full flex-col"
                    }
                  >
                  {/* Browser Frame + Unobstructed Real Screenshot */}
                  <div
                    className={`flex flex-col border-b border-white/[0.08] bg-[#06070b] ${
                      isFeatured ? "lg:col-span-7 lg:border-r lg:border-b-0" : ""
                    }`}
                  >
                    {/* Clean Browser Chrome Bar (above screenshot, zero overlap) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-[#0a0d14] px-4 py-2.5">
                      <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-slate-300">
                        <Globe className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                        <span className="truncate">{domain}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {hasAdminPreview && (
                          <div className="flex items-center gap-0.5 rounded-lg border border-white/10 bg-[#06070b] p-0.5">
                            <button
                              type="button"
                              onClick={() => setProjectView(project.id, "frontend")}
                              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-medium transition ${
                                activeMode === "frontend"
                                  ? "bg-indigo-500 text-white"
                                  : "text-slate-400 hover:text-slate-100"
                              }`}
                            >
                              Frontend
                            </button>
                            <button
                              type="button"
                              onClick={() => setProjectView(project.id, "admin")}
                              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-medium transition ${
                                activeMode === "admin"
                                  ? "bg-indigo-500 text-white"
                                  : "text-slate-400 hover:text-slate-100"
                              }`}
                            >
                              Admin
                            </button>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => setInspectedProject(project)}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-indigo-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
                        >
                          Inspect Arch
                        </button>
                      </div>
                    </div>

                    <div className="relative overflow-hidden bg-[#06070b] lg:flex-1">
                      <img
                        src={activeImage}
                        alt={`${project.title} ${activeMode} screenshot`}
                        loading="lazy"
                        decoding="async"
                        className={`aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] ${
                          isFeatured ? "lg:h-full" : ""
                        }`}
                      />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div
                    className={`flex flex-1 flex-col p-6 ${
                      isFeatured ? "lg:col-span-5 lg:p-7" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-indigo-400/30 bg-indigo-500/12 px-2.5 py-0.5 font-mono text-[11px] text-indigo-200">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-slate-50">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-slate-300">{project.subtitle}</p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:outline-none"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      {project.adminUrl && (
                        <a
                          href={project.adminUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-indigo-400/50 hover:text-indigo-200 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
                        >
                          <Lock className="h-3.5 w-3.5 text-sky-400" />
                          <span>Admin Login</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}

                      <span className="ml-auto font-mono text-[11px] text-slate-400">
                        {project.client}
                      </span>
                    </div>
                  </div>
                  </div>
                </SpotlightCard>
              </TiltedCard>
            );
          })}
        </div>
      </div>

      {/* Architecture Modal */}
      <AnimatePresence>
        {inspectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0c0f16] shadow-2xl"
            >
              <div className="relative h-48 overflow-hidden border-b border-white/10">
                <img
                  src={
                    inspectedProject.adminImage &&
                    viewModeByProject[inspectedProject.id] === "admin"
                      ? inspectedProject.adminImage
                      : inspectedProject.image
                  }
                  alt={inspectedProject.title}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f16] via-[#0c0f16]/55 to-transparent" />
                <button
                  type="button"
                  onClick={() => setInspectedProject(null)}
                  className="absolute top-3 right-3 rounded-lg border border-white/15 bg-black/70 p-2 text-slate-200 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="font-mono text-[11px] text-indigo-300 uppercase">
                    System Architecture Blueprint
                  </span>
                  <h3 className="font-display text-2xl font-bold text-slate-50">
                    {inspectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-indigo-300">
                      <Shield className="h-3.5 w-3.5" />
                      <span>Auth &amp; Security</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {inspectedProject.architecture?.auth}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-sky-300">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Payments &amp; APIs</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {inspectedProject.architecture?.payments}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-amber-300">
                      <Server className="h-3.5 w-3.5" />
                      <span>Infrastructure</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {inspectedProject.architecture?.infra}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="flex items-center gap-2 font-mono text-xs text-slate-400">
                    <Database className="h-3.5 w-3.5 text-indigo-400" />
                    <span>Production URLs</span>
                  </p>
                  <div className="mt-2.5 flex flex-col gap-2">
                    <a
                      href={inspectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 font-mono text-xs text-slate-100 hover:border-indigo-400/45 hover:text-indigo-200"
                    >
                      <span>{inspectedProject.liveUrl}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    {inspectedProject.adminUrl && (
                      <a
                        href={inspectedProject.adminUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 font-mono text-xs text-sky-300 hover:border-sky-400/45"
                      >
                        <span>{inspectedProject.adminUrl}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
