/**
 * Sends a confirmation email. Uses Resend if RESEND_API_KEY is set, otherwise
 * logs the email to the server console (dev mode).
 */
export async function sendConfirmationEmail({ to, subject, html, text }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "lektechpvtltd@gmail.com";

  if (!apiKey) {
    console.log("\n[email:DEV-MODE] would send email:");
    console.log(`  to:      ${to}`);
    console.log(`  from:    ${from}`);
    console.log(`  subject: ${subject}`);
    console.log(`  body:    ${text || "(html body)"}\n`);
    return { ok: true, mode: "dev" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, subject, html, text }),
    });
    const data = await res.json();
    return { ok: res.ok, mode: "resend", data };
  } catch (e) {
    console.error("[email] failed:", e);
    return { ok: false, error: String(e) };
  }
}

export function applicationEmail({ name, kind, summary }) {
  const safeName = name || "there";
  return {
    subject: `LekTech — ${kind} application received`,
    text: `Hi ${safeName},\n\nWe've received your ${kind.toLowerCase()} request:\n\n${summary}\n\nA team member will reach out within 48 hours.\n\n— LekTech`,
    html: `<div style="font-family:Inter,system-ui,sans-serif;background:#0a0b12;color:#e5e7eb;padding:32px;border-radius:16px">
      <h2 style="margin:0 0 12px;font-family:'Space Grotesk',sans-serif;background:linear-gradient(90deg,#60a5fa,#a855f7,#f97316);-webkit-background-clip:text;background-clip:text;color:transparent">LekTech</h2>
      <p>Hi ${safeName},</p>
      <p>We've received your <strong>${kind}</strong> request:</p>
      <pre style="background:#10121c;padding:12px;border-radius:8px;color:#cbd5e1;white-space:pre-wrap">${summary}</pre>
      <p>A team member will reach out within 48 hours.</p>
      <p style="opacity:0.6">— LekTech</p>
    </div>`,
  };
}
