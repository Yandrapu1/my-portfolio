import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";

export function SkillsSection({ skills }) {
  return (
    <section id="skills" className="border-b border-[#E6E4DD] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0057FF] uppercase">
          Technical Capabilities
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35 }}
          className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl"
        >
          Full-Stack &amp; Infrastructure Stack
        </motion.h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <SpotlightCard key={group.category} className="h-full p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#0057FF]" />
                  <h3 className="font-display text-base font-bold text-[#111318]">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-[11px] font-medium text-[#525866]">
                  {group.items.length}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#E6E4DD] bg-[#F8F7F4] px-2.5 py-1 font-mono text-xs font-medium text-[#111318] transition hover:border-[#0057FF]/40 hover:bg-[#EBF1FF] hover:text-[#0057FF]"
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
