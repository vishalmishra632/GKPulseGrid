import { Clock, Mail, MapPin, Phone, ShieldCheck, Timer, Wallet, type LucideIcon } from "lucide-react";
import { company } from "./company";
import { services } from "./services";

/** Everything the /contact page renders. Copy lives here, not in JSX. */

export const contactHero = {
  eyebrow: "Contact",
  title: "Let's scope your",
  titleAccent: "security & network project",
  subtitle:
    "Tell us what you're protecting or connecting. You'll hear back from the person who'll actually plan the job — not a call-centre queue.",
} as const;

/** The select options mirror the five service lines, plus a catch-all. */
export const contactServiceOptions = [
  ...services.map((service) => ({ value: service.id, label: service.name })),
  { value: "other", label: "Something else / not sure yet" },
] as const;

type ReassurancePoint = { icon: LucideIcon; title: string; body: string };

/** The trust reassurance shown beside the form. */
export const contactReassurance: ReassurancePoint[] = [
  {
    icon: Timer,
    title: "A real reply within one business day",
    body: "Usually much sooner. Every message reaches us by email and phone the moment you send it.",
  },
  {
    icon: Wallet,
    title: "Free, no-obligation quote",
    body: "We assess the site, recommend what actually fits, and put a clear number in front of you.",
  },
  {
    icon: ShieldCheck,
    title: "One accountable local team",
    body: "Security, network, and web under one roof — so there's one number to call when it matters.",
  },
];

type ContactChannel = { icon: LucideIcon; label: string; value: string; href?: string };

/** Business contact details for the info panel. Derived from company data. */
export const contactChannels: ContactChannel[] = [
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: Phone, label: "Phone", value: company.phone, href: `tel:${company.phone.replace(/[^\d+]/g, "")}` },
  { icon: MapPin, label: "Service area", value: company.serviceArea },
];

export const contactHoursIcon: LucideIcon = Clock;

/** Field copy for the form. Kept beside the schema so labels stay editable. */
export const contactFormCopy = {
  name: { label: "Full name", placeholder: "Jordan Rivera" },
  email: { label: "Email", placeholder: "you@company.com" },
  phone: { label: "Phone", placeholder: "(555) 123-4567", helper: "Optional — handy if you'd rather we call." },
  service: { label: "What can we help with?", placeholder: "Select a service" },
  message: {
    label: "Project details",
    placeholder: "A few lines about your site, what you need, and any timelines…",
  },
  submit: "Send message",
  submitting: "Sending…",
} as const;

/** Result-state copy — no ugly alert() anywhere. */
export const contactFormResult = {
  success: {
    title: "Message sent",
    body: "Thanks for reaching out. We've got your details and will be in touch within one business day.",
    again: "Send another message",
  },
  error: {
    title: "That didn't go through",
    body: "Something went wrong on our end. Please try again, or email us directly at support@gkpulsegrid.com.",
    retry: "Try again",
  },
} as const;
