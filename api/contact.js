import { validateContactPayload } from "../server/services/contactValidator.js";
import { sendContactEmail } from "../server/services/mailer.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON payload." });
    }
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return res.status(400).json({ ok: false, error: validation.error });
  }

  const { record } = validation;

  try {
    const emailResult = await sendContactEmail(record);
    if (!emailResult.sent) {
      return res.status(503).json({
        ok: false,
        error: "Email service is not configured yet. Please email yandrapupradeep@gmail.com directly."
      });
    }

    return res.status(201).json({
      ok: true,
      id: record.id,
      receivedAt: record.receivedAt,
      emailDelivered: true,
      message: "Message sent! Pradeep received your inquiry via email and will reply shortly."
    });
  } catch (err) {
    console.error("Vercel contact mailer error:", err);
    return res.status(500).json({
      ok: false,
      error: "Unable to send message right now. Please email yandrapupradeep@gmail.com directly."
    });
  }
}
