import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Lock,
  Pause,
  Play,
  Webhook
} from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";

const STAGE_ICONS = {
  frontend: Cpu,
  security: Lock,
  webhooks: Webhook,
  infra: Database
};

const STAGE_FLOW_NODES = {
  frontend: ["Client Browser", "React / Next.js UI", "SSR + SEO Schema", "Storefront & Tables"],
  security: ["Incoming Route", "HTTP-Only Cookie", "RBAC Guard", "Audit Ledger"],
  webhooks: ["Checkout Event", "HMAC Signature", "Order State DB", "Courier + Alerts"],
  infra: ["Nginx SSL Proxy", "PM2 Cluster", "PostgreSQL / MySQL", "99.9% VPS Node"]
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
    }, 4400);
    return () => clearInterval(timer);
  }, [autoPlay, isInView, stages]);

  if (!stages?.length) return null;
  const activeStage = stages[activeIndex] || stages[0];
  const ActiveIcon = STAGE_ICONS[activeStage.id] || Cpu;
  const flowNodes = STAGE_FLOW_NODES[activeStage.id] || [];

  return (
    <section
      ref={sectionRef}
      id="pipeline"
      className="border-b border-[#CFD7E6] py-20 transition-colors duration-200 dark:border-[#242936] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0057FF] uppercase dark:text-[#60A5FA]">
              Interactive Architecture
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F1F3F7] sm:text-4xl"
            >
              From Localhost to 99.9% Uptime
            </motion.h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
              How every client platform flows through UI, RBAC security, payment webhooks, and Linux VPS infrastructure.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="inline-flex items-center gap-2 rounded-full border border-[#CFD7E6] bg-[#F1F4F9] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#525866] shadow-2xs transition hover:border-[#0057FF]/45 hover:text-[#111318] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:border-[#242936] dark:bg-[#13161E] dark:text-[#9CA3AF] dark:hover:border-[#3B82F6]/50 dark:hover:text-[#F1F3F7]"
          >
            {autoPlay ? (
              <Pause className="h-3 w-3 text-[#0057FF] dark:text-[#60A5FA]" />
            ) : (
              <Play className="h-3 w-3 text-[#525866] dark:text-[#9CA3AF]" />
            )}
            <span>{autoPlay ? "Auto-Flow: On" : "Auto-Flow: Paused"}</span>
          </button>
        </div>

        {/* Split Blueprint Stepper Layout */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: Connected Vertical Pipeline Stepper */}
          <div className="relative flex flex-col justify-between gap-3 lg:col-span-5">
            {stages.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.id] || Cpu;
              const isActive = idx === activeIndex;

              return (
                <motion.button
                  key={stage.id}
                  type="button"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIndex(idx);
                  }}
                  className={`group relative flex items-start gap-3.5 overflow-hidden rounded-2xl border p-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none ${
                    isActive
                      ? "border-[#0057FF]/45 bg-[#F1F4F9] shadow-[0_8px_28px_rgba(0,87,255,0.08)] dark:border-[#3B82F6]/55 dark:bg-[#13161E] dark:shadow-[0_8px_28px_rgba(0,87,255,0.16)]"
                      : "border-[#CFD7E6] bg-[#F1F4F9]/70 hover:border-[#0057FF]/30 hover:bg-[#F1F4F9] dark:border-[#242936] dark:bg-[#13161E]/65 dark:hover:border-[#3B82F6]/35 dark:hover:bg-[#13161E]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pipeline-active-rail"
                      transition={{ type: "spring", stiffness: 340, damping: 30 }}
                      className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-[#0057FF] dark:bg-[#60A5FA]"
                    />
                  )}

                  <span
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? "border-[#0057FF]/25 bg-[#EBF1FF] text-[#0057FF] dark:border-[#3B82F6]/40 dark:bg-[#0057FF]/20 dark:text-[#60A5FA]"
                        : "border-[#CFD7E6] bg-[#E5EAF2] text-[#525866] dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#9CA3AF]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#111318] dark:text-[#F1F3F7]">
                        {stage.title}
                      </h3>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isActive
                            ? "text-[#0057FF] dark:text-[#60A5FA]"
                            : "text-[#9CA3AF] dark:text-[#6B7280]"
                        }`}
                      >
                        {stage.step}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[#525866] dark:text-[#9CA3AF]">
                      {stage.subtitle}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Live Animated Blueprint Panel */}
          <div className="lg:col-span-7">
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    {/* Animated Live Signal Chain */}
                    <div className="relative overflow-hidden rounded-xl border border-[#1E2430] bg-[#111318] p-4 text-white dark:border-[#242936] dark:bg-[#090B10]">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-400 uppercase">
                        <span className="inline-flex items-center gap-1.5 text-blue-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0057FF] shadow-[0_0_8px_#0057FF]" />
                          Stage {activeStage.step} Signal Path
                        </span>
                        <span>Live Topology</span>
                      </div>

                      <div className="relative mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {flowNodes.map((node, nodeIdx) => (
                          <motion.div
                            key={node}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: nodeIdx * 0.05, duration: 0.22 }}
                            className="relative flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 font-mono text-[11px] text-slate-100"
                          >
                            <span className="truncate">{node}</span>
                            {nodeIdx < flowNodes.length - 1 && (
                              <ArrowRight className="ml-1 hidden h-3 w-3 shrink-0 text-[#60A5FA] sm:inline" />
                            )}
                          </motion.div>
                        ))}
                      </div>

                      {autoPlay && isInView && (
                        <motion.div
                          animate={{ x: ["-20%", "120%"] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] w-28 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
                        />
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0057FF]/20 bg-[#EBF1FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#0057FF] dark:border-[#3B82F6]/35 dark:bg-[#0057FF]/15 dark:text-[#60A5FA]">
                        <ActiveIcon className="h-3.5 w-3.5" />
                        <span>{activeStage.title}</span>
                      </span>
                      <span className="font-mono text-xs text-[#525866] dark:text-[#9CA3AF]">
                        {activeStage.subtitle}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#374151] dark:text-[#CBD5E1]">
                      {activeStage.description}
                    </p>

                    <div className="mt-5 space-y-2.5 rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] p-4 dark:border-[#242936] dark:bg-[#0E1117]">
                      <p className="font-mono text-[10px] font-semibold tracking-wider text-[#0057FF] uppercase dark:text-[#60A5FA]">
                        Production Guarantees
                      </p>
                      {activeStage.highlights.map((item, hIdx) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: hIdx * 0.05, duration: 0.22 }}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#111318] dark:text-[#E2E8F0]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0057FF] dark:text-[#60A5FA]" />
                          <span>{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#CFD7E6] pt-4 dark:border-[#242936]">
                    <div className="flex flex-wrap gap-1.5">
                      {activeStage.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#CFD7E6] bg-[#E5EAF2] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111318] dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#E2E8F0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveIndex((prev) => (prev + 1) % stages.length);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#0057FF]/25 bg-[#EBF1FF] px-3 py-1.5 font-mono text-xs font-semibold text-[#0057FF] transition hover:bg-[#0057FF] hover:text-white focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:border-[#3B82F6]/35 dark:bg-[#0057FF]/15 dark:text-[#60A5FA] dark:hover:bg-[#0057FF] dark:hover:text-white"
                    >
                      <span>Next Stage</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
