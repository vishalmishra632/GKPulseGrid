import { Bot, Camera, Fingerprint, Network, Phone, type LucideIcon } from "lucide-react";

/** The five service lines, as typed data shared by the homepage, nav, footer,
 *  service pages, and the contact form. `id` doubles as the detail-page slug. */
export const serviceIds = [
  "security-surveillance",
  "alarm-access-control",
  "network-it",
  "business-communications",
  "web-ai-chatbots",
] as const;

export type ServiceId = (typeof serviceIds)[number];

export type Service = {
  id: ServiceId;
  name: string;
  summary: string;
  icon: LucideIcon;
  href: string;
};

export const services: readonly Service[] = [
  {
    id: "security-surveillance",
    name: "Security & Surveillance",
    icon: Camera,
    href: "/services/security-surveillance",
    summary:
      "HD and IP camera systems with remote viewing, smart alerts, and clean coverage of every entrance and blind spot.",
  },
  {
    id: "alarm-access-control",
    name: "Alarm & Access Control",
    icon: Fingerprint,
    href: "/services/alarm-access-control",
    summary:
      "Intrusion alarms, keyless entry, and door access that decide who goes where — and tell you exactly when.",
  },
  {
    id: "network-it",
    name: "Network Solutions & IT",
    icon: Network,
    href: "/services/network-it",
    summary:
      "Structured cabling, Wi-Fi, switching, and IT support built for stable, secure, business-grade connectivity.",
  },
  {
    id: "business-communications",
    name: "Business Communications",
    icon: Phone,
    href: "/services/business-communications",
    summary:
      "VoIP phone systems and unified communications that keep your team reachable across desk, mobile, and web.",
  },
  {
    id: "web-ai-chatbots",
    name: "Web & AI Chatbots",
    icon: Bot,
    href: "/services/web-ai-chatbots",
    summary:
      "Modern websites and AI chatbots that capture leads and answer customers around the clock.",
  },
];
