import { NextResponse } from "next/server";
import { Resend } from "resend";
import { config } from "@/lib/config";
import { escapeHtml, sanitizeHeader } from "@/lib/utils";

interface ContactPayload {
  name: string;
  email: string;
  company: string;
  ats: string;
  message: string;
}

function validate(payload: ContactPayload) {
  const errors: string[] = [];
  if (!payload.name?.trim()) errors.push("Name is required.");
  else if (payload.name.length > 200) errors.push("Name is too long.");
  if (!payload.company?.trim()) errors.push("Company is required.");
  else if (payload.company.length > 200) errors.push("Company is too long.");
  if (!payload.ats?.trim()) errors.push("ATS/CRM is required.");
  else if (payload.ats.length > 200) errors.push("ATS/CRM is too long.");
  if (
    !payload.email?.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
    payload.email.length > 254
  ) {
    errors.push("Valid email is required.");
  }
  if (!payload.message?.trim() || payload.message.trim().length < 10) {
    errors.push("Message should be at least 10 characters.");
  } else if (payload.message.length > 10000) {
    errors.push("Message is too long.");
  }
  return errors;
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const errors = validate(payload);
  if (errors.length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const missing = [
    !process.env.RESEND_API_KEY && "RESEND_API_KEY",
    !process.env.CONTACT_TO_EMAIL && "CONTACT_TO_EMAIL",
    !process.env.SITE_URL && "SITE_URL"
  ].filter(Boolean) as string[];

  if (missing.length > 0) {
    const message = `Email not configured. Missing: ${missing.join(", ")}.`;
    const status = process.env.NODE_ENV === "production" ? 503 : 500;
    return NextResponse.json({ ok: false, error: message, missing }, { status });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const text = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company}`,
    `ATS/CRM: ${payload.ats}`,
    "",
    payload.message,
    "",
    `Submitted from: ${process.env.SITE_URL}`
  ].join("\n");

  const html = `
    <h2>New DeskOps inquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(payload.company)}</p>
    <p><strong>ATS/CRM:</strong> ${escapeHtml(payload.ats)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(payload.message).replace(/\n/g, "<br />")}</p>
    <p><strong>Submitted from:</strong> ${escapeHtml(process.env.SITE_URL)}</p>
  `;

  try {
    const { error } = await resend.emails.send({
      from: `${config.brandName} <mason@inferexlabs.com>`,
      to: [process.env.CONTACT_TO_EMAIL as string],
      subject: `DeskOps inquiry from ${sanitizeHeader(payload.name)}`,
      text,
      html
    });

    if (error) {
      return NextResponse.json({ ok: false, error: "Email failed to send." }, { status: 502 });
    }
  } catch (error) {
    return NextResponse.json({ ok: false, error: "Email failed to send." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
