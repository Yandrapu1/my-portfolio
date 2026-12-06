export default function handler(_req, res) {
  res.status(200).json({
    ok: true,
    service: "pradeep-portfolio-api",
    emailConfigured: Boolean(process.env.SMTP_PASS?.trim()),
    timestamp: new Date().toISOString()
  });
}
