import nodemailer from "nodemailer";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let cachedTransporter = null;

function getTransporter() {
  const pass = process.env.SMTP_PASS?.trim();
  if (!pass) return null;

  if (cachedTransporter) return cachedTransporter;

  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT) || 465;
  const user = process.env.SMTP_USER?.trim() || "yandrapupradeep@gmail.com";

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass
    }
  });

  return cachedTransporter;
}

/**
 * Sends a portfolio inquiry notification email using Nodemailer.
 * Gracefully falls back if SMTP_PASS is not configured.
 */
export async function sendContactEmail(record) {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: "smtp_not_configured" };
  }

  const fromUser = process.env.SMTP_USER?.trim() || "yandrapupradeep@gmail.com";
  const toAddress = process.env.MAIL_TO?.trim() || fromUser;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #0f172a; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="margin: 0 0 8px; color: #1e293b;">New Portfolio Inquiry</h2>
      <p style="margin: 0 0 20px; font-size: 13px; color: #64748b;">Reference ID: <strong>${escapeHtml(record.id)}</strong> · ${escapeHtml(record.receivedAt)}</p>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; color: #64748b; width: 110px;">Name</td>
          <td style="padding: 8px 0; font-weight: 600;">${escapeHtml(record.name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Email</td>
          <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(record.email)}" style="color: #4f46e5;">${escapeHtml(record.email)}</a></td>
        </tr>
        ${
          record.company
            ? `<tr><td style="padding: 8px 0; color: #64748b;">Company</td><td style="padding: 8px 0;">${escapeHtml(record.company)}</td></tr>`
            : ""
        }
        <tr>
          <td style="padding: 8px 0; color: #64748b;">Subject</td>
          <td style="padding: 8px 0;">${escapeHtml(record.subject)}</td>
        </tr>
      </table>
      <div style="padding: 16px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(record.message)}</div>
    </div>
  `;

  const text = [
    `New Portfolio Inquiry (${record.id})`,
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    record.company ? `Company: ${record.company}` : null,
    `Subject: ${record.subject}`,
    `Received: ${record.receivedAt}`,
    "",
    record.message
  ]
    .filter(Boolean)
    .join("\n");

  const info = await transporter.sendMail({
    from: `"Portfolio Contact" <${fromUser}>`,
    to: toAddress,
    replyTo: record.email,
    subject: `[Portfolio] ${record.subject} — ${record.name}`,
    text,
    html
  });

  return { sent: true, messageId: info.messageId };
}
