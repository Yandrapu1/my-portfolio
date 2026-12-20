import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layout,
  Server,
  ShieldCheck,
  Terminal
} from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";

const CATEGORY_ICONS = {
  Languages: Code2,
  Frontend: Layout,
  "Backend & APIs": Server,
  "Databases & Storage": Database,
  "Auth & Security": ShieldCheck,
  "DevOps & Integrations": Terminal
};

export function SkillsSection({ skills }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const [collapsed, setCollapsed] = useState({});

  const toggleNode = (category) => {
    setCollapsed((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  return (
    <section
      id="skills"
      className="border-b border-[#CFD7E6] py-20 transition-colors duration-200 dark:border-[#242936] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center">
          <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0057FF] uppercase dark:text-[#60A5FA]">
            Technical Capabilities
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F1F3F7] sm:text-4xl"
          >
            Full-Stack &amp; Infrastructure Stack
          </motion.h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
            Interactive capability tree — hover any branch to trace its signal or click a node to fold/expand leaves.
          </p>
        </div>

        {/* Animated Capability Tree */}
        <div className="relative mt-12">
          {/* Root Node */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex justify-center"
          >
            <div className="inline-flex items-center gap-3 rounded-2xl border border-[#0057FF]/35 bg-[#F1F4F9] px-5 py-3 shadow-[0_8px_28px_rgba(0,87,255,0.12)] dark:border-[#3B82F6]/45 dark:bg-[#13161E] dark:shadow-[0_10px_30px_rgba(0,87,255,0.22)]">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-[#0057FF] text-white shadow-[0_0_16px_rgba(0,87,255,0.5)]">
                <GitBranch className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="font-mono text-[10px] font-semibold tracking-wider text-[#0057FF] uppercase dark:text-[#60A5FA]">
                  Architecture Root
                </p>
                <p className="font-display text-sm font-bold text-[#111318] dark:text-[#F1F3F7]">
                  Production Stack Tree ({skills.length} Branches)
                </p>
              </div>
            </div>
          </motion.div>

          {/* Tree Trunk + Alternating Branches */}
          <div className="relative mt-8 space-y-6 pl-6 md:mt-10 md:space-y-8 md:pl-0">
            {/* Desktop Central Spine Trunk */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 bottom-8 left-1/2 hidden w-0.5 -translate-x-1/2 overflow-hidden bg-[#CFD7E6] dark:bg-[#242936] md:block"
            >
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-top bg-gradient-to-b from-[#0057FF] via-[#38BDF8] to-[#0057FF]/40"
              />
            </div>

            {/* Mobile Left Spine Trunk */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 bottom-6 left-2 w-0.5 bg-[#CFD7E6] dark:bg-[#242936] md:hidden"
            >
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-top bg-gradient-to-b from-[#0057FF] to-[#38BDF8]/50"
              />
            </div>

            {skills.map((group, idx) => {
              const GroupIcon = CATEGORY_ICONS[group.category] || Cpu;
              const isLeft = idx % 2 === 0;
              const isActive = activeCategory === group.category;
              const isOpen = !collapsed[group.category];

              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, x: isLeft ? -20 : 20, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  onMouseEnter={() => setActiveCategory(group.category)}
                  onMouseLeave={() => setActiveCategory(null)}
                  className="relative grid items-center md:grid-cols-2 md:gap-14"
                >
                  {/* Mobile Node Dot + Arm */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[21px] h-3 w-3 rounded-full border-2 transition-all md:hidden ${
                      isActive
                        ? "scale-125 border-[#0057FF] bg-[#0057FF] shadow-[0_0_12px_rgba(0,87,255,0.7)]"
                        : "border-[#0057FF] bg-[#F1F4F9] dark:border-[#60A5FA] dark:bg-[#13161E]"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-[29px] -left-[9px] h-0.5 w-3 bg-[#0057FF]/45 dark:bg-[#60A5FA]/45 md:hidden"
                  />

                  {/* Desktop Center Junction Node + Animated SVG Branch Arm */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block"
                  >
                    <motion.span
                      animate={
                        isActive
                          ? { scale: 1.35 }
                          : { scale: 1 }
                      }
                      transition={{ type: "spring", stiffness: 360, damping: 22 }}
                      className={`block h-3.5 w-3.5 rounded-full border-2 transition-colors ${
                        isActive
                          ? "border-[#38BDF8] bg-[#0057FF] shadow-[0_0_16px_rgba(0,87,255,0.85)] ring-4 ring-[#0057FF]/20"
                          : "border-[#0057FF] bg-[#F1F4F9] ring-4 ring-[#E5EAF2] dark:border-[#60A5FA] dark:bg-[#13161E] dark:ring-[#0B0D12]"
                      }`}
                    />
                  </div>

                  {/* Desktop Horizontal Curved SVG Branch Line */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 64 28"
                    fill="none"
                    className={`pointer-events-none absolute top-1/2 hidden h-7 w-10 -translate-y-1/2 md:block ${
                      isLeft ? "right-1/2 mr-1.5" : "left-1/2 ml-1.5 -scale-x-100"
                    }`}
                  >
                    <motion.path
                      d="M64 14 C 42 14, 24 14, 0 14"
                      stroke={isActive ? "#0057FF" : "currentColor"}
                      strokeWidth={isActive ? "2.4" : "1.5"}
                      strokeLinecap="round"
                      className={
                        isActive
                          ? "drop-shadow-[0_0_6px_rgba(0,87,255,0.6)]"
                          : "text-[#0057FF]/35 dark:text-[#60A5FA]/35"
                      }
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: 0.1 + idx * 0.04 }}
                    />
                  </svg>

                  {/* Branch Card (Alternates Left / Right on md+) */}
                  <div className={isLeft ? "md:col-start-1" : "md:col-start-2"}>
                    <SpotlightCard
                      className={`transition-all duration-200 ${
                        isActive
                          ? "border-[#0057FF]/55 shadow-[0_10px_30px_rgba(0,87,255,0.1)] dark:border-[#3B82F6]/65 dark:shadow-[0_10px_30px_rgba(0,87,255,0.2)]"
                          : ""
                      }`}
                    >
                      {/* Branch Header Toggle */}
                      <button
                        type="button"
                        onClick={() => toggleNode(group.category)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                              isActive
                                ? "border-[#0057FF] bg-[#0057FF] text-white shadow-[0_4px_14px_rgba(0,87,255,0.3)]"
                                : "border-[#0057FF]/20 bg-[#EBF1FF] text-[#0057FF] dark:border-[#3B82F6]/35 dark:bg-[#0057FF]/15 dark:text-[#60A5FA]"
                            }`}
                          >
                            <GroupIcon className="h-4 w-4" />
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] font-semibold text-[#0057FF] dark:text-[#60A5FA]">
                                0{idx + 1}
                              </span>
                              <h3 className="font-display text-base font-bold text-[#111318] dark:text-[#F1F3F7]">
                                {group.category}
                              </h3>
                            </div>
                            <p className="font-mono text-[10px] text-[#525866] dark:text-[#9CA3AF]">
                              {group.items.length} nodes connected
                            </p>
                          </div>
                        </div>

                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#525866] transition-transform duration-200 dark:text-[#9CA3AF] ${
                            isOpen ? "rotate-180 text-[#0057FF] dark:text-[#60A5FA]" : ""
                          }`}
                        />
                      </button>

                      {/* Collapsible Twig Leaves */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden border-t border-[#CFD7E6] dark:border-[#242936]"
                          >
                            <div className="relative ml-7 border-l border-dashed border-[#0057FF]/35 py-3.5 pr-5 pl-4 dark:border-[#60A5FA]/35">
                              <div className="flex flex-wrap gap-2">
                                {group.items.map((item, leafIdx) => (
                                  <motion.span
                                    key={item}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      delay: leafIdx * 0.025,
                                      duration: 0.2
                                    }}
                                    whileHover={{ y: -2, scale: 1.03 }}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CFD7E6] bg-[#E5EAF2] px-2.5 py-1 font-mono text-xs font-medium text-[#111318] transition-colors hover:border-[#0057FF]/50 hover:bg-[#EBF1FF] hover:text-[#0057FF] dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#E2E8F0] dark:hover:border-[#3B82F6]/55 dark:hover:bg-[#0057FF]/20 dark:hover:text-[#60A5FA]"
                                  >
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#0057FF]/75 dark:bg-[#60A5FA]" />
                                    <span>{item}</span>
                                  </motion.span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </SpotlightCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
