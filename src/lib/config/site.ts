/**
 * Runtime site configuration. Public values (safe for the client bundle) live
 * here; secrets — SMTP, WhatsApp API — stay in server env and are read inside
 * route handlers, never in this file.
 */
const fallbackSiteUrl = "http://localhost:3000";

// Business WhatsApp number for the customer-initiated wa.me link, in international
// format (Canada +1). Env overrides it; this default keeps the button live even
// if the deploy env var isn't set.
const defaultWhatsappNumber = "17059715468";

export const siteConfig = {
  name: "GKPulseGrid",
  tagline: "Security & network solutions, engineered for uptime",
  description:
    "Canadian security and network specialists — CCTV, access control, structured networking, business communications, and web + AI.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl,
  contactEmail: "support@gkpulsegrid.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? defaultWhatsappNumber,
} as const;

export type SiteConfig = typeof siteConfig;
