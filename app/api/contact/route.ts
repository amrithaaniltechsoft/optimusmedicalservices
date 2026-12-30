import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { getContactDetails } from "@/lib/contact";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 255) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (up to 255 characters)." },
      { status: 400 },
    );
  }

  if (!email || email.length > 255 || !isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid work email address." },
      { status: 400 },
    );
  }

  if (phone.length > 50 || (phone.length > 0 && !/^\d+$/.test(phone))) {
    return NextResponse.json(
      { ok: false, error: "Phone number must contain digits only (up to 50 digits)." },
      { status: 400 },
    );
  }

  if (!message || message.length > 5000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter your verification requirements (up to 5000 characters).",
      },
      { status: 400 },
    );
  }

  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const parsedPort = Number(process.env.SMTP_PORT || "465");
  const smtpPort = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
  const smtpUser = process.env.SMTP_USER?.trim();
  const rawPass = process.env.SMTP_PASS?.trim();
  const smtpPass =
    smtpHost === "smtp.gmail.com" && rawPass
      ? rawPass.replace(/\s+/g, "")
      : rawPass;

  if (!smtpUser || !smtpPass) {
    console.error("Contact mail configuration missing: SMTP_USER or SMTP_PASS not set.");
    return NextResponse.json(
      {
        ok: false,
        error: "Mail service is not configured yet. Please contact us directly by email or phone.",
      },
      { status: 500 },
    );
  }

  const envRecipient = process.env.CONTACT_TO_EMAIL?.trim();
  const contactDetails = envRecipient ? null : await getContactDetails();
  const toEmail = envRecipient || contactDetails?.email?.trim() || smtpUser;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subject = `New Contact Enquiry from ${name.replace(/[\r\n]+/g, " ")}`;
  const textLines = [
    "New enquiry submitted on Optimus Medical Services website.",
    "",
    `Name: ${name}`,
    `Work Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    "",
    "Message:",
    message,
  ];

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827; max-width: 600px;">
      <h2 style="margin-bottom: 16px; color: #0f172a;">New Contact Enquiry</h2>
      <p style="margin: 0 0 16px; color: #475569;">
        A visitor submitted the contact form on Optimus Medical Services.
      </p>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600; width: 140px;">Name</td>
          <td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600;">Work Email</td>
          <td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${escapeHtml(email)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e2e8f0; font-weight: 600;">Phone Number</td>
          <td style="padding: 8px 12px; border: 1px solid #e2e8f0;">${escapeHtml(phone || "Not provided")}</td>
        </tr>
      </table>
      <div style="padding: 12px; border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 6px;">
        <div style="font-weight: 600; margin-bottom: 8px;">Verification Requirements</div>
        <div style="white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Optimus Medical Services" <${smtpUser}>`,
      to: toEmail,
      replyTo: email,
      subject,
      text: textLines.join("\n"),
      html,
    });

    return NextResponse.json({
      ok: true,
      message: "Thank you for your message. Our team will get back to you shortly.",
    });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to send your enquiry right now. Please try again later.",
      },
      { status: 500 },
    );
  }
}
