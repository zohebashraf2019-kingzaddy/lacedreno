import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Pages carry their own noindex until launch; crawlers must be able to load them to see it.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
