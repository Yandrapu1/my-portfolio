import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";

export function ExperienceSection({ experience, education }) {
  return (
    <section id="experience" className="border-b border-[#E6E4DD] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0057FF] uppercase">
          Experience &amp; Education
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35 }}
          className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl"
        >
          Engineering Track Record
        </motion.h2>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {experience.map((job) => (
              <SpotlightCard key={job.id} className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E6E4DD] pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-[#0057FF]" />
                      <h3 className="font-display text-xl font-bold text-[#111318]">{job.role}</h3>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#0057FF]">{job.company}</p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 text-xs text-[#525866] sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E4DD] bg-[#F8F7F4] px-3 py-1 font-mono text-[11px] font-medium text-[#111318]">
                      <Calendar className="h-3 w-3 text-[#0057FF]" />
                      {job.period}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      <MapPin className="h-3 w-3" />
                      {job.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-3">
                  {job.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#374151]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0057FF]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#0057FF] uppercase">
                <GraduationCap className="h-4 w-4" />
                <span>Education &amp; Training</span>
              </div>

              <div className="mt-5 space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-xl border border-[#E6E4DD] bg-[#F8F7F4] p-4"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#0057FF]">{edu.period}</span>
                    <h4 className="mt-1 font-display text-sm font-bold leading-snug text-[#111318]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#525866]">
                      {edu.institution}
                    </p>
                    <p className="mt-3 inline-block rounded-md border border-[#0057FF]/20 bg-[#EBF1FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0057FF]">
                      {edu.score}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
