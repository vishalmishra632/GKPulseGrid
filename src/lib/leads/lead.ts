import { services } from "@/content/services";
import type { ContactFormValues } from "@/lib/validation/contact";

/** A validated submission, enriched with display-ready fields for the
 *  notification channels. Built once in the route and passed to each sender. */
export type Lead = ContactFormValues & {
  serviceLabel: string;
  submittedAt: string;
};

const serviceNamesById = new Map(services.map((service) => [service.id, service.name]));

/** Resolves the human-readable service name, falling back for the "other" option. */
export function resolveServiceLabel(service: ContactFormValues["service"]): string {
  return serviceNamesById.get(service as (typeof services)[number]["id"]) ?? "Not sure yet / other";
}

/** Enriches raw form values into a Lead ready for email + WhatsApp. */
export function toLead(values: ContactFormValues, submittedAt: string): Lead {
  return { ...values, serviceLabel: resolveServiceLabel(values.service), submittedAt };
}
