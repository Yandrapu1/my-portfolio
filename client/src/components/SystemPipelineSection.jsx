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
    <section ref={sectionRef} id="pipeline" className="border-b border-[#E6E4DD] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0057FF] uppercase">
              Interactive Architecture
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35 }}
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl"
            >
              From Localhost to 99.9% Uptime
            </motion.h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#525866]">
              How every client platform flows through UI, RBAC security, payment webhooks, and Linux VPS infrastructure.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="inline-flex items-center gap-2 rounded-full border border-[#E6E4DD] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#525866] shadow-2xs transition hover:border-[#0057FF]/45 hover:text-[#111318] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
          >
            <Play className={`h-3 w-3 ${autoPlay ? "text-[#0057FF]" : "text-[#9CA3AF]"}`} />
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
                className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none ${
                  isActive
                    ? "border-[#0057FF]/45 bg-white shadow-[0_8px_28px_rgba(0,87,255,0.08)]"
                    : "border-[#E6E4DD] bg-white/75 hover:border-[#0057FF]/30 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isActive
                        ? "border-[#0057FF]/25 bg-[#EBF1FF] text-[#0057FF]"
                        : "border-[#E6E4DD] bg-[#F8F7F4] text-[#525866]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-medium text-[#525866]">{stage.step}</span>
                </div>

                <h3 className="mt-3.5 font-display text-base font-bold text-[#111318]">
                  {stage.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#525866]">
                  {stage.subtitle}
                </p>

                {isActive && (
                  <motion.div
                    layoutId="pipeline-active-bar"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0057FF]"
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
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0057FF]/20 bg-[#EBF1FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#0057FF]">
                <ActiveIcon className="h-3.5 w-3.5" />
                <span>Stage {activeStage.step} · {activeStage.title}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#111318]">
                {activeStage.subtitle}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                {activeStage.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeStage.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#E6E4DD] bg-[#F8F7F4] px-3 py-1 font-mono text-xs font-medium text-[#111318]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-[#E6E4DD] bg-[#F8F7F4] p-5 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold text-[#0057FF] uppercase">
                Production Guarantees
              </p>
              {activeStage.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#111318]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0057FF]" />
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
                  className="inline-flex items-center gap-1.5 rounded-lg font-mono text-xs font-semibold text-[#0057FF] transition hover:text-[#0046CC] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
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
