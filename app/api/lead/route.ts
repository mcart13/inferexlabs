import { NextResponse } from "next/server";
import { Resend } from "resend";
import { config } from "@/lib/config";
import { escapeHtml, sanitizeHeader } from "@/lib/utils";
import { promises as fs } from "fs";
import path from "path";

interface LeadPayload {
  email: string;
  asset: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  // Honeypot field - should be empty if human
  website?: string;
}

const FREE_EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "aol.com",
  "icloud.com",
  "mail.com",
  "protonmail.com",
  "zoho.com",
  "yandex.com",
  "gmx.com",
  "live.com",
  "msn.com"
];

// Common typos mapped to their corrections
const EMAIL_TYPO_CORRECTIONS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gmaill.com": "gmail.com",
  "gmail.co": "gmail.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yahoo.co": "yahoo.com",
  "hotmal.com": "hotmail.com",
  "hotmai.com": "hotmail.com",
  "hotmail.co": "hotmail.com",
  "outloo.com": "outlook.com",
  "outlok.com": "outlook.com"
};

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 5; // 5 requests per minute per IP
const RATE_LIMIT_MAX_KEYS = 10000; // bound map size against spoofed-key memory growth

function checkRateLimit(ip: string): boolean {
  const now = Date.now();

  // Bound memory: when the map grows past the cap, sweep out expired entries.
  if (rateLimitMap.size > RATE_LIMIT_MAX_KEYS) {
    for (const [key, rec] of rateLimitMap) {
      if (now > rec.resetAt) rateLimitMap.delete(key);
    }
  }

  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return false;
  }

  record.count++;
  return true;
}

function validate(payload: LeadPayload) {
  const errors: string[] = [];

  // Honeypot check - if filled, it's a bot
  if (payload.website && payload.website.trim() !== "") {
    // Don't reveal this is a honeypot - just silently reject
    return { errors: [], isBot: true };
  }

  if (!payload.email?.trim()) {
    errors.push("Email is required.");
    return { errors, isBot: false };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(payload.email)) {
    errors.push("Please enter a valid email address.");
    return { errors, isBot: false };
  }

  // Check for suspiciously long fields (bot indicator)
  if (payload.email.length > 254) {
    return { errors: ["Invalid email address."], isBot: true };
  }

  const utmFields = [
    payload.utmSource,
    payload.utmMedium,
    payload.utmCampaign,
    payload.utmContent,
    payload.utmTerm
  ];
  for (const utm of utmFields) {
    if (utm && utm.length > 200) {
      return { errors: ["Invalid request."], isBot: true };
    }
  }

  const domain = payload.email.split("@")[1]?.toLowerCase();

  // Check for common typos first
  if (domain && EMAIL_TYPO_CORRECTIONS[domain]) {
    const corrected = EMAIL_TYPO_CORRECTIONS[domain];
    errors.push(`Did you mean ${payload.email.split("@")[0]}@${corrected}?`);
    return { errors, isBot: false };
  }

  if (FREE_EMAIL_DOMAINS.includes(domain)) {
    errors.push("Please use your work email (we don't send to Gmail, Yahoo, etc.)");
  }

  if (!payload.asset?.trim()) {
    errors.push("Asset identifier is required.");
  } else if (!/^[A-Za-z0-9_-]{1,64}$/.test(payload.asset)) {
    // Asset is always a clean slug from our own pages (e.g. "churn_blueprint").
    // Anything else is malformed/attacker input — silently reject like a bot.
    return { errors: [], isBot: true };
  }

  return { errors, isBot: false };
}

// Local backup: append each lead as a line of JSONL (see note below re: prod)
async function persistLead(leadData: Record<string, unknown>) {
  const dataDir = path.join(process.cwd(), "data");
  const leadsFile = path.join(dataDir, "leads.jsonl");

  try {
    await fs.mkdir(dataDir, { recursive: true });

    // Append-only JSONL: O(1) per write with no read-modify-write race, instead
    // of re-parsing and rewriting the entire file on every request. Note: this
    // is only a local-dev backup — Vercel's filesystem is read-only outside
    // /tmp, so the durable sink in production is the notification email. Move to
    // a real store (KV/Postgres) if leads must persist in production.
    await fs.appendFile(leadsFile, JSON.stringify(leadData) + "\n", "utf-8");
    return true;
  } catch (error) {
    console.error("[LEAD_CAPTURE] Failed to persist lead to file:", error);
    return false;
  }
}

export async function POST(request: Request) {
  // Get client IP for rate limiting. Prefer x-real-ip, which Vercel sets to the
  // trusted client IP; the leftmost x-forwarded-for hop is client-spoofable so
  // it is only a fallback for non-Vercel/local environments.
  const realIp = request.headers.get("x-real-ip")?.trim();
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = realIp || forwardedFor || "unknown";

  // Rate limit check
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let payload: LeadPayload;
  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const { errors, isBot } = validate(payload);

  // For bots, return success but don't actually process
  if (isBot) {
    return NextResponse.json({ ok: true });
  }

  if (errors.length > 0) {
    return NextResponse.json({ ok: false, errors, error: errors[0] }, { status: 400 });
  }

  // Build lead data
  const leadData = {
    email: payload.email,
    asset: payload.asset,
    utmSource: payload.utmSource || null,
    utmMedium: payload.utmMedium || null,
    utmCampaign: payload.utmCampaign || null,
    utmContent: payload.utmContent || null,
    utmTerm: payload.utmTerm || null,
    timestamp: new Date().toISOString(),
    ip: ip !== "unknown" ? ip : null
  };

  // Console log (always)
  console.log("[LEAD_CAPTURE]", JSON.stringify(leadData));

  // DURABLE STORAGE 1: Persist to file (backup)
  const filePersisted = await persistLead(leadData);
  if (!filePersisted) {
    console.error("[LEAD_CAPTURE] WARNING: File persistence failed for lead:", payload.email);
  }

  // DURABLE STORAGE 2: Send notification email if Resend is configured
  const hasEmailConfig =
    process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.SITE_URL;

  let emailSent = false;
  if (hasEmailConfig) {
    const resend = new Resend(process.env.RESEND_API_KEY);

    const utmInfo = [
      payload.utmSource && `Source: ${payload.utmSource}`,
      payload.utmMedium && `Medium: ${payload.utmMedium}`,
      payload.utmCampaign && `Campaign: ${payload.utmCampaign}`,
      payload.utmContent && `Content: ${payload.utmContent}`,
      payload.utmTerm && `Term: ${payload.utmTerm}`
    ]
      .filter(Boolean)
      .join("\n");

    const text = [
      `New Lead Magnet Download`,
      `========================`,
      ``,
      `Email: ${payload.email}`,
      `Asset: ${payload.asset}`,
      ``,
      utmInfo ? `UTM Parameters:\n${utmInfo}` : "No UTM parameters",
      ``,
      `Timestamp: ${leadData.timestamp}`,
      `Submitted from: ${process.env.SITE_URL}`
    ].join("\n");

    const html = `
      <h2>New Lead Magnet Download</h2>
      <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
      <p><strong>Asset:</strong> ${escapeHtml(payload.asset)}</p>
      ${utmInfo ? `<p><strong>UTM Parameters:</strong><br/>${escapeHtml(utmInfo).replace(/\n/g, "<br/>")}</p>` : "<p>No UTM parameters</p>"}
      <p><strong>Timestamp:</strong> ${escapeHtml(leadData.timestamp)}</p>
      <p><strong>Submitted from:</strong> ${escapeHtml(process.env.SITE_URL)}</p>
    `;

    try {
      await resend.emails.send({
        from: `${config.brandName} <mason@inferexlabs.com>`,
        to: [process.env.CONTACT_TO_EMAIL as string],
        subject: `New Lead: ${sanitizeHeader(payload.asset, 80)} - ${sanitizeHeader(payload.email, 254)}`,
        text,
        html
      });
      emailSent = true;
    } catch (error) {
      console.error("[LEAD_CAPTURE] Email notification failed:", error);
    }
  }

  // Log storage status
  console.log(
    `[LEAD_CAPTURE] Storage status - File: ${filePersisted ? "OK" : "FAILED"}, Email: ${emailSent ? "OK" : hasEmailConfig ? "FAILED" : "NOT_CONFIGURED"}`
  );

  return NextResponse.json({ ok: true, lead: leadData });
}
