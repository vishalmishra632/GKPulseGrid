import { Eye, Handshake, MapPin, Network, type LucideIcon } from "lucide-react";
import type { Stat } from "./types";

export const valueIcons = {
  handshake: Handshake,
  network: Network,
  eye: Eye,
  mapPin: MapPin,
} satisfies Record<string, LucideIcon>;

export type ValueIcon = keyof typeof valueIcons;
export type ValueItem = { icon: ValueIcon; title: string; body: string };
export type NamedBlock = { title: string; body: string };
export type Fact = { label: string; value: string };
export type TeamMember = { name: string; role: string; bio: string };

export const aboutHero = {
  eyebrow: "About GKPulseGrid",
  title: "One team for your cameras, your network, and your",
  titleAccent: "website",
  subtitle:
    "We're a locally owned Canadian company that handles security, networking, and web under one roof — so you stop chasing three vendors and start getting straight answers from one.",
};

export const aboutStory = {
  paragraphs: [
    "GKPulseGrid started with a frustration most business owners already know too well. Your cameras are installed by one company, your network by another, your phones by a third, and your website by whoever your cousin recommended. The day something breaks, they all point at each other. The camera guy says it's the network. The network guy says it's the cameras. Meanwhile you're the one stuck in the middle, making calls, repeating yourself, and paying for the time it takes everyone to agree it isn't their fault.",
    "Manish built GKPulseGrid to end that runaround. The idea is simple: security, networking, and web are not really separate trades anymore. Your CCTV rides on the same network as your point-of-sale. Your access control talks to your IT. Your phones are VoIP, which means they live on that network too. And your website and AI chatbot are how customers reach you before they ever walk in. When one team designs and installs all of it, the pieces are built to work together from day one — not bolted on by strangers who never talk.",
    "We do the full stack: CCTV and surveillance, alarm and access control, structured cabling and IT, business phone systems, and web plus AI chatbots. That doesn't make us a jack-of-all-trades who does none of them well. It makes us the one number you call when anything on that list needs attention — and the team that already knows how your whole setup fits together, because we're the ones who put it there.",
  ],
  facts: [
    { label: "Where", value: "Locally owned, Canada" },
    { label: "What we do", value: "Security, network & web under one roof" },
    { label: "Who answers", value: "One accountable team, not three vendors" },
  ] satisfies Fact[],
};

export const aboutMission =
  "Give Canadian business owners one accountable team for the technology their operation runs on — cameras, network, phones, and web — so the whole thing works together and someone always picks up the phone.";

export const aboutValues: ValueItem[] = [
  {
    icon: "handshake",
    title: "One team owns it",
    body: "When something goes wrong, you call us. No triaging between vendors, no finger-pointing, no 'that's not our part.' We own the whole system, so we own the fix.",
  },
  {
    icon: "network",
    title: "Built to work together",
    body: "Cameras, access control, phones, and web all share one network. We design them as a single system from the start, so they don't fight each other later.",
  },
  {
    icon: "eye",
    title: "Plain English, no jargon",
    body: "We tell you what we're installing, why it matters, and what it costs — in words you can use to make a decision. No buzzwords, no upsell theatre.",
  },
  {
    icon: "mapPin",
    title: "Local and accountable",
    body: "We're locally owned and we live where we work. That means we show up, we stand behind what we install, and our reputation is tied to your business running well.",
  },
];

export const whyChoose = {
  eyebrow: "Why choose us",
  title: "One team who owns it all,",
  titleAccent: "not three who pass the buck",
  subtitle:
    "Cameras, doors, network, phones, and website all touch each other. Hire a separate trade for each and you become the general contractor by accident. GKPulseGrid does it all under one roof — so one accountable team designs it, installs it, and stands behind it.",
  usualWay: [
    {
      title: "You end up managing the vendors",
      body: "A camera company, a cabling crew, a phone provider, a web shop — four contracts, four schedules, four invoices, and four people to chase. Coordinating them quietly becomes your job on top of running the business.",
    },
    {
      title: "When systems don't talk, everyone points elsewhere",
      body: "The cameras drop off the network. The alarm installer blames the IT guy, the IT guy blames the cabling, and nobody owns the gap in the middle. You're stuck refereeing a problem you didn't cause and can't diagnose.",
    },
    {
      title: "Gaps and delays between trades",
      body: "One trade can't start until another finishes, and each only cares about their slice. Doors get wired before the network is ready, the phone cutover slips, and small handoffs stretch a two-week job into two months.",
    },
  ] satisfies NamedBlock[],
  ourWay: [
    {
      title: "One accountable team, one contract",
      body: "The same local crew handles the cameras, access control, cabling, phones, and website. One point of contact, one plan, one bill — and one name that answers for whether the whole thing works, not just their corner of it.",
    },
    {
      title: "Systems designed to work together from day one",
      body: "Because we plan the network, security, and phones as one build, they're engineered to share the same backbone. No mismatched gear, no surprise incompatibilities — the cameras, doors, and VoIP are meant to run side by side.",
    },
    {
      title: "One number to call when anything acts up",
      body: "Something goes down, you call us — full stop. We already know your setup end to end, so there's no forwarding you between vendors and no wait while three trades argue over whose fault it is. It gets fixed and we own the result.",
    },
  ] satisfies NamedBlock[],
};

export const aboutStats: Stat[] = [
  { value: 5, label: "Disciplines, one team" },
  { value: 1, label: "Number to call" },
  { value: 24, suffix: "/7", label: "Support & monitoring" },
  { value: 100, suffix: "%", label: "Locally owned" },
];

export const aboutCoverage = {
  eyebrow: "Where we work",
  title: "Serving businesses across",
  titleAccent: "Canada",
  body: "We're local where it counts and connected where it helps. From single storefronts to multi-site operations, we install and support security and network systems with responsive, on-the-ground service.",
  regions: ["Ontario", "Quebec", "British Columbia", "Alberta", "Manitoba", "Nova Scotia"],
};

// Placeholder team — swap names, roles, and photos for the real crew.
export const team: TeamMember[] = [
  {
    name: "Manish",
    role: "Founder & Lead Installer",
    bio: "Started GKPulseGrid to give businesses one team for security, network, and web — and still runs point on every project.",
  },
  {
    name: "Ava Chen",
    role: "Security & Surveillance Lead",
    bio: "Plans and installs camera and access-control systems, from the first site walk to the final handover.",
  },
  {
    name: "Marcus Bell",
    role: "Network & IT Specialist",
    bio: "Designs the cabling, Wi-Fi, and switching everything else runs on, and keeps it monitored.",
  },
  {
    name: "Noah Patel",
    role: "Web & AI Developer",
    bio: "Builds the fast websites and AI chatbots that turn late-night visitors into booked jobs.",
  },
];

// Representative hardware brands — confirm the exact list with the client.
export const partners = {
  title: "Built on hardware you can trust",
  note: "We design and install with proven, industry-leading brands.",
  brands: ["Axis", "Hanwha", "Ubiquiti", "Cisco Meraki", "Fortinet", "Yealink", "Grandstream", "HID"],
};

export const aboutCta = {
  title: "Ready for one team that",
  titleAccent: "owns it all?",
  body: "Tell us about your site and what you're trying to protect or improve. We'll walk it, recommend what fits, and send a clear, fixed quote — free, no pressure.",
  cta: { label: "Get a free quote", href: "/contact" },
};
