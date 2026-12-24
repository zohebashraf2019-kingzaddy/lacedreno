import type { Metadata } from "next";
import { site } from "./site";

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")
).replace(/\/$/, "");

/** The demo must not compete with the shop's current site, so only the real domain is indexed. */
export const indexable = /(^|\.)lacedreno\.com$/.test(new URL(siteUrl).hostname);

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "LACED Reno",
      locale: "en_US",
      type: "website",
      images: [{ url: "/images/brand/social.jpg", width: 1200, height: 630, alt: "LACED Reno. Get Laced. Stay Sharp." }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/images/brand/social.jpg"] },
  };
}

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "@id": `${siteUrl}/#business`,
  name: site.name,
  legalName: site.legalName,
  slogan: site.slogan,
  description: site.description,
  url: siteUrl,
  telephone: site.phone.e164,
  image: `${siteUrl}/images/brand/social.jpg`,
  logo: `${siteUrl}/images/brand/laced-badge.svg`,
  foundingDate: String(site.established),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  sameAs: [site.links.instagram],
  potentialAction: { "@type": "ReserveAction", target: site.links.booking },
};
