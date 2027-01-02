import { BookLink } from "@/components/BookLink";
import { InstagramIcon } from "@/components/Icons";
import { ContactBlock, VisitDetails } from "@/components/Visit";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Contact LACED | Barbershop on Kietzke Lane, Reno NV",
  "Call, message or visit LACED at 2317 Kietzke Lane in Reno. Ask about services, appointments or working together.",
  "/contact",
);

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Contact", "/contact")} />
      <section className="pb-16 pt-36 lg:pt-44">
        <div className="wrap">
          <h1 className="text-[clamp(4.25rem,14vw,13rem)]">Let&apos;s get in touch.</h1>
          <p className="mt-8 max-w-[36rem] text-lg">
            Have a question about our services, appointments or the LACED experience? Reach out to our team.
          </p>
        </div>
      </section>
      <section className="on-light section bg-off text-jet">
        <div className="wrap grid gap-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-24">
          <div className="relative">
            <h2 className="mb-8 text-5xl">Send a message</h2>
            <ContactBlock />
          </div>
          <div>
            <h2 className="mb-8 text-5xl">Visit or call</h2>
            <VisitDetails />
            <div className="mt-9 flex flex-col items-stretch gap-3">
              <BookLink className="btn btn-jet" />
              <a href={site.phone.href} className="btn btn-line">Call {site.phone.display}</a>
              <a href={site.links.directions} target="_blank" rel="noopener" className="btn btn-line">Get directions</a>
              <a href={site.links.instagram} target="_blank" rel="noopener" className="btn btn-line">
                <InstagramIcon /> {site.links.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
