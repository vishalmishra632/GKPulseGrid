import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

/** Allow everything except the API and the internal styleguide; point crawlers
 *  at the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/styleguide"] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
