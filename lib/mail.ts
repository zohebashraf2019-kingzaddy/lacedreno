import "server-only";
import nodemailer from "nodemailer";

type Mail = { replyTo: string; subject: string; text: string };

const user = process.env.GMAIL_USER?.trim();
/** Google shows app passwords in groups of four; the spaces aren't part of the password. */
const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
const to = (process.env.CONTACT_TO_EMAIL || user || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

export const mailConfigured = Boolean(user && pass && to.length);

/** Gmail only sends as the signed-in account, so the visitor's address goes in Reply-To. */
export async function sendMail({ replyTo, subject, text }: Mail) {
  if (!user || !pass) throw new Error("Gmail SMTP is not configured");
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
    // The message is plain text from a stranger: never let it pull in files or URLs.
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    await transport.sendMail({ from: { name: "LACED Website", address: user }, to, replyTo, subject, text });
  } finally {
    transport.close();
  }
}
