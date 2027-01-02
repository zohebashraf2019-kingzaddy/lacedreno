import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta("Terms of Use | LACED Reno", "The terms for using the LACED website: how prices, appointments, photos and links to SQUIRE and other sites work.", "/terms");

export default function Terms() {
  return (
    <section className="on-light bg-off pb-24 pt-36 text-jet lg:pt-44">
      <div className="wrap prose-legal max-w-3xl">
        <h1 className="text-[clamp(3.5rem,9vw,7rem)]">Terms of use</h1>
        <p className="!mt-8">By using this website you agree to these terms.</p>
        <h2>Prices and availability</h2>
        <p>Prices and times here are a guide. The price and time shown on SQUIRE when you book are the ones that apply. Some services vary in price by style, size or length.</p>
        <h2>Appointments</h2>
        <p>Appointments, payments, cancellations and no-show charges are handled through SQUIRE and by the barber you book. Check the booking policy before you confirm.</p>
        <h2>Photos and branding</h2>
        <p>The LACED name, logo, photos and videos belong to {site.legalName} or the people who made them. Please don&apos;t reuse them without permission.</p>
        <h2>Links to other sites</h2>
        <p>We link to SQUIRE, Google, YouTube and Instagram. We don&apos;t control those sites or what they publish.</p>
        <h2>Questions</h2>
        <p>Call <a className="link" href={site.phone.href}>{site.phone.display}</a>.</p>
      </div>
    </section>
  );
}
