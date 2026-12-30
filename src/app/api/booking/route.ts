import nodemailer from "nodemailer";
import { createHash } from "node:crypto";

export const runtime = "nodejs";

const recent = new Map<string, { expires: number; pending: boolean }>();
const WINDOW_MS = 10 * 60 * 1000;
const bookingRecipient = "poole.reid@gmail.com";

const serviceOptions = new Set([
  "Live performance",
  "Wedding music",
  "Corporate or private event",
  "Private lessons",
  "School or college teaching",
  "Artist development",
  "Creative event direction",
  "Music technology",
  "Other",
]);

type BookingInquiry = {
  service: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  location: string;
  guests: string;
  budget: string;
  referral: string;
  details: string;
  website: string;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function parseInquiry(value: unknown): BookingInquiry | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const body = value as Record<string, unknown>;
  const inquiry = {
    service: clean(body.service, 100),
    name: clean(body.name, 100),
    email: clean(body.email, 254).toLowerCase(),
    phone: clean(body.phone, 50),
    date: clean(body.date, 20),
    location: clean(body.location, 200),
    guests: clean(body.guests, 50),
    budget: clean(body.budget, 100),
    referral: clean(body.referral, 200),
    details: clean(body.details, 5000),
    website: clean(body.website, 200),
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (
    !serviceOptions.has(inquiry.service) ||
    inquiry.name.length < 2 ||
    !emailPattern.test(inquiry.email) ||
    inquiry.details.length < 10
  ) {
    return null;
  }

  return inquiry;
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );
}

function valueOrFallback(value: string, fallback = "Not provided") {
  return value || fallback;
}

function formatPlainSection(title: string, rows: string[][]) {
  return [
    title.toUpperCase(),
    "-".repeat(title.length),
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\r\n");
}

function renderRows(rows: string[][]) {
  return rows
    .map(
      ([label, value]) => `
        <tr>
          <th style="border-bottom:1px solid #eadfcb;color:#6f5841;font-size:12px;font-weight:700;letter-spacing:.04em;padding:12px 18px 12px 0;text-align:left;text-transform:uppercase;vertical-align:top;width:180px">${escapeHtml(label)}</th>
          <td style="border-bottom:1px solid #eadfcb;color:#201a14;font-size:15px;padding:12px 0;vertical-align:top">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");
}

function renderEmailShell({
  eyebrow,
  title,
  intro,
  body,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  body: string;
}) {
  return `
    <!doctype html>
    <html>
      <body style="background:#f4efe6;margin:0;padding:0">
        <table role="presentation" style="background:#f4efe6;border-collapse:collapse;width:100%">
          <tr>
            <td style="padding:32px 18px">
              <table role="presentation" style="background:#fffaf0;border:1px solid #eadfcb;border-collapse:collapse;margin:0 auto;max-width:720px;width:100%">
                <tr>
                  <td style="background:#17130f;color:#fffaf0;padding:28px 32px">
                    <p style="color:#c89b5f;font-family:Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:.14em;margin:0 0 10px;text-transform:uppercase">${escapeHtml(eyebrow)}</p>
                    <h1 style="font-family:Georgia,serif;font-size:32px;font-weight:400;line-height:1.1;margin:0">${escapeHtml(title)}</h1>
                    <p style="color:#e8decd;font-family:Arial,sans-serif;font-size:15px;line-height:1.5;margin:14px 0 0">${escapeHtml(intro)}</p>
                  </td>
                </tr>
                ${body}
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

function buildAdminEmail(inquiry: BookingInquiry) {
  const contactFields = [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Phone", valueOrFallback(inquiry.phone)],
  ];
  const eventFields = [
    ["Service", inquiry.service],
    ["Preferred date", valueOrFallback(inquiry.date, "Flexible / not provided")],
    ["Location", valueOrFallback(inquiry.location)],
    ["Guest count", valueOrFallback(inquiry.guests)],
    ["Budget", valueOrFallback(inquiry.budget)],
    ["How they found Reid", valueOrFallback(inquiry.referral)],
  ];
  const heading = `${inquiry.service} inquiry from ${inquiry.name}`;
  const text = [
    heading,
    "=".repeat(heading.length),
    "",
    formatPlainSection("Contact", contactFields),
    "",
    formatPlainSection("Event", eventFields),
    "",
    "PROJECT DETAILS",
    "---------------",
    "",
    inquiry.details,
    "",
    "Reply directly to this email to respond to the sender.",
  ].join("\r\n");
  const html = renderEmailShell({
    eyebrow: "New website inquiry",
    title: inquiry.service,
    intro: `From ${inquiry.name}. Reply to this email to respond directly.`,
    body: `
      <tr>
        <td style="padding:30px 32px 8px">
          <h2 style="color:#17130f;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.12em;margin:0 0 8px;text-transform:uppercase">Contact</h2>
          <table role="presentation" style="border-collapse:collapse;font-family:Arial,sans-serif;width:100%">
            ${renderRows(contactFields)}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px 8px">
          <h2 style="color:#17130f;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.12em;margin:0 0 8px;text-transform:uppercase">Event</h2>
          <table role="presentation" style="border-collapse:collapse;font-family:Arial,sans-serif;width:100%">
            ${renderRows(eventFields)}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px 34px">
          <h2 style="color:#17130f;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.12em;margin:0 0 12px;text-transform:uppercase">Project details</h2>
          <div style="background:#f4efe6;border-left:4px solid #c89b5f;color:#201a14;font-family:Georgia,serif;font-size:17px;line-height:1.65;padding:20px 22px;white-space:pre-wrap">${escapeHtml(inquiry.details)}</div>
        </td>
      </tr>
    `,
  });

  return { text, html };
}

function buildConfirmationEmail(inquiry: BookingInquiry) {
  const summaryRows = [
    ["Service", inquiry.service],
    ["Preferred date", valueOrFallback(inquiry.date, "Flexible / not provided")],
    ["Location", valueOrFallback(inquiry.location)],
  ];
  const text = [
    `Hi ${inquiry.name},`,
    "",
    "Thanks for reaching out through reidpoole.com. Your inquiry was received, and Reid will review the details and reply by email.",
    "",
    formatPlainSection("Inquiry summary", summaryRows),
    "",
    "Project details:",
    inquiry.details,
    "",
    "If anything changes, reply to Reid at poole.reid@gmail.com.",
  ].join("\r\n");
  const html = renderEmailShell({
    eyebrow: "Inquiry received",
    title: "Thanks for reaching out.",
    intro:
      "Your message was sent to Reid. He will review the details and reply by email.",
    body: `
      <tr>
        <td style="padding:30px 32px 8px">
          <h2 style="color:#17130f;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.12em;margin:0 0 8px;text-transform:uppercase">Inquiry summary</h2>
          <table role="presentation" style="border-collapse:collapse;font-family:Arial,sans-serif;width:100%">
            ${renderRows(summaryRows)}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px 34px">
          <h2 style="color:#17130f;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.12em;margin:0 0 12px;text-transform:uppercase">What happens next</h2>
          <p style="color:#201a14;font-family:Arial,sans-serif;font-size:15px;line-height:1.7;margin:0 0 14px">Reid usually replies within 1-2 business days with availability, follow-up questions, or next-step options.</p>
          <p style="color:#201a14;font-family:Arial,sans-serif;font-size:15px;line-height:1.7;margin:0">If anything changes, reply to <a href="mailto:poole.reid@gmail.com" style="color:#8b5d2a">poole.reid@gmail.com</a>.</p>
        </td>
      </tr>
    `,
  });

  return { text, html };
}

export async function POST(request: Request) {
  const requestOrigin = request.headers.get("origin");
  if (requestOrigin && requestOrigin !== new URL(request.url).origin) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return Response.json({ error: "Inquiry is too long." }, { status: 413 });
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (body && typeof body === "object" && "website" in body && clean(body.website, 200)) return Response.json({ ok: true });
  const inquiry = parseInquiry(body);
  if (!inquiry) {
    return Response.json(
      { error: "Please check the required fields and try again." },
      { status: 400 },
    );
  }

  // Silently accept bot submissions so the honeypot does not reveal itself.
  if (inquiry.website) {
    return Response.json({ ok: true });
  }

  const username = process.env.BOOKING_EMAIL_USERNAME;
  const password = process.env.BOOKING_EMAIL_PASSWORD;
  if (!username || !password) {
    console.error("Booking email credentials are not configured.");
    return Response.json(
      { error: "Booking email is temporarily unavailable." },
      { status: 503 },
    );
  }

  const now = Date.now();
  for (const [key, entry] of recent) if (entry.expires <= now) recent.delete(key);
  const fingerprint = createHash("sha256").update(JSON.stringify(inquiry)).digest("hex");
  const existing = recent.get(fingerprint);
  if (existing) return existing.pending ? Response.json({ error: "Your inquiry is already being sent. Please wait a moment." }, { status: 409 }) : Response.json({ ok: true });
  if (recent.size >= 1000) return Response.json({ error: "Please try again in a few minutes." }, { status: 429 });
  recent.set(fingerprint, { expires: now + WINDOW_MS, pending: true });

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: username, pass: password },
  });
  const adminEmail = buildAdminEmail(inquiry);
  const confirmationEmail = buildConfirmationEmail(inquiry);

  try {
    await transporter.sendMail({
      from: `"Reid Poole Website" <${username}>`,
      to: process.env.BOOKING_EMAIL_TO || bookingRecipient,
      replyTo: inquiry.email,
      subject: `${inquiry.service} inquiry from ${inquiry.name}`,
      ...adminEmail,
    });

    recent.set(fingerprint, { expires: Date.now() + WINDOW_MS, pending: false });
    try {
      await transporter.sendMail({
      from: `"Reid Poole" <${username}>`,
      to: inquiry.email,
      replyTo: process.env.BOOKING_EMAIL_TO || bookingRecipient,
      subject: "Reid Poole received your inquiry",
      ...confirmationEmail,
    });
    } catch {
      // The admin inquiry already arrived; a failed receipt must not prompt a duplicate submission.
      console.error("Booking confirmation receipt failed.");
    }

    return Response.json({ ok: true });
  } catch (error) {
    recent.delete(fingerprint);
    console.error("Unable to send booking inquiry.", error instanceof Error ? error.name : "Unknown error");
    return Response.json(
      { error: "Your inquiry could not be sent. Please try again." },
      { status: 502 },
    );
  }
}
