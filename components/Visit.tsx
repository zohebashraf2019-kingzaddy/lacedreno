import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export function VisitDetails() {
  return (
    <>
      <address className="text-xl font-semibold not-italic leading-snug">
        {site.legalName}<br />
        {site.address.street}<br />
        {site.address.city}, {site.address.state} {site.address.zip}<br />
        {site.address.country}
        <span className="mt-2 block text-base font-normal">Located in {site.address.center}</span>
      </address>
      <dl className="mt-7 space-y-5">
        <div>
          <dt className="font-bold">Walk-ins</dt>
          <dd>Welcome. Kids too.</dd>
        </div>
        <div>
          <dt className="font-bold">Hours</dt>
          {site.hours.length ? (
            site.hours.map((h) => <dd key={h.days}>{h.days}: {h.hours}</dd>)
          ) : (
            <dd>
              Open times vary by barber. See live availability on{" "}
              <a href={site.links.booking} target="_blank" rel="noopener" className="link font-semibold">SQUIRE</a>, or call{" "}
              <a href={site.phone.href} className="link font-semibold">{site.phone.display}</a>.
            </dd>
          )}
        </div>
      </dl>
    </>
  );
}

export function ContactBlock() {
  const configured = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
  return <ContactForm configured={configured} />;
}
