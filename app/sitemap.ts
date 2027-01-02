import type { MetadataRoute } from "next";
import { barbers, gallery } from "@/lib/site";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, images: string[] = []) => ({
    url: `${siteUrl}${path}`,
    ...(images.length && { images: images.map((src) => `${siteUrl}${src}`) }),
  });
  return [
    page("/", ["/images/brand/social.jpg", "/images/shop/in-the-chair.jpg", "/images/shop/chairs-left.jpg"]),
    page("/gallery", gallery.map((g) => g.src)),
    page("/contact"),
    ...barbers.map((b) => page(`/barbers/${b.slug}`, [b.photo, ...(b.work ?? []).map((w) => w.src)].filter((s) => s !== undefined))),
    page("/privacy"),
    page("/terms"),
  ];
}
