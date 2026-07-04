import type { MetadataRoute } from "next";
import { serviceIds } from "@/content/services";
import { siteConfig } from "@/lib/config/site";

/** Every indexable route, for crawlers. The hidden /styleguide and the API are
 *  excluded here and disallowed in robots. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    "/",
    "/services",
    ...serviceIds.map((id) => `/services/${id}`),
    "/about",
    "/faq",
    "/contact",
  ];

  return paths.map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/services/") ? 0.7 : 0.8,
  }));
}
