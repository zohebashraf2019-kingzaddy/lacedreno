import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookLink } from "@/components/BookLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Page not found | LACED Reno" },
  description: "This page doesn't exist or has moved. Find your way back to LACED, a barbershop in Reno, Nevada.",
};

const links = [
  { label: "Services", href: "/#services" },
  { label: "Our barbers", href: "/#barbers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-svh items-center overflow-hidden pb-28 pt-32">
      <Image src="/images/gallery/skin-fade-closeup.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[50%_35%] grayscale" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_10_10/.95),rgb(10_10_10/.8)_55%,rgb(10_10_10/.5))]" />
      <div className="wrap relative z-10">
        <p className="label">Error 404</p>
        <h1 className="mt-5 text-[clamp(4.5rem,15vw,14rem)]">Bad lineup.</h1>
        <p className="mt-8 max-w-[34rem] text-lg">
          This page doesn&apos;t exist or has moved. Head back to the shop, or go straight to booking.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-sage">Go to the homepage</Link>
          <BookLink className="btn btn-line" />
        </div>
        <nav aria-label="Popular pages" className="mt-12">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 font-semibold">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} className="navlink inline-block">{l.label}</Link></li>
            ))}
            <li><a href={site.phone.href} className="navlink inline-block">Call {site.phone.display}</a></li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
