import nodemailer from "nodemailer";
import { organization } from "@/data/config";

export type ContactEmailPayload = {
  fullName: string;
  phone: string;
  email: string;
  reasonLabel: string;
  message: string;
  eligibilityAck: boolean;
};

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const to = process.env.SMTP_TO?.trim() ?? organization.email;
  const from = process.env.SMTP_FROM?.trim() ?? user ?? organization.email;

  if (!host || !user || !pass) {
    return null;
  }

  return {
    host,
    port,
    user,
    pass,
    to,
    from,
  };
}

export function isSmtpConfigured(): boolean {
  return getSmtpConfig() !== null;
}

export async function sendContactEmail(payload: ContactEmailPayload) {
  const smtp = getSmtpConfig();
  if (!smtp) {
    throw new Error("SMTP is not configured");
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.port === 465,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });

  const subject = `${organization.name} — ${payload.reasonLabel}`;
  const text = [
    `New message from the ${organization.name} website`,
    "",
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Reason: ${payload.reasonLabel}`,
    `Eligibility acknowledgment: ${payload.eligibilityAck ? "Yes" : "No"}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const html = `
    <h2>New website message</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.fullName)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(payload.phone)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Reason:</strong> ${escapeHtml(payload.reasonLabel)}</p>
    <p><strong>Eligibility acknowledgment:</strong> ${payload.eligibilityAck ? "Yes" : "No"}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(payload.message).replace(/\n/g, "<br />")}</p>
  `;

  await transporter.sendMail({
    from: `"${organization.name}" <${smtp.from}>`,
    to: smtp.to,
    replyTo: payload.email,
    subject,
    text,
    html,
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
