import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { SpotlightCard } from "./reactbits/SpotlightCard";

export function ExperienceSection({ experience, education }) {
  return (
    <section id="experience" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-indigo-400 uppercase">
          Experience &amp; Education
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35 }}
          className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
        >
          Engineering Track Record
        </motion.h2>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {experience.map((job) => (
              <SpotlightCard key={job.id} className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-indigo-400" />
                      <h3 className="font-display text-xl font-bold text-slate-50">{job.role}</h3>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-indigo-300">{job.company}</p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 text-xs text-slate-400 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200">
                      <Calendar className="h-3 w-3 text-indigo-400" />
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
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-300 uppercase">
                <GraduationCap className="h-4 w-4" />
                <span>Education &amp; Training</span>
              </div>

              <div className="mt-5 space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4"
                  >
                    <span className="font-mono text-[11px] text-indigo-300">{edu.period}</span>
                    <h4 className="mt-1 font-display text-sm font-semibold leading-snug text-slate-50">
                      {edu.degree}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {edu.institution}
                    </p>
                    <p className="mt-3 inline-block rounded-md border border-indigo-400/30 bg-indigo-500/12 px-2.5 py-0.5 font-mono text-[11px] text-indigo-200">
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
