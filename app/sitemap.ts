import type { MetadataRoute } from "next";
import { barbers } from "@/lib/site";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/gallery", "/contact", ...barbers.map((b) => `/barbers/${b.slug}`), "/privacy", "/terms"].map((p) => ({
    url: `${siteUrl}${p || "/"}`,
  }));
}
