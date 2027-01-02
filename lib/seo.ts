import type { Metadata } from "next";
import { barbers, faqs, site, type Barber, type Service } from "./site";

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")
).replace(/\/$/, "");

/** The demo must not compete with the shop's current site, so only the real domain is indexed. */
export const indexable = /(^|\.)lacedreno\.com$/.test(new URL(siteUrl).hostname);

export const homeTitle = "LACED Reno | Precision Haircuts & Modern Barbershop in Reno, NV";

const socialImage = { url: "/images/brand/social.jpg", width: 1200, height: 630, alt: "LACED Reno. Get Laced. Stay Sharp." };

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
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}

/* ------------------------------ Structured data ------------------------------ */

const businessId = `${siteUrl}/#business`;
const websiteId = `${siteUrl}/#website`;
const prices = barbers.flatMap((b) => b.services.map((s) => s.price));

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HairSalon",
      "@id": businessId,
      name: site.name,
      alternateName: "LACED Reno",
      legalName: site.legalName,
      slogan: site.slogan,
      description: site.description,
      url: siteUrl,
      telephone: site.phone.e164,
      image: `${siteUrl}/images/brand/social.jpg`,
      logo: `${siteUrl}/images/brand/laced-badge.svg`,
      foundingDate: String(site.established),
      priceRange: `$${Math.min(...prices)}-$${Math.max(...prices)}`,
      currenciesAccepted: "USD",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.state,
        postalCode: site.address.zip,
        addressCountry: "US",
      },
      areaServed: { "@type": "City", name: "Reno, Nevada" },
      hasMap: site.links.directions,
      sameAs: [site.links.instagram],
      potentialAction: { "@type": "ReserveAction", target: site.links.booking },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: "LACED Reno",
      inLanguage: "en-US",
      publisher: { "@id": businessId },
    },
  ],
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const breadcrumbJsonLd = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name, item: `${siteUrl}${path}` },
  ],
});

const offer = (b: Barber, s: Service) => ({
  "@type": "Offer",
  url: b.booking,
  itemOffered: { "@type": "Service", name: s.name, provider: { "@id": businessId } },
  priceSpecification: {
    "@type": "PriceSpecification",
    priceCurrency: "USD",
    ...(s.from ? { minPrice: s.price } : { price: s.price }),
  },
});

export const barberJsonLd = (b: Barber) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteUrl}/barbers/${b.slug}`,
  isPartOf: { "@id": websiteId },
  mainEntity: {
    "@type": "Person",
    name: b.name,
    jobTitle: "Barber",
    worksFor: { "@id": businessId },
    ...(b.photo && { image: `${siteUrl}${b.photo}` }),
    ...(b.instagram && { sameAs: [`https://www.instagram.com/${b.instagram}/`] }),
    makesOffer: b.services.map((s) => offer(b, s)),
  },
});
