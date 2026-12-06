import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Linkedin,
  MapPin,
  ShieldCheck
} from "lucide-react";
import { BlurText } from "./reactbits/BlurText";
import { CountUp } from "./reactbits/CountUp";
import { DecryptedText } from "./reactbits/DecryptedText";
import { Magnet } from "./reactbits/Magnet";
import { ShinyText } from "./reactbits/ShinyText";
import { SpotlightCard } from "./reactbits/SpotlightCard";
import { TiltedCard } from "./reactbits/TiltedCard";

export function HeroSection({ profile, metrics, onNavigate }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="hero" className="relative border-b border-white/[0.06] pt-10 pb-20 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <ShinyText className="font-medium">{profile.availability}</ShinyText>
              <span className="text-slate-600">·</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="h-3 w-3 text-indigo-400" />
                {profile.location}
              </span>
            </motion.div>

            <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-slate-50 sm:text-5xl lg:text-[3.5rem]">
              <BlurText text={profile.name} delay={0.05} />
            </h1>

            <div className="mt-3.5 flex items-center gap-2 font-mono text-xs text-indigo-300 sm:text-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-sky-400" />
              <DecryptedText
                text={`${profile.role} · React.js · Node.js · PostgreSQL`}
                revealOnHover
              />
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnet strength={0.14}>
                <button
                  type="button"
                  onClick={() => onNavigate("projects")}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(99,102,241,0.32)] transition hover:bg-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:outline-none"
                >
                  <span>Explore Live Platforms</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Magnet>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0c0f16] px-4 py-3 font-mono text-xs text-slate-200 transition hover:border-indigo-400/45 hover:text-indigo-200 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 transition hover:border-white/25 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
              >
                <Github className="h-3.5 w-3.5 text-slate-300" />
                <span>github.com/Yandrapu1</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 transition hover:border-white/25 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                <span>linkedin.com/in/yandrapu-pradeep-dev</span>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Concept Frame */}
          <div className="lg:col-span-6">
            <TiltedCard maxTilt={3.5}>
              <SpotlightCard className="group border-white/12 p-3">
                <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#06070b]">
                  <img
                    src={profile.heroImage}
                    alt="Full-Stack Systems Architecture Illustration"
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06070b]/90 to-transparent" />

                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-3 right-3 hidden rounded-xl border border-white/15 bg-[#06070b]/90 px-3 py-1.5 sm:block"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-200">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      <span>VPS Cluster · 99.9% Uptime</span>
                    </div>
                  </motion.div>
                </div>

                {/* Structured Architecture Caption Bar (zero image overlap) */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pb-0.5">
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-indigo-300 uppercase">
                      Production Stack
                    </p>
                    <p className="text-xs font-medium text-slate-200">
                      React · Next.js · Node.js · PostgreSQL · Nginx
                    </p>
                  </div>
                  <span className="rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-200">
                    5+ Live Systems
                  </span>
                </div>
              </SpotlightCard>
            </TiltedCard>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <SpotlightCard key={metric.id} className="p-5">
              <div className="font-display text-3xl font-bold tracking-tight text-slate-50">
                <CountUp
                  to={metric.value}
                  decimals={metric.decimals || 0}
                  suffix={metric.suffix || ""}
                />
              </div>
              <p className="mt-1.5 text-sm font-semibold text-indigo-300">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{metric.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
