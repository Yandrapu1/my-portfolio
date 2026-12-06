import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";

export function SkillsSection({ skills }) {
  return (
    <section id="skills" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-indigo-400 uppercase">
          Technical Capabilities
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35 }}
          className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
        >
          Full-Stack &amp; Infrastructure Stack
        </motion.h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <SpotlightCard key={group.category} className="h-full p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-indigo-400" />
                  <h3 className="font-display text-base font-semibold text-slate-50">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  {group.items.length}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300 transition hover:border-indigo-400/40 hover:text-indigo-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
