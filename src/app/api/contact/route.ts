import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/lib/site";

// Simple in-memory rate limiter. Suitable for a single server instance;
// for multi-instance deployments use a shared store (e.g. Upstash Redis).
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (recentRequests.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    recentRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  recentRequests.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: {
  fullName: string;
  companyName: string;
  designation: string;
  workEmail: string;
  contactNumber: string;
  serviceRequired: string;
  monthlyVolume: string;
  message: string;
}): string {
  const rows: [string, string][] = [
    ["Full Name", data.fullName],
    ["Company Name", data.companyName],
    ["Designation", data.designation],
    ["Work Email", data.workEmail],
    ["Contact Number", data.contactNumber],
    ["Service Required", data.serviceRequired],
    ["Expected Monthly Volume", data.monthlyVolume || "Not specified"],
  ];

  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#0b1630;width:200px;vertical-align:top;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#334155;">${escapeHtml(
          value
        )}</td></tr>`
    )
    .join("");

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background-color:#f5f7fa;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
      <div style="background:#0b1630;padding:20px 24px;">
        <p style="margin:0;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:#5eead4;font-weight:700;">Trishul Verify</p>
        <h1 style="margin:6px 0 0;font-size:20px;color:#ffffff;">New Consultation Enquiry</h1>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${tableRows}</table>
        <h2 style="margin:20px 0 8px;font-size:14px;color:#0b1630;">Message</h2>
        <p style="margin:0;font-size:14px;line-height:1.7;color:#334155;white-space:pre-wrap;">${escapeHtml(
          data.message
        )}</p>
      </div>
      <div style="padding:14px 24px;background:#f5f7fa;font-size:12px;color:#64748b;">
        Submitted via the contact form at ${escapeHtml(site.url)}
      </div>
    </div>
  </body>
</html>`;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many submissions from this connection. Please wait a few minutes or email us directly.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request. Please check the form and try again." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot: silently reject bots that fill the hidden field.
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_SECURE,
      SMTP_USER,
      SMTP_PASS,
      SMTP_FROM,
      CONTACT_TO_EMAIL,
    } = process.env;

    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
      console.error(
        "Contact form email service is not configured. Set SMTP_HOST, SMTP_USER and SMTP_PASS."
      );
      return NextResponse.json(
        {
          ok: false,
          error:
            "Our email service is temporarily unavailable. Please email us directly at contact@trishulverify.com.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: SMTP_SECURE === "true",
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    const to = CONTACT_TO_EMAIL || site.email;
    const from = SMTP_FROM || SMTP_USER;

    await transporter.sendMail({
      from: `"Trishul Verify Website" <${from}>`,
      to,
      replyTo: `"${data.fullName}" <${data.workEmail}>`,
      subject: `New enquiry: ${data.serviceRequired} — ${data.companyName}`,
      text: [
        "New Consultation Enquiry — Trishul Verify",
        "",
        `Full Name: ${data.fullName}`,
        `Company Name: ${data.companyName}`,
        `Designation: ${data.designation}`,
        `Work Email: ${data.workEmail}`,
        `Contact Number: ${data.contactNumber}`,
        `Service Required: ${data.serviceRequired}`,
        `Expected Monthly Volume: ${data.monthlyVolume || "Not specified"}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
      html: buildEmailHtml(data),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Our email service is temporarily unavailable. Please try again shortly or email us directly at contact@trishulverify.com.",
      },
      { status: 500 }
    );
  }
}
