import { siteConfig } from "@/lib/config/site";

const defaultPrefill = "Hi GKPulseGrid, I'd like to ask about your security & network services.";

/** Builds a click-to-chat wa.me URL from the public number, or null when none
 *  is configured — callers use the null to hide the WhatsApp affordance. */
export function whatsappChatUrl(prefill: string = defaultPrefill): string | null {
  const digitsOnly = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!digitsOnly) {
    return null;
  }
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(prefill)}`;
}
