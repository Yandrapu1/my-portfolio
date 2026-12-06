import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Router } from "express";
import { createRateLimiter } from "../middleware/rateLimiter.js";
import { sendContactEmail } from "../services/mailer.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MESSAGES_FILE = path.join(__dirname, "..", "data", "messages.json");

const router = Router();
const contactLimiter = createRateLimiter({ windowMs: 60_000, max: 6 });

router.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "pradeep-portfolio-api",
    status: "operational",
    emailConfigured: Boolean(process.env.SMTP_PASS?.trim()),
    nodeVersion: process.version,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

router.post("/contact", contactLimiter, async (req, res) => {
  const { name, email, company, subject, message } = req.body || {};

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanCompany = typeof company === "string" ? company.trim() : "";
  const cleanSubject = typeof subject === "string" ? subject.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (cleanName.length < 2) {
    return res.status(400).json({ ok: false, error: "Please enter your name (at least 2 characters)." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
  }
  if (cleanMessage.length < 10) {
    return res.status(400).json({ ok: false, error: "Please enter a message of at least 10 characters." });
  }

  const record = {
    id: `inq_${Date.now().toString(36)}`,
    name: cleanName.slice(0, 120),
    email: cleanEmail.slice(0, 160),
    company: cleanCompany.slice(0, 120),
    subject: cleanSubject.slice(0, 160) || "Portfolio Inquiry",
    message: cleanMessage.slice(0, 3000),
    receivedAt: new Date().toISOString()
  };

  try {
    let existing = [];
    try {
      const raw = await fs.readFile(MESSAGES_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.unshift(record);
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing.slice(0, 200), null, 2), "utf8");

    let emailResult = { sent: false, reason: "smtp_not_configured" };
    try {
      emailResult = await sendContactEmail(record);
    } catch (mailErr) {
      console.error("Nodemailer delivery failed:", mailErr);
      emailResult = { sent: false, reason: "smtp_error" };
    }

    return res.status(201).json({
      ok: true,
      id: record.id,
      receivedAt: record.receivedAt,
      emailDelivered: emailResult.sent,
      message: emailResult.sent
        ? "Message sent! Pradeep received your inquiry via email and will reply shortly."
        : "Inquiry saved! (Configure SMTP_PASS in server/.env to also forward to Gmail.)"
    });
  } catch (err) {
    console.error("Failed to persist contact inquiry:", err);
    return res.status(500).json({
      ok: false,
      error: "Unable to save inquiry right now. Please email yandrapupradeep@gmail.com directly."
    });
  }
});

export default router;
