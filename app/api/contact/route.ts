import { NextResponse } from "next/server";
import { validateContact, type ContactFields } from "@/lib/contact";
import { mailConfigured, sendMail } from "@/lib/mail";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_BYTES = 20_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_VISITOR = 5;
/** Keeps a flood from many addresses from using up Gmail's daily sending limit. */
const MAX_TOTAL = 30;
/** Per server instance. For a hard limit across instances, add a Vercel Firewall rule. */
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  let total = 0;
  for (const [key, times] of hits) {
    const recent = times.filter((t) => now - t < WINDOW_MS);
    if (recent.length) hits.set(key, recent);
    else hits.delete(key);
    total += recent.length;
  }
  const mine = hits.get(ip) ?? [];
  if (mine.length >= MAX_PER_VISITOR || total >= MAX_TOTAL) return true;
  hits.set(ip, [...mine, now]);
  return false;
}

const fail = (code: string, status: number, extra = {}) =>
  NextResponse.json({ ok: false, code, ...extra }, { status, headers: { "Cache-Control": "no-store" } });

/** Reads the body but stops as soon as it is too big. Null means it was. */
async function readBody(req: Request) {
  if (Number(req.headers.get("content-length")) > MAX_BYTES) return null;
  const reader = req.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export async function POST(req: Request) {
  // Browsers always send Origin on a POST, so a missing or different one isn't our form.
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    if (new URL(req.headers.get("origin") ?? "").host !== host) return fail("forbidden", 403);
  } catch {
    return fail("forbidden", 403);
  }
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return fail("invalid", 415);

  const raw = await readBody(req);
  if (raw === null) return fail("invalid", 413);
  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed;
  } catch {
    return fail("invalid", 400);
  }

  const text = (k: string) =>
    typeof body[k] === "string"
      ? (body[k] as string).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim()
      : "";
  const line = (k: string) => text(k).replace(/[\r\n\t\u2028\u2029]+/g, " ");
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

  // Checked before the limit so an unconnected form always says so.
  if (!mailConfigured) return fail("not_configured", 503);

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return fail("rate_limited", 429);

  try {
    await sendMail({
      replyTo: fields.email,
      subject: `${fields.inquiry} from ${fields.firstName} ${fields.lastName}`,
      text: [
        `Name: ${fields.firstName} ${fields.lastName}`,
        `Email: ${fields.email}`,
        `Phone: ${fields.phone || "Not given"}`,
        `About: ${fields.inquiry}`,
        "",
        fields.message,
      ].join("\n"),
    });
  } catch (err) {
    // Code and response only: the full error can carry the visitor's details.
    const { code, responseCode } = err as { code?: string; responseCode?: number };
    console.error("Contact email failed", code ?? "unknown", responseCode ?? "");
    return fail("send_failed", 502);
  }
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
