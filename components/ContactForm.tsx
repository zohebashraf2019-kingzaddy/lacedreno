"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { validateContact, type ContactErrors, type ContactFields } from "@/lib/contact";
import { inquiryTypes, site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const problems: Record<string, string> = {
  not_configured: "This form isn't connected to the shop's inbox yet, so your message was not sent.",
  rate_limited: "You've sent several messages in a short time, so this one was not sent. Try again in 10 minutes.",
  spam: "Your message was not sent. Wait a few seconds, then send it again.",
};

export function ContactForm({ configured }: { configured: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [problem, setProblem] = useState("");
  const opened = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    opened.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  const showErrors = (e: ContactErrors) => {
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "sending") return;
    const d = new FormData(ev.currentTarget);
    const s = (k: string) => String(d.get(k) ?? "").trim();
    const fields: ContactFields = {
      firstName: s("firstName"),
      lastName: s("lastName"),
      email: s("email"),
      phone: s("phone"),
      inquiry: s("inquiry"),
      message: s("message"),
      consent: d.get("consent") === "on",
    };
    const found = validateContact(fields);
    setStatus("idle");
    showErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: s("website"), elapsed: Date.now() - opened.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) return setStatus("sent");
      if (data.errors) {
        setStatus("idle");
        return showErrors(data.errors);
      }
      setProblem(problems[data.code] ?? "Something went wrong on our side and your message was not sent.");
    } catch {
      setProblem("We couldn't reach the server, so your message was not sent. Check your connection and try again.");
    }
    setStatus("error");
  }

  if (status === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="border-2 border-jet p-8 outline-none">
        <h3 className="text-5xl">Message sent.</h3>
        <p className="mt-4">The shop has it and will reply by email. Need an answer today? Call {site.phone.display}.</p>
        <button
          type="button"
          className="btn btn-line mt-6"
          onClick={() => {
            opened.current = Date.now();
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );

  const a11y = (k: keyof ContactFields) => ({
    name: k,
    id: `cf-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `cf-${k}-error` : undefined,
    onChange: () => errors[k] && setErrors((e) => ({ ...e, [k]: undefined })),
  });
  const Err = ({ k }: { k: keyof ContactFields }) =>
    errors[k] ? (
      <p id={`cf-${k}-error`} className="mt-1.5 text-[0.92rem] font-semibold text-[#a11d1d]">
        {errors[k]}
      </p>
    ) : null;
  const lab = "mb-1.5 block font-semibold";

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {!configured && (
        <p className="border-l-4 border-jet bg-sage/50 px-4 py-3 sm:col-span-2">
          <strong>Demonstration form.</strong> Messages aren&apos;t delivered yet. Call{" "}
          <a href={site.phone.href} className="link font-semibold">{site.phone.display}</a> to reach the shop.
        </p>
      )}
      <div>
        <label htmlFor="cf-firstName" className={lab}>First name</label>
        <input {...a11y("firstName")} className="field" autoComplete="given-name" maxLength={60} required />
        <Err k="firstName" />
      </div>
      <div>
        <label htmlFor="cf-lastName" className={lab}>Last name</label>
        <input {...a11y("lastName")} className="field" autoComplete="family-name" maxLength={60} required />
        <Err k="lastName" />
      </div>
      <div>
        <label htmlFor="cf-email" className={lab}>Email address</label>
        <input {...a11y("email")} type="email" className="field" autoComplete="email" maxLength={200} required />
        <Err k="email" />
      </div>
      <div>
        <label htmlFor="cf-phone" className={lab}>Phone number (optional)</label>
        <input {...a11y("phone")} type="tel" className="field" autoComplete="tel" maxLength={30} />
        <Err k="phone" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-inquiry" className={lab}>What is this about?</label>
        <select {...a11y("inquiry")} className="field" defaultValue="" required>
          <option value="" disabled>Choose one</option>
          {inquiryTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <Err k="inquiry" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={lab}>Message</label>
        <textarea {...a11y("message")} rows={5} className="field" maxLength={3000} required />
        <Err k="message" />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3">
          <input {...a11y("consent")} type="checkbox" className="mt-1 size-5 shrink-0 accent-jet" required />
          <span>
            LACED may use these details to answer my message. See the{" "}
            <Link href="/privacy" className="link">privacy policy</Link>.
          </span>
        </label>
        <Err k="consent" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-jet w-full sm:w-auto" aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <div role="alert">
          {status === "error" && (
            <p className="mt-4 font-semibold text-[#a11d1d]">
              {problem} You can call{" "}
              <a href={site.phone.href} className="link">{site.phone.display}</a>.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
