import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta("Privacy Policy | LACED Reno", "How LACED, a barbershop in Reno, Nevada, handles the details you share through this website, its contact form and booking links.", "/privacy");

export default function Privacy() {
  return (
    <section className="on-light bg-off pb-24 pt-36 text-jet lg:pt-44">
      <div className="wrap prose-legal max-w-3xl">
        <h1 className="text-[clamp(3.5rem,9vw,7rem)]">Privacy policy</h1>
        <p className="!mt-8">This page explains what {site.legalName} collects through this website and why.</p>
        <h2>What you send us</h2>
        <p>The contact form asks for your name, email address, message and, if you choose, a phone number. We use them only to answer you. The form is delivered to the shop by email through Google Gmail, and this website keeps no copy.</p>
        <h2>Booking</h2>
        <p>Booking buttons take you to SQUIRE, a separate company. Details you enter there, including payment, are covered by SQUIRE&apos;s own privacy policy.</p>
        <h2>Maps, video and other services</h2>
        <p>This site shows a Google map, and plays a YouTube video only after you press play. Google may receive your IP address and set cookies when they load. Our hosting provider keeps routine server logs, such as IP addresses, for security.</p>
        <h2>Cookies and ads</h2>
        <p>This website sets no advertising or tracking cookies of its own, and we don&apos;t sell your details.</p>
        <h2>Your choices</h2>
        <p>To see, correct or delete a message you sent us, call <a className="link" href={site.phone.href}>{site.phone.display}</a> or visit us at {site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}.</p>
      </div>
    </section>
  );
}
