import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { whatsappChatUrl } from "@/lib/whatsapp/link";

/** Floating click-to-chat button, fixed bottom-right on every page. Renders only
 *  when a public WhatsApp number is configured. Sits below the header (z-50) and
 *  mobile drawer (z-60), and clears the mobile safe-area inset. */
export function WhatsAppButton() {
  const chatUrl = whatsappChatUrl();
  if (!chatUrl) {
    return null;
  }

  return (
    <a
      href={chatUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/40 transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-surface-raised px-3 py-1.5 text-sm font-medium text-foreground shadow-lg ring-1 ring-border sm:group-hover:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
