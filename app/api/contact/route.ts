import { NextResponse } from "next/server";
import { Resend } from "resend";
import { config } from "@/lib/config";
import { escapeHtml, sanitizeHeader } from "@/lib/utils";

interface ContactPayload {
  name: string;
  email: string;
  company: string;
  businessType?: string;
  currentTools?: string;
  leadSources?: string;
  message: string;
}

function validate(payload: ContactPayload) {
  const errors: string[] = [];
  if (!payload.name?.trim()) errors.push("Name is required.");
  else if (payload.name.length > 200) errors.push("Name is too long.");
  if (!payload.company?.trim()) errors.push("Business name is required.");
  else if (payload.company.length > 200) errors.push("Business name is too long.");
  if (
    !payload.email?.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
    payload.email.length > 254
  ) {
    errors.push("Valid email is required.");
  }
  // Optional context fields: not required, but length-capped to stay safe.
  for (const [label, value] of [
    ["Business type", payload.businessType],
    ["Current tools", payload.currentTools],
    ["Lead sources", payload.leadSources]
  ] as const) {
    if (value && value.length > 500) errors.push(`${label} is too long.`);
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

  // Plain text: raw values are safe (no markup interpretation).
  const text = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Business: ${payload.company}`,
    `Business type: ${payload.businessType || "—"}`,
    `Current tools: ${payload.currentTools || "—"}`,
    `Lead sources: ${payload.leadSources || "—"}`,
    "",
    payload.message,
    "",
    `Submitted from: ${process.env.SITE_URL}`
  ].join("\n");

  // HTML: every user value is escaped before interpolation.
  const html = `
    <h2>New Inferex Labs workflow teardown request</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Business:</strong> ${escapeHtml(payload.company)}</p>
    <p><strong>Business type:</strong> ${escapeHtml(payload.businessType) || "—"}</p>
    <p><strong>Current tools:</strong> ${escapeHtml(payload.currentTools) || "—"}</p>
    <p><strong>Lead sources:</strong> ${escapeHtml(payload.leadSources) || "—"}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(payload.message).replace(/\n/g, "<br />")}</p>
    <p><strong>Submitted from:</strong> ${escapeHtml(process.env.SITE_URL)}</p>
  `;

  try {
    const { error } = await resend.emails.send({
      from: `${config.brandName} <mason@inferexlabs.com>`,
      to: [process.env.CONTACT_TO_EMAIL as string],
      subject: `Inferex Labs workflow teardown request from ${sanitizeHeader(payload.name)}`,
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
