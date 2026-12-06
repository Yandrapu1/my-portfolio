import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Router } from "express";
import { createRateLimiter } from "../middleware/rateLimiter.js";
import { validateContactPayload } from "../services/contactValidator.js";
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
  const validation = validateContactPayload(req.body);
  if (!validation.ok) {
    return res.status(400).json({ ok: false, error: validation.error });
  }

  const { record } = validation;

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
