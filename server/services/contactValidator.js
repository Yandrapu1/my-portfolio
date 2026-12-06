export function validateContactPayload(body) {
  const { name, email, company, subject, message } = body || {};

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanCompany = typeof company === "string" ? company.trim() : "";
  const cleanSubject = typeof subject === "string" ? subject.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (cleanName.length < 2) {
    return { ok: false, error: "Please enter your name (at least 2 characters)." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (cleanMessage.length < 10) {
    return { ok: false, error: "Please enter a message of at least 10 characters." };
  }

  return {
    ok: true,
    record: {
      id: `inq_${Date.now().toString(36)}`,
      name: cleanName.slice(0, 120),
      email: cleanEmail.slice(0, 160),
      company: cleanCompany.slice(0, 120),
      subject: cleanSubject.slice(0, 160) || "Portfolio Inquiry",
      message: cleanMessage.slice(0, 3000),
      receivedAt: new Date().toISOString()
    }
  };
}
