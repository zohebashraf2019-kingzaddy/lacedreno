import { NextResponse } from "next/server";
import { validateContact, type ContactFields } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
/** Per server instance. For a hard limit across instances, add a Vercel Firewall rule. */
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const fail = (code: string, status: number, extra = {}) => NextResponse.json({ ok: false, code, ...extra }, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin) {
    try {
      if (new URL(origin).host !== host) return fail("forbidden", 403);
    } catch {
      return fail("forbidden", 403);
    }
  }

  const raw = await req.text();
  if (raw.length > 20_000) return fail("invalid", 413);
  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error();
    body = parsed;
  } catch {
    return fail("invalid", 400);
  }

  const text = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const line = (k: string) => text(k).replace(/[\r\n]+/g, " ");
  const fields: ContactFields = {
    firstName: line("firstName"),
    lastName: line("lastName"),
    email: line("email"),
    phone: line("phone"),
    inquiry: line("inquiry"),
    message: text("message"),
    consent: body.consent === true,
  };

  // Hidden field that people never see, and a form sent faster than anyone can type.
  if (text("website") || !(Number(body.elapsed) > 2500)) return fail("spam", 400);

  const errors = validateContact(fields);
  if (Object.keys(errors).length) return fail("invalid", 422, { errors });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail("rate_limited", 429);

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) return fail("not_configured", 503);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL || "LACED Website <onboarding@resend.dev>",
        to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: fields.email,
        subject: `${fields.inquiry} from ${fields.firstName} ${fields.lastName}`,
        text: [
          `Name: ${fields.firstName} ${fields.lastName}`,
          `Email: ${fields.email}`,
          `Phone: ${fields.phone || "Not given"}`,
          `About: ${fields.inquiry}`,
          "",
          fields.message,
        ].join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("Contact email failed", res.status, await res.text());
      return fail("send_failed", 502);
    }
  } catch (err) {
    console.error("Contact email failed", err);
    return fail("send_failed", 502);
  }
  return NextResponse.json({ ok: true });
}
