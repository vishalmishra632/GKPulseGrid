import { company } from "@/content/company";
import { socialLinks } from "@/content/navigation";
import { serviceDetails } from "@/content/service-details";
import { services, type ServiceId } from "@/content/services";
import { siteConfig } from "@/lib/config/site";

const businessId = `${siteConfig.url}/#business`;

/** LocalBusiness schema for the whole site — name, contact, the Canada service
 *  area, and the five service lines as an offer catalog. Rendered site-wide. */
export function localBusinessSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: company.name,
    description: company.description,
    url: siteConfig.url,
    email: company.email,
    telephone: company.phone,
    image: `${siteConfig.url}/opengraph-image`,
    sameAs: socialLinks.map((social) => social.href).filter((href) => href.startsWith("http")),
    priceRange: "$$",
    areaServed: { "@type": "Country", name: "Canada" },
    address: { "@type": "PostalAddress", addressCountry: "CA" },
    knowsAbout: services.map((service) => service.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Security & network solutions",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: `${siteConfig.url}${service.href}`,
        },
      })),
    },
  };
}

/** Service schema for a single service detail page, tied back to the business. */
export function serviceSchema(serviceId: ServiceId): Record<string, unknown> {
  const service = services.find((item) => item.id === serviceId);
  const detail = serviceDetails[serviceId];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service?.name,
    serviceType: service?.name,
    description: detail.hero.subtitle,
    url: `${siteConfig.url}${service?.href}`,
    areaServed: { "@type": "Country", name: "Canada" },
    provider: { "@type": "LocalBusiness", "@id": businessId, name: company.name },
  };
}
