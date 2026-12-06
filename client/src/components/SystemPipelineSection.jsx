import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle2, Cpu, Database, Lock, Play, Webhook } from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";

const STAGE_ICONS = {
  frontend: Cpu,
  security: Lock,
  webhooks: Webhook,
  infra: Database
};

export function SystemPipelineSection({ stages }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay || !isInView || !stages?.length) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [autoPlay, isInView, stages]);

  if (!stages?.length) return null;
  const activeStage = stages[activeIndex] || stages[0];
  const ActiveIcon = STAGE_ICONS[activeStage.id] || Cpu;

  return (
    <section ref={sectionRef} id="pipeline" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-indigo-400 uppercase">
              Interactive Architecture
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35 }}
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
            >
              From Localhost to 99.9% Uptime
            </motion.h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400">
              How every client platform flows through UI, RBAC security, payment webhooks, and Linux VPS infrastructure.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-indigo-400/45 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
          >
            <Play className={`h-3 w-3 ${autoPlay ? "text-indigo-400" : "text-slate-500"}`} />
            <span>{autoPlay ? "Auto-Flow: On" : "Auto-Flow: Paused"}</span>
          </button>
        </div>

        {/* 4-Node Pipeline Selector */}
        <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, idx) => {
            const Icon = STAGE_ICONS[stage.id] || Cpu;
            const isActive = idx === activeIndex;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIndex(idx);
                }}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none ${
                  isActive
                    ? "border-indigo-400/55 bg-indigo-500/12 shadow-[0_8px_30px_rgba(99,102,241,0.16)]"
                    : "border-white/[0.08] bg-[#0c0f16] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isActive
                        ? "border-indigo-400/40 bg-indigo-500/20 text-indigo-200"
                        : "border-white/10 bg-white/[0.04] text-slate-400"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs text-slate-400">{stage.step}</span>
                </div>

                <h3 className="mt-3.5 font-display text-base font-semibold text-slate-50">
                  {stage.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  {stage.subtitle}
                </p>

                {isActive && (
                  <motion.div
                    layoutId="pipeline-active-bar"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-indigo-400 via-sky-400 to-indigo-400"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Deep-Dive Panel */}
        <SpotlightCard className="mt-6 p-6 sm:p-8">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="grid items-center gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/12 px-3 py-1 font-mono text-[11px] text-indigo-200">
                <ActiveIcon className="h-3.5 w-3.5" />
                <span>Stage {activeStage.step} · {activeStage.title}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-slate-50">
                {activeStage.subtitle}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {activeStage.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeStage.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#06070b]/90 p-5 lg:col-span-5">
              <p className="font-mono text-[11px] font-medium text-indigo-300 uppercase">
                Production Guarantees
              </p>
              {activeStage.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>{item}</span>
                </div>
              ))}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIndex((prev) => (prev + 1) % stages.length);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg font-mono text-xs text-indigo-300 transition hover:text-indigo-200 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
                >
                  <span>Next Stage</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </SpotlightCard>
      </div>
    </section>
  );
}
