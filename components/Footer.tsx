import Link from "next/link";
import { categories, nav, site } from "@/lib/site";
import { scriptLetters, scriptViewBox } from "@/lib/script-paths";
import { BookLink } from "./BookLink";

export function Footer() {
  const h = "mb-4 text-2xl font-extrabold text-sage";
  const list = "space-y-2.5";
  return (
    <footer className="overflow-hidden bg-jet pb-24 pt-20 text-off lg:pb-10">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/laced-badge-dark-bg.svg" alt="LACED LLC, est. 2024, Reno, NV" width={150} height={159} loading="lazy" />
            <p className="mt-6 max-w-xs">
              A modern barbershop in Reno, Nevada. Clean fades, sharp lines, and braids too.
            </p>
            <BookLink className="btn btn-sage mt-6" />
          </div>
          <nav aria-label="Footer">
            <h2 className={h}>Explore</h2>
            <ul className={list}>
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href} className="navlink">{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={h}>Services</h2>
            <ul className={list}>
              {categories.map((c) => (
                <li key={c.id}><Link href="/#services" className="navlink">{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={h}>Find us</h2>
            <address className="space-y-2.5 not-italic">
              <p>
                {site.legalName}<br />
                {site.address.street}<br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </p>
              <p><a href={site.phone.href} className="navlink">{site.phone.display}</a></p>
              <p><a href={site.links.instagram} target="_blank" rel="noopener" className="navlink">Instagram {site.links.instagramHandle}</a></p>
              <p><a href={site.links.reviews} target="_blank" rel="noopener" className="navlink">Google reviews</a></p>
            </address>
          </div>
        </div>

        <svg viewBox={scriptViewBox} className="mx-auto mt-20 block w-full max-w-5xl text-charcoal" fill="currentColor" fillRule="evenodd" aria-hidden="true">
          {scriptLetters.map((d, i) => <path key={i} d={d} />)}
        </svg>

        <div className="mt-14 flex flex-col gap-3 text-[0.92rem] text-off/75 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/privacy" className="link">Privacy policy</Link>
            <Link href="/terms" className="link">Terms of use</Link>
          </p>
          <p>
            Designed &amp; developed by{" "}
            <a href={site.developer.url} target="_blank" rel="noopener" className="link">{site.developer.name}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
