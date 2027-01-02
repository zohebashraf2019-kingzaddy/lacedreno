import { BookLink } from "@/components/BookLink";
import { Gallery } from "@/components/Gallery";
import { InstagramIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Gallery | Fades, Lineups, Beards & Braids at LACED Reno",
  "Photos and videos of fades, lineups, beards, braids and designs from LACED, a barbershop on Kietzke Lane in Reno.",
  "/gallery",
);

export default function GalleryPage() {
  return (
    <section className="bg-charcoal pb-24 pt-36 lg:pt-44">
      <JsonLd data={breadcrumbJsonLd("Gallery", "/gallery")} />
      <div className="wrap">
        <p className="label">The work speaks</p>
        <h1 className="title mt-5">The full gallery.</h1>
        <Gallery />
        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <BookLink>Book your appointment</BookLink>
          <a href={site.links.instagram} target="_blank" rel="noopener" className="btn btn-line">
            <InstagramIcon /> Follow {site.links.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
