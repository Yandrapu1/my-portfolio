import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { Magnet } from "./reactbits/Magnet";
import { SpotlightCard } from "./reactbits/SpotlightCard";

export function ContactSection({ profile }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [copiedField, setCopiedField] = useState("");

  const copyText = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(""), 1800);
    } catch {
      setCopiedField("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setStatus({
          type: "error",
          message: payload.error || "Failed to submit inquiry."
        });
        return;
      }

      setStatus({
        type: "success",
        message: `${payload.message} (Ref: ${payload.id})`
      });
      setForm({ name: "", email: "", company: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        message: `Backend unreachable. You can email directly at ${profile.email}`
      });
    }
  };

  return (
    <section id="contact" className="pt-20 pb-32 sm:pt-24 sm:pb-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-indigo-400 uppercase">
          Direct Connection
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35 }}
          className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
        >
          Let&apos;s Build Something Production-Grade
        </motion.h2>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-indigo-400/45 bg-[#06070b]">
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      loading="lazy"
                      className="h-full w-full scale-[1.06] object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-50">
                      Direct Contact Channels
                    </h3>
                    <p className="font-mono text-[11px] text-indigo-300">
                      {profile.name} · {profile.location}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  Open to Full-Stack Software Engineer roles, backend/admin architecture consulting,
                  and production web engineering opportunities.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <Mail className="h-4 w-4 shrink-0 text-indigo-400" />
                      <span className="truncate font-mono text-xs text-slate-200">
                        {profile.email}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText("email", profile.email)}
                      className="ml-2 shrink-0 rounded-md p-1 text-slate-400 transition hover:text-indigo-300 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
                      aria-label="Copy email"
                    >
                      {copiedField === "email" ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                      <span className="font-mono text-xs text-slate-200">{profile.phone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText("phone", profile.phone)}
                      className="ml-2 shrink-0 rounded-md p-1 text-slate-400 transition hover:text-sky-300 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
                      aria-label="Copy phone"
                    >
                      {copiedField === "phone" ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/[0.07] pt-5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-white/25 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-white/25 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
                >
                  <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </SpotlightCard>
          </div>

          <div className="lg:col-span-7">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="border-b border-white/[0.08] pb-3.5">
                <h3 className="font-display text-lg font-semibold text-slate-50">
                  Send a Message
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] text-slate-400"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Recruiter / Hiring Manager"
                      className="w-full rounded-xl border border-white/10 bg-[#06070b] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-400/70 focus:ring-1 focus:ring-indigo-400/40 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] text-slate-400"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#06070b] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-400/70 focus:ring-1 focus:ring-indigo-400/40 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="mb-1.5 block font-mono text-[11px] text-slate-400"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Optional"
                      className="w-full rounded-xl border border-white/10 bg-[#06070b] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-400/70 focus:ring-1 focus:ring-indigo-400/40 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[11px] text-slate-400"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Full-Stack Engineer Opportunity"
                      className="w-full rounded-xl border border-white/10 bg-[#06070b] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-400/70 focus:ring-1 focus:ring-indigo-400/40 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] text-slate-400"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share role details, project requirements, or interview availability..."
                    className="w-full rounded-xl border border-white/10 bg-[#06070b] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-400/70 focus:ring-1 focus:ring-indigo-400/40 focus:outline-none"
                  />
                </div>

                {status.message && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border px-4 py-2.5 text-xs ${
                      status.type === "success"
                        ? "border-emerald-400/35 bg-emerald-500/12 text-emerald-200"
                        : "border-rose-400/35 bg-rose-500/12 text-rose-200"
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                <Magnet strength={0.14}>
                  <button
                    type="submit"
                    disabled={status.type === "loading"}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:outline-none disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>{status.type === "loading" ? "Sending..." : "Send Inquiry"}</span>
                  </button>
                </Magnet>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
