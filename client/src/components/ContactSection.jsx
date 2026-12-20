import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
        <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0057FF] uppercase dark:text-[#60A5FA]">
          Direct Connection
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F1F3F7] sm:text-4xl"
        >
          Let&apos;s Build Something Production-Grade
        </motion.h2>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#0057FF]/30 bg-[#E5EAF2] dark:border-[#3B82F6]/40 dark:bg-[#0E1117]">
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      loading="lazy"
                      className="h-full w-full scale-[1.06] object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#111318] dark:text-[#F1F3F7]">
                      Direct Contact Channels
                    </h3>
                    <p className="font-mono text-[11px] font-medium text-[#0057FF] dark:text-[#60A5FA]">
                      {profile.name} · {profile.location}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                  Open to Full-Stack Software Engineer roles, backend/admin architecture consulting,
                  and production web engineering opportunities.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-4 py-3 transition-colors hover:border-[#0057FF]/35 dark:border-[#242936] dark:bg-[#0E1117] dark:hover:border-[#3B82F6]/45">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <Mail className="h-4 w-4 shrink-0 text-[#0057FF] dark:text-[#60A5FA]" />
                      <span className="truncate font-mono text-xs font-medium text-[#111318] dark:text-[#E2E8F0]">
                        {profile.email}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText("email", profile.email)}
                      className="ml-2 shrink-0 rounded-md p-1 text-[#525866] transition hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:text-[#9CA3AF] dark:hover:text-[#60A5FA]"
                      aria-label="Copy email"
                    >
                      <AnimatePresence mode="wait">
                        {copiedField === "email" ? (
                          <motion.span
                            key="copied-email"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            className="inline-flex"
                          >
                            <Check className="h-4 w-4 text-emerald-500" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy-email"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="inline-flex"
                          >
                            <Copy className="h-4 w-4" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-4 py-3 transition-colors hover:border-[#0057FF]/35 dark:border-[#242936] dark:bg-[#0E1117] dark:hover:border-[#3B82F6]/45">
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-[#0057FF] dark:text-[#60A5FA]" />
                      <span className="font-mono text-xs font-medium text-[#111318] dark:text-[#E2E8F0]">
                        {profile.phone}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText("phone", profile.phone)}
                      className="ml-2 shrink-0 rounded-md p-1 text-[#525866] transition hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:text-[#9CA3AF] dark:hover:text-[#60A5FA]"
                      aria-label="Copy phone"
                    >
                      <AnimatePresence mode="wait">
                        {copiedField === "phone" ? (
                          <motion.span
                            key="copied-phone"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            className="inline-flex"
                          >
                            <Check className="h-4 w-4 text-emerald-500" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy-phone"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="inline-flex"
                          >
                            <Copy className="h-4 w-4" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#CFD7E6] pt-5 dark:border-[#242936]">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-3.5 py-2 text-xs font-semibold text-[#111318] transition hover:border-[#0057FF]/40 hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#E2E8F0] dark:hover:border-[#3B82F6]/50 dark:hover:text-[#60A5FA]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-3.5 py-2 text-xs font-semibold text-[#111318] transition hover:border-[#0057FF]/40 hover:text-[#0057FF] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#E2E8F0] dark:hover:border-[#3B82F6]/50 dark:hover:text-[#60A5FA]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#0057FF] dark:text-[#60A5FA]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="border-b border-[#CFD7E6] pb-3.5 dark:border-[#242936]">
                <h3 className="font-display text-lg font-bold text-[#111318] dark:text-[#F1F3F7]">
                  Send a Message
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] font-medium text-[#525866] dark:text-[#9CA3AF]"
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
                      className="w-full rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-3.5 py-2.5 text-sm text-[#111318] transition placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:bg-[#F1F4F9] focus:ring-1 focus:ring-[#0057FF]/30 focus:outline-none dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#F1F3F7] dark:placeholder:text-[#6B7280] dark:focus:border-[#3B82F6] dark:focus:bg-[#13161E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] font-medium text-[#525866] dark:text-[#9CA3AF]"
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
                      className="w-full rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-3.5 py-2.5 text-sm text-[#111318] transition placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:bg-[#F1F4F9] focus:ring-1 focus:ring-[#0057FF]/30 focus:outline-none dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#F1F3F7] dark:placeholder:text-[#6B7280] dark:focus:border-[#3B82F6] dark:focus:bg-[#13161E]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="mb-1.5 block font-mono text-[11px] font-medium text-[#525866] dark:text-[#9CA3AF]"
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
                      className="w-full rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-3.5 py-2.5 text-sm text-[#111318] transition placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:bg-[#F1F4F9] focus:ring-1 focus:ring-[#0057FF]/30 focus:outline-none dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#F1F3F7] dark:placeholder:text-[#6B7280] dark:focus:border-[#3B82F6] dark:focus:bg-[#13161E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[11px] font-medium text-[#525866] dark:text-[#9CA3AF]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Full-Stack Engineer Opportunity"
                      className="w-full rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-3.5 py-2.5 text-sm text-[#111318] transition placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:bg-[#F1F4F9] focus:ring-1 focus:ring-[#0057FF]/30 focus:outline-none dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#F1F3F7] dark:placeholder:text-[#6B7280] dark:focus:border-[#3B82F6] dark:focus:bg-[#13161E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] font-medium text-[#525866] dark:text-[#9CA3AF]"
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
                    className="w-full rounded-xl border border-[#CFD7E6] bg-[#E5EAF2] px-3.5 py-2.5 text-sm text-[#111318] transition placeholder:text-[#9CA3AF] focus:border-[#0057FF] focus:bg-[#F1F4F9] focus:ring-1 focus:ring-[#0057FF]/30 focus:outline-none dark:border-[#242936] dark:bg-[#0E1117] dark:text-[#F1F3F7] dark:placeholder:text-[#6B7280] dark:focus:border-[#3B82F6] dark:focus:bg-[#13161E]"
                  />
                </div>

                <AnimatePresence mode="wait">
                  {status.message && (
                    <motion.div
                      key={status.message}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      role="status"
                      aria-live="polite"
                      className={`rounded-xl border px-4 py-2.5 text-xs font-medium ${
                        status.type === "success"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-300"
                          : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-300"
                      }`}
                    >
                      {status.message}
                    </motion.div>
                  )}
                </AnimatePresence>

                <Magnet strength={0.14}>
                  <button
                    type="submit"
                    disabled={status.type === "loading"}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0057FF] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,87,255,0.22)] transition hover:bg-[#0046CC] focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>{status.type === "loading" ? "Sending..." : "Send Inquiry"}</span>
                  </button>
                </Magnet>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
