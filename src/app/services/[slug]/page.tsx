import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { serviceDetails } from "@/content/service-details";
import { serviceIds, services } from "@/content/services";
import { pageMetadata } from "@/lib/seo/metadata";
import { serviceSchema } from "@/lib/seo/structured-data";

type ServicePageParams = { params: Promise<{ slug: string }> };

/** Only the five known service slugs render; anything else 404s. */
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceIds.map((id) => ({ slug: id }));
}

export async function generateMetadata({ params }: ServicePageParams): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) {
    return {};
  }
  return pageMetadata({
    title: service.name,
    description: serviceDetails[service.id].hero.subtitle,
    path: service.href,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageParams) {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) {
    notFound();
  }
  return (
    <>
      <JsonLd data={serviceSchema(service.id)} />
      <ServicePageTemplate service={service} detail={serviceDetails[service.id]} />
    </>
  );
}
