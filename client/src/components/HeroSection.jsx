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
    <section id="hero" className="relative border-b border-[#E6E4DD] pt-10 pb-20 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E6E4DD] bg-white px-3.5 py-1.5 text-xs shadow-2xs"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <ShinyText className="font-semibold">{profile.availability}</ShinyText>
              <span className="text-[#D4D1C7]">·</span>
              <span className="inline-flex items-center gap-1 text-[#525866]">
                <MapPin className="h-3 w-3 text-[#0057FF]" />
                {profile.location}
              </span>
            </motion.div>

            <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-[#111318] sm:text-5xl lg:text-[3.5rem]">
              <BlurText text={profile.name} delay={0.05} />
            </h1>

            <div className="mt-3.5 flex items-center gap-2 font-mono text-xs font-medium text-[#0057FF] sm:text-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#0057FF]" />
              <DecryptedText
                text={`${profile.role} · React.js · Node.js · PostgreSQL`}
                revealOnHover
              />
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525866] sm:text-[17px]">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnet strength={0.14}>
                <button
                  type="button"
                  onClick={() => onNavigate("projects")}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0057FF] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,87,255,0.24)] transition hover:bg-[#0046CC] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
                >
                  <span>Explore Live Platforms</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Magnet>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E6E4DD] bg-white px-4 py-3 font-mono text-xs font-medium text-[#111318] shadow-2xs transition hover:border-[#0057FF]/45 hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#525866]" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#525866]">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E4DD] bg-white px-3 py-1.5 font-medium transition hover:border-[#0057FF]/40 hover:text-[#111318] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
              >
                <Github className="h-3.5 w-3.5 text-[#111318]" />
                <span>github.com/Yandrapu1</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E4DD] bg-white px-3 py-1.5 font-medium transition hover:border-[#0057FF]/40 hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#0057FF]" />
                <span>linkedin.com/in/yandrapu-pradeep-dev</span>
              </a>
            </div>
          </div>

          {/* Right Column: Framed Dark Studio Showcase Window on Porcelain */}
          <div className="lg:col-span-6">
            <TiltedCard maxTilt={3.5}>
              <SpotlightCard className="group p-3">
                <div className="relative overflow-hidden rounded-xl border border-[#1E2430] bg-[#090B10]">
                  <img
                    src={profile.heroImage}
                    alt="Full-Stack Systems Architecture Illustration"
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-3 right-3 hidden rounded-xl border border-white/15 bg-[#090B10]/90 px-3 py-1.5 sm:block"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-100">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      <span>VPS Cluster · 99.9% Uptime</span>
                    </div>
                  </motion.div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pb-0.5">
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#0057FF] uppercase">
                      Production Stack
                    </p>
                    <p className="text-xs font-semibold text-[#111318]">
                      React · Next.js · Node.js · PostgreSQL · Nginx
                    </p>
                  </div>
                  <span className="rounded-lg border border-[#0057FF]/20 bg-[#EBF1FF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0057FF]">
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
              <div className="font-display text-3xl font-bold tracking-tight text-[#111318]">
                <CountUp
                  to={metric.value}
                  decimals={metric.decimals || 0}
                  suffix={metric.suffix || ""}
                />
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0057FF]">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#525866]">{metric.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
