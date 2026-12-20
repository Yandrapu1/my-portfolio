import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Magnet } from "./reactbits/Magnet";
import { ShinyText } from "./reactbits/ShinyText";

const HERO_STAGGER = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
  }
};

export function HeroSection({ profile, onNavigate }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex flex-col justify-center overflow-hidden border-b border-[#CFD7E6] pt-10 pb-8 transition-colors duration-200 dark:border-[#242936] sm:pt-12 sm:pb-9"
    >
      {/* Brighter Orbital & Architectural Backdrop */}
      <motion.div
        aria-hidden="true"
        style={{ scale: ringScale }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        {/* Ambient Signal Blue Center Aura */}
        <div className="absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,87,255,0.13)_0%,rgba(56,189,248,0.06)_42%,transparent_72%)] blur-xl dark:bg-[radial-gradient(circle,rgba(59,130,246,0.22)_0%,rgba(56,189,248,0.09)_45%,transparent_72%)] sm:h-[580px] sm:w-[580px]" />

        {/* Outer Architectural Ring with Tick Marks */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 56, repeat: Infinity, ease: "linear" }}
          className="absolute h-[540px] w-[540px] rounded-full border border-[#0057FF]/15 dark:border-[#60A5FA]/20 sm:h-[720px] sm:w-[720px]"
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_14px_rgba(56,189,248,0.85)]" />
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#0057FF]/70 shadow-[0_0_12px_rgba(0,87,255,0.65)] dark:bg-[#60A5FA]" />
        </motion.div>

        {/* Primary Luminous Sweep Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          className="relative h-[400px] w-[400px] rounded-full border border-[#0057FF]/22 shadow-[0_0_45px_rgba(0,87,255,0.08)] dark:border-[#3B82F6]/30 dark:shadow-[0_0_60px_rgba(59,130,246,0.16)] sm:h-[540px] sm:w-[540px]"
        >
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#0057FF]/65 border-r-[#38BDF8]/35 dark:border-t-[#60A5FA]/80 dark:border-r-[#38BDF8]/50" />
          <span className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#0057FF] shadow-[0_0_18px_rgba(0,87,255,0.9)] ring-4 ring-[#0057FF]/20 dark:bg-[#60A5FA]" />
          <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_14px_rgba(56,189,248,0.9)] ring-4 ring-[#38BDF8]/20" />
        </motion.div>

        {/* Inner Counter-Rotating Dashed Precision Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="absolute h-[280px] w-[280px] rounded-full border border-dashed border-[#0057FF]/30 dark:border-[#60A5FA]/35 sm:h-[380px] sm:w-[380px]"
        >
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-b-[#0057FF]/55 border-l-[#38BDF8]/25 dark:border-b-[#60A5FA]/70 dark:border-l-[#38BDF8]/40" />
          <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#0057FF] shadow-[0_0_16px_rgba(0,87,255,0.85)] ring-4 ring-[#0057FF]/15 dark:bg-[#60A5FA]" />
          <span className="absolute top-1/2 -left-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[#38BDF8]/90 shadow-[0_0_12px_rgba(56,189,248,0.85)]" />
        </motion.div>
      </motion.div>

      {/* Main Centered Editorial Hero */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        variants={HERO_STAGGER}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto my-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6"
      >
        {/* Availability Pill */}
        <motion.div
          variants={HERO_ITEM}
          className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#CFD7E6] bg-[#F1F4F9]/95 px-4 py-1.5 text-xs shadow-2xs backdrop-blur-xs dark:border-[#242936] dark:bg-[#13161E]/95"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <ShinyText className="font-semibold">{profile.availability}</ShinyText>
          <span className="text-[#B8C3D6] dark:text-[#363D50]">·</span>
          <span className="inline-flex items-center gap-1 text-[#525866] dark:text-[#9CA3AF]">
            <MapPin className="h-3 w-3 text-[#0057FF] dark:text-[#60A5FA]" />
            {profile.location}
          </span>
        </motion.div>

        {/* Masked Display Name */}
        <div className="mt-5 overflow-hidden">
          <motion.h1
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl leading-[1.02] font-bold tracking-[-0.04em] text-[#111318] dark:text-[#F1F3F7] sm:text-6xl lg:text-[4.5rem]"
          >
            {profile.name}
          </motion.h1>
        </div>

        {/* Role Title */}
        <motion.p
          variants={HERO_ITEM}
          className="mt-3 font-display text-lg font-semibold tracking-tight text-[#0057FF] dark:text-[#60A5FA] sm:text-2xl"
        >
          {profile.role}
        </motion.p>

        {/* Clean One-Sentence Narrative */}
        <motion.p
          variants={HERO_ITEM}
          className="mt-3 max-w-2xl text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF] sm:text-base"
        >
          Crafting responsive customer experiences, resilient backend services, and dependable production web applications from concept to release.
        </motion.p>

        {/* Primary Action Cluster */}
        <motion.div
          variants={HERO_ITEM}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnet strength={0.14}>
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center gap-2 rounded-full bg-[#0057FF] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(0,87,255,0.26)] transition hover:bg-[#0046CC] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
            >
              <span>Explore Work</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </Magnet>



          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="inline-flex items-center gap-2 rounded-full border border-[#CFD7E6] bg-[#F1F4F9] px-5 py-3 text-sm font-semibold text-[#111318] shadow-2xs transition hover:border-[#0057FF]/45 hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:border-[#242936] dark:bg-[#13161E] dark:text-[#F1F3F7] dark:hover:border-[#3B82F6]/50 dark:hover:text-[#60A5FA]"
          >
            <Mail className="h-4 w-4 text-[#525866] dark:text-[#9CA3AF]" />
            <span>Contact</span>
          </button>
        </motion.div>

        {/* Minimal Direct Links */}
        <motion.div
          variants={HERO_ITEM}
          className="mt-5 flex items-center justify-center gap-5 text-xs font-medium text-[#525866] dark:text-[#9CA3AF]"
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[#111318] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:hover:text-[#F1F3F7]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <span className="text-[#B8C3D6] dark:text-[#363D50]">/</span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:hover:text-[#60A5FA]"
          >
            <Linkedin className="h-3.5 w-3.5 text-[#0057FF] dark:text-[#60A5FA]" />
            <span>LinkedIn</span>
          </a>
          <span className="text-[#B8C3D6] dark:text-[#363D50]">/</span>
          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-[11px] transition hover:text-[#111318] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:hover:text-[#F1F3F7]"
          >
            {profile.email}
          </a>
        </motion.div>
      </motion.div>

      {/* Centered Scroll Cue */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-6 flex justify-center px-4"
      >
        <button
          type="button"
          onClick={() => onNavigate("pipeline")}
          className="group inline-flex items-center gap-2 font-mono text-xs font-medium text-[#525866] transition hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:text-[#9CA3AF] dark:hover:text-[#60A5FA]"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#CFD7E6] bg-[#F1F4F9] transition-colors group-hover:border-[#0057FF]/40 dark:border-[#242936] dark:bg-[#13161E] dark:group-hover:border-[#3B82F6]/50"
          >
            <ArrowDown className="h-3 w-3 text-[#0057FF] dark:text-[#60A5FA]" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
