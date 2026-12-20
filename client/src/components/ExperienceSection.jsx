import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";

export function ExperienceSection({ experience, education }) {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 70%"]
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <section
      id="experience"
      className="border-b border-[#CFD7E6] py-20 transition-colors duration-200 dark:border-[#242936] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0057FF] uppercase dark:text-[#60A5FA]">
          Experience &amp; Education
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F1F3F7] sm:text-4xl"
        >
          Engineering Track Record
        </motion.h2>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Scroll-Linked Timeline Column */}
          <div ref={timelineRef} className="relative space-y-6 pl-0 sm:pl-7 lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-2.5 hidden w-0.5 bg-[#CFD7E6] dark:bg-[#242936] sm:block"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: spineScaleY }}
              className="absolute top-6 bottom-6 left-2.5 hidden w-0.5 origin-top bg-[#0057FF] dark:bg-[#60A5FA] sm:block"
            />

            {experience.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] hidden h-3 w-3 rounded-full border-2 border-[#0057FF] bg-[#F1F4F9] ring-4 ring-[#E5EAF2] dark:border-[#60A5FA] dark:bg-[#13161E] dark:ring-[#0B0D12] sm:block"
                />

                <SpotlightCard className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#CFD7E6] pb-4 dark:border-[#242936]">
                    <div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-[#0057FF] dark:text-[#60A5FA]" />
                        <h3 className="font-display text-xl font-bold text-[#111318] dark:text-[#F1F3F7]">
                          {job.role}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#0057FF] dark:text-[#60A5FA]">
                        {job.company}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 text-xs text-[#525866] dark:text-[#9CA3AF] sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFD7E6] bg-[#E5EAF2] px-3 py-1 font-mono text-[11px] font-medium text-[#111318] dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#E2E8F0]">
                        <Calendar className="h-3 w-3 text-[#0057FF] dark:text-[#60A5FA]" />
                        {job.period}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                        <MapPin className="h-3 w-3" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {job.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 rounded-lg px-2 py-1 text-sm leading-relaxed text-[#374151] transition-colors hover:bg-[#E5EAF2] dark:text-[#CBD5E1] dark:hover:bg-[#1A202E]/60"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0057FF] dark:bg-[#60A5FA]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-24 lg:col-span-4"
          >
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#0057FF] uppercase dark:text-[#60A5FA]">
                <GraduationCap className="h-4 w-4" />
                <span>Education &amp; Training</span>
              </div>

              <div className="mt-5 space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] p-4 transition-colors hover:border-[#0057FF]/35 dark:border-[#242936] dark:bg-[#0E1117] dark:hover:border-[#3B82F6]/45"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#0057FF] dark:text-[#60A5FA]">
                      {edu.period}
                    </span>
                    <h4 className="mt-1 font-display text-sm font-bold leading-snug text-[#111318] dark:text-[#F1F3F7]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                      {edu.institution}
                    </p>
                    <p className="mt-3 inline-block rounded-md border border-[#0057FF]/20 bg-[#EBF1FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0057FF] dark:border-[#3B82F6]/35 dark:bg-[#0057FF]/15 dark:text-[#60A5FA]">
                      {edu.score}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
