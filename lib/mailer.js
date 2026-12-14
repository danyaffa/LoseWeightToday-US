import nodemailer from "nodemailer";

// Sends the SEO report through Gmail with an app password. Skips quietly if not configured.
export async function sendReport(subject, text) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, SEO_REPORT_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !SEO_REPORT_TO) return { sent: false, reason: "email not configured" };
  try {
    const t = nodemailer.createTransport({ service: "gmail", auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD } });
    await t.sendMail({ from: `SEO Agent <${GMAIL_USER}>`, to: SEO_REPORT_TO, subject, text });
    return { sent: true };
  } catch (err) {
    console.error(`[mailer.sendReport] Gmail send to SEO_REPORT_TO failed: ${err.message}`);
    return { sent: false, reason: "send failed" };
  }
}
