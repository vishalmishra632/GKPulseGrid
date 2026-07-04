import {
  Activity,
  Layers,
  MapPin,
  MessageSquare,
  PenTool,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { company } from "./company";
import type { Stat } from "./types";

export type CtaLink = { label: string; href: string };
export type Differentiator = { icon: LucideIcon; title: string; body: string };
export type ProcessStep = { number: string; icon: LucideIcon; title: string; body: string };
export type Testimonial = { quote: string; name: string; role: string; company: string };

export const hero = {
  eyebrow: "Security + network infrastructure",
  title: "Security and connectivity,",
  titleAccent: "engineered as one system.",
  subtitle:
    "GKPulseGrid designs, installs, and monitors the cameras, access control, networks, and communications that keep Canadian businesses secure and connected — all from one accountable team.",
  primaryCta: { label: "Get a free quote", href: "/contact" } satisfies CtaLink,
  secondaryCta: { label: "Explore services", href: "/#services" } satisfies CtaLink,
  trustSignals: ["Licensed & insured", "Local Canadian team", "Design → install → monitor"],
};

export const trustBar = {
  label: "Protecting businesses across every sector",
  industries: [
    "Retail",
    "Healthcare",
    "Logistics",
    "Property Management",
    "Hospitality",
    "Professional Offices",
  ],
};

export const servicesIntro = {
  eyebrow: "What we do",
  title: "Everything that keeps you",
  titleAccent: "secure and connected",
  subtitle:
    "Five disciplines, one integrated team — so your cameras, doors, network, phones, and website all work as a single system.",
};

export const whyUs = {
  eyebrow: "Why GKPulseGrid",
  title: "One partner for the whole",
  titleAccent: "connected building",
  subtitle:
    "Most companies hand you three vendors and a stack of finger-pointing. We own the entire system, end to end.",
  points: [
    {
      icon: Layers,
      title: "One team, one system",
      body: "Security, networking, and web under a single roof — no vendors blaming each other when something breaks.",
    },
    {
      icon: MapPin,
      title: "Local and responsive",
      body: "A Canadian team that answers the phone and shows up fast when it matters most.",
    },
    {
      icon: Sparkles,
      title: "Modern and AI-driven",
      body: "Smart cameras, cloud access control, and AI chatbots — current technology, not dusty legacy boxes.",
    },
    {
      icon: ShieldCheck,
      title: "End to end",
      body: "From site survey and design through installation, support, and round-the-clock monitoring.",
    },
  ] satisfies Differentiator[],
};

export const process = {
  eyebrow: "How we work",
  title: "From first call to",
  titleAccent: "always-on",
  steps: [
    {
      number: "01",
      icon: MessageSquare,
      title: "Consult",
      body: "We assess your site, risks, and goals — on-site or remotely.",
    },
    {
      number: "02",
      icon: PenTool,
      title: "Design",
      body: "We engineer a tailored security + network plan with a clear, fixed quote.",
    },
    {
      number: "03",
      icon: Wrench,
      title: "Install",
      body: "Certified technicians install cleanly and on schedule, with minimal disruption.",
    },
    {
      number: "04",
      icon: Activity,
      title: "Support & monitor",
      body: "Ongoing support, maintenance, and 24/7 monitoring keep everything running.",
    },
  ] satisfies ProcessStep[],
};

export const impact = {
  eyebrow: "By the numbers",
  title: "Reliability you can",
  titleAccent: "measure",
  stats: [
    { value: 500, suffix: "+", label: "Systems installed" },
    { value: 15, prefix: "< ", suffix: " min", label: "Average response time" },
    { value: 99.9, decimals: 1, suffix: "%", label: "Monitoring uptime" },
    { value: 24, suffix: "/7", label: "Monitoring & support" },
  ] satisfies Stat[],
};

export const testimonials = {
  eyebrow: "Client stories",
  title: "Trusted to protect what",
  titleAccent: "matters most",
  items: [
    {
      quote:
        "GKPulseGrid replaced three separate vendors with one team. Our cameras, door access, and network finally talk to each other — and there's one number to call.",
      name: "Priya Sharma",
      role: "Operations Manager",
      company: "Northgate Retail",
    },
    {
      quote:
        "They designed and installed our multi-site security and network setup in weeks, not months. Clean work, and the monitoring has already paid for itself.",
      name: "Daniel Roy",
      role: "Owner",
      company: "Harbour Logistics",
    },
    {
      quote:
        "The AI chatbot they built handles most of our after-hours enquiries, and the access control is rock solid. Genuinely modern, responsive people.",
      name: "Amara Okafor",
      role: "Practice Director",
      company: "Maple Dental Group",
    },
  ] satisfies Testimonial[],
};

export const serviceArea = {
  eyebrow: "Where we work",
  title: "Proudly serving businesses across",
  titleAccent: "Canada",
  body: "From single storefronts to multi-site operations, GKPulseGrid installs and supports security and network systems nationwide — always with local, responsive service.",
  regions: [
    "Ontario",
    "Quebec",
    "British Columbia",
    "Alberta",
    "Manitoba",
    "Nova Scotia",
  ],
};

export const finalCta = {
  title: "Ready to secure and connect your",
  titleAccent: "business?",
  body: "Get a free, no-obligation quote. We'll assess your site and design a system that fits your building, your risks, and your budget.",
  primaryCta: { label: "Get a free quote", href: "/contact" } satisfies CtaLink,
  secondaryCta: {
    label: "Call us",
    href: `tel:${company.phone.replace(/[^\d+]/g, "")}`,
  } satisfies CtaLink,
};
