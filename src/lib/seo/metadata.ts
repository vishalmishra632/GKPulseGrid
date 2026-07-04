import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";

type PageMetaInput = {
  /** Page title for the <title> tag; the site name is appended via the layout template. */
  title: string;
  description: string;
  /** Absolute route path, e.g. "/about" ("/" for home). Drives the canonical + OG URL. */
  path: string;
};

/** Builds per-page Metadata with a canonical URL and Open Graph/Twitter fields
 *  that reuse the branded defaults. One source of truth so every route's SEO
 *  stays consistent; the OG image comes from `app/opengraph-image`. */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const socialTitle = `${title} · ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: socialTitle, description, url: path },
    twitter: { title: socialTitle, description },
  };
}
