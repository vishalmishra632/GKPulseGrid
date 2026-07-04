import {
  Bot,
  Cable,
  Camera,
  Clock,
  Cloud,
  Eye,
  Headset,
  KeyRound,
  Layers,
  Phone,
  Radar,
  Rocket,
  Router,
  Search,
  Server,
  ShieldCheck,
  Siren,
  Smartphone,
  Users,
  Video,
  Voicemail,
  Wifi,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceId } from "./services";

/** Icons referenced by the feature grids, keyed by a stable string so copy can
 *  name an icon without importing components. */
export const featureIcons = {
  camera: Camera,
  eye: Eye,
  video: Video,
  smartphone: Smartphone,
  radar: Radar,
  server: Server,
  key: KeyRound,
  users: Users,
  clock: Clock,
  search: Search,
  siren: Siren,
  cable: Cable,
  wifi: Wifi,
  router: Router,
  shieldCheck: ShieldCheck,
  layers: Layers,
  headset: Headset,
  cloud: Cloud,
  phone: Phone,
  workflow: Workflow,
  voicemail: Voicemail,
  rocket: Rocket,
  bot: Bot,
} satisfies Record<string, LucideIcon>;

export type FeatureIcon = keyof typeof featureIcons;
export type ServiceHero = { eyebrow: string; title: string; titleAccent: string; subtitle: string };
export type ServiceFeature = { icon: FeatureIcon; title: string; body: string };
export type NamedBlock = { title: string; body: string };

export type ServiceDetail = {
  id: ServiceId;
  /** Per-service accent colours; the template overrides `--color-accent(-2)`. */
  accentFrom: string;
  accentTo: string;
  hero: ServiceHero;
  overview: string;
  features: ServiceFeature[];
  benefits: NamedBlock[];
  useCases: NamedBlock[];
  process: NamedBlock[];
  relatedIds: ServiceId[];
};

export const serviceDetails: Record<ServiceId, ServiceDetail> = {
  "security-surveillance": {
    id: "security-surveillance",
    accentFrom: "oklch(0.75 0.15 210)",
    accentTo: "oklch(0.62 0.19 255)",
    hero: {
      eyebrow: "Security & Surveillance",
      title: "See every entrance, blind spot, and after-hours moment",
      titleAccent: "from anywhere",
      subtitle:
        "GKPulseGrid designs, installs, and monitors CCTV and IP camera systems for Canadian businesses, so you get clean coverage of the whole site and footage clear enough to actually use. Watch live or pull recorded clips from your phone or desktop, wherever you are.",
    },
    overview:
      "We plan camera placement around how your site actually works: the front door, back-of-house, loading bays, parking, till points, and the corners people forget until something goes wrong. Every camera runs back to an on-site NVR or cloud recording with a retention window you choose, so when you need to prove what happened, the footage is there in HD or 4K, timestamped, and easy to find. You get remote viewing on any device, smart alerts that tell the difference between a person, a vehicle, and a windblown tree, and the option to hand off after-hours watching to a professional monitoring team.",
    features: [
      {
        icon: "camera",
        title: "HD and 4K cameras",
        body: "We spec each camera to its job, using 4K where you need to read a plate or a face and HD where wide coverage matters more than pixels.",
      },
      {
        icon: "eye",
        title: "Indoor, outdoor, and PTZ",
        body: "Fixed cameras cover doors and aisles, weather-rated units handle the lot and perimeter, and pan-tilt-zoom cameras follow activity across large open areas.",
      },
      {
        icon: "video",
        title: "Night vision that holds up",
        body: "Infrared and low-light cameras keep entrances, yards, and parking usable through the night and through Canadian winters, not just a blur of grey.",
      },
      {
        icon: "smartphone",
        title: "Remote viewing on phone and desktop",
        body: "Live views and recorded playback run on iOS, Android, and any browser, so you can check the store from home or the warehouse from the road.",
      },
      {
        icon: "radar",
        title: "Smart person and vehicle alerts",
        body: "AI detection separates people and vehicles from rain, headlights, and moving branches, so the motion alerts that reach your phone are worth reading.",
      },
      {
        icon: "server",
        title: "NVR and cloud recording",
        body: "Footage records to an on-site NVR, the cloud, or both, with a retention window you pick, so nothing important ages out before you need it.",
      },
    ],
    benefits: [
      {
        title: "Coverage with no blind spots",
        body: "We walk the site and map angles before we mount a single camera, so entrances, corners, and dead zones are accounted for instead of discovered later.",
      },
      {
        title: "Evidence you can actually use",
        body: "Timestamped HD and 4K footage stands up for insurance claims, police reports, and disputes, because a grainy clip nobody can read helps no one.",
      },
      {
        title: "Eyes on your sites from anywhere",
        body: "Whether you run one location or fifteen, you see them all from one app, so managers spend less time driving between sites to check on things.",
      },
      {
        title: "One Canadian team, start to finish",
        body: "We handle design, installation, configuration, and support in-house, so there's one number to call and no finger-pointing between vendors.",
      },
    ],
    useCases: [
      {
        title: "Retail & storefronts",
        body: "Covers till points, entrances, and stockrooms to deter shoplifting, resolve refund disputes, and give staff a safer close after dark.",
      },
      {
        title: "Logistics & warehousing",
        body: "Watches loading bays, yards, and inventory areas so you can verify deliveries, track shrinkage, and see exactly what happened on a dock.",
      },
      {
        title: "Healthcare & clinics",
        body: "Monitors entrances, waiting rooms, and controlled-access areas to protect patients, staff, and medication storage without getting in the way of care.",
      },
      {
        title: "Property & offices",
        body: "Keeps eyes on lobbies, parking, and common areas across buildings, giving you one view of every property and clear footage when tenants report an incident.",
      },
    ],
    process: [
      {
        title: "Site walk & coverage plan",
        body: "We visit the property, find the entrances and blind spots that matter, and map exactly where each camera goes and why.",
      },
      {
        title: "Clean, tidy installation",
        body: "Our techs run and conceal cabling, mount cameras solidly, and set up the NVR or cloud recorder so the whole system is ready to use.",
      },
      {
        title: "Tuning & handover",
        body: "We dial in motion zones, smart alerts, and retention, set up remote access on your devices, and walk your team through the app before we leave.",
      },
      {
        title: "Monitoring & support",
        body: "You keep our number for changes and service, and can add professional monitoring so a real team watches your sites after hours.",
      },
    ],
    relatedIds: ["alarm-access-control", "network-it", "business-communications"],
  },

  "alarm-access-control": {
    id: "alarm-access-control",
    accentFrom: "oklch(0.8 0.15 75)",
    accentTo: "oklch(0.68 0.19 45)",
    hero: {
      eyebrow: "Alarm & Access Control",
      title: "Decide who goes where.",
      titleAccent: "Know exactly when.",
      subtitle:
        "Intrusion alarms, keyless entry, and per-door permissions on one system, backed by 24/7 monitoring that dispatches the moment a sensor trips. Every door, every credential, every entry logged and searchable.",
    },
    overview:
      "GKPulseGrid designs and installs alarm and access control for Canadian businesses that need to control entry and keep a clean record of it. We fit door, window, motion, and glass-break sensors, then tie them into keyless entry using fobs, PIN codes, mobile credentials, or biometrics, all governed by schedules and per-door permissions you set. Every unlock and every alarm is written to an audit log, so you can answer who went where and when without guessing. When something trips after hours, our monitoring centre verifies and dispatches, and you can put any site into lockdown from your phone.",
    features: [
      {
        icon: "radar",
        title: "Full-coverage intrusion sensors",
        body: "Door and window contacts, motion detectors, and glass-break sensors cover every entry point and interior zone that matters.",
      },
      {
        icon: "key",
        title: "Keyless entry, your way",
        body: "Open doors with fobs, PIN codes, mobile credentials, or biometrics, so nobody is ever locked out by a lost key again.",
      },
      {
        icon: "users",
        title: "Per-door permissions",
        body: "Grant each person access only to the doors their role needs, from the loading dock to the server room to the front office.",
      },
      {
        icon: "clock",
        title: "Schedule-based access",
        body: "Set which credentials work at which hours, so cleaners get in at night and contractors can't badge in on a Sunday.",
      },
      {
        icon: "search",
        title: "Searchable audit logs",
        body: "Every unlock, denied attempt, and alarm event is timestamped and searchable, so you can reconstruct exactly who went where and when.",
      },
      {
        icon: "siren",
        title: "24/7 monitored response",
        body: "Our monitoring centre verifies every alarm and dispatches responders around the clock, day or night, holidays included.",
      },
    ],
    benefits: [
      {
        title: "Control access without keys",
        body: "Add or revoke a person's access in seconds from software, instead of rekeying locks or chasing down fobs when someone leaves.",
      },
      {
        title: "A defensible record of entry",
        body: "When there's a theft, a dispute, or a compliance question, the audit log gives you a clear timeline instead of a shrug.",
      },
      {
        title: "Faster response when it counts",
        body: "Monitored alarms mean a verified event reaches responders in minutes, not whenever a passerby happens to notice.",
      },
      {
        title: "One system to manage, not five",
        body: "Alarms, doors, credentials, and schedules live in one place, so your team learns one tool and manages every site from it.",
      },
    ],
    useCases: [
      {
        title: "Retail & chains",
        body: "Lock down the till room and stockroom, give each shift manager opening rights, and see every after-hours entry across stores from one dashboard.",
      },
      {
        title: "Healthcare & clinics",
        body: "Restrict medication rooms and records to authorized staff by role and hour, with a log that stands up to privacy and compliance audits.",
      },
      {
        title: "Logistics & warehousing",
        body: "Separate dock, yard, and office access by team, and know the moment a door opens outside of scheduled shift windows.",
      },
      {
        title: "Property & offices",
        body: "Issue mobile credentials to tenants and staff, revoke them instantly at move-out, and trigger building-wide lockdown from your phone.",
      },
    ],
    process: [
      {
        title: "Walk-through & access plan",
        body: "We map your doors, zones, and who should reach each one, then lay out sensor placement and a permission structure that fits how you operate.",
      },
      {
        title: "Install & integrate",
        body: "We mount sensors, readers, and controllers, wire them cleanly into your network, and set up credentials, schedules, and lockdown rules.",
      },
      {
        title: "Connect to monitoring",
        body: "We link the system to our 24/7 monitoring centre, test every alarm path, and confirm dispatch and lockdown work end to end.",
      },
      {
        title: "Handover & support",
        body: "We train your team on issuing credentials and reading the logs, then stay on call to adjust permissions and service the hardware.",
      },
    ],
    relatedIds: ["security-surveillance", "network-it", "business-communications"],
  },

  "network-it": {
    id: "network-it",
    accentFrom: "oklch(0.74 0.16 165)",
    accentTo: "oklch(0.7 0.14 195)",
    hero: {
      eyebrow: "Network Solutions & IT",
      title: "The network everything else",
      titleAccent: "runs on",
      subtitle:
        "Structured cabling, business-grade Wi-Fi, managed switching and firewalls — designed, installed, and monitored so your cameras, phones, and POS never drop. Built for Canadian businesses that can't afford downtime.",
    },
    overview:
      "Your cameras, VoIP phones, and payment terminals are only as reliable as the network underneath them, and a bad patch job or a saturated Wi-Fi channel takes the whole thing down. GKPulseGrid designs and installs the physical layer — Cat6/6A and fibre runs, managed switches, business-grade access points — then locks it down with firewalls, VLANs, and segmentation so a compromised device can't reach your point-of-sale. We monitor the equipment we install, so we usually see a failing switch port or an overloaded uplink before your staff files a ticket.",
    features: [
      {
        icon: "cable",
        title: "Structured cabling",
        body: "We run and certify Cat6, Cat6A, and fibre with a labelled patch panel, so every drop is traceable and tested to spec instead of guessed at.",
      },
      {
        icon: "wifi",
        title: "Business-grade Wi-Fi",
        body: "We do a coverage plan and place access points on channels that don't fight each other, so a busy warehouse or full waiting room stays connected.",
      },
      {
        icon: "router",
        title: "Managed switching & routing",
        body: "Managed switches with PoE power your cameras, phones, and APs over a single cable and let us see port-level traffic, not a box we can't diagnose.",
      },
      {
        icon: "shieldCheck",
        title: "Firewalls & network security",
        body: "A properly configured firewall with content filtering and intrusion prevention sits between your business and the internet — not the ISP's consumer router.",
      },
      {
        icon: "layers",
        title: "VLANs & segmentation",
        body: "We split cameras, POS, guest Wi-Fi, and staff devices onto separate VLANs so a breached guest phone can never reach your payment terminals.",
      },
      {
        icon: "headset",
        title: "Ongoing IT support",
        body: "Managed services means we monitor the gear we installed, push firmware and security updates, and pick up the phone when something needs a human.",
      },
    ],
    benefits: [
      {
        title: "One vendor for the whole stack",
        body: "The team that installs your cameras and VoIP also owns the cabling and switches they run on, so there's no finger-pointing when something drops.",
      },
      {
        title: "Downtime you find out about first",
        body: "Because we monitor the switches, firewalls, and APs we install, we often catch a failing uplink before it takes down your registers during a rush.",
      },
      {
        title: "Secure by design",
        body: "Segmentation and a real firewall keep a compromised laptop or guest device boxed in, so payment and patient data stay on their own protected lane.",
      },
      {
        title: "Room to grow without a rebuild",
        body: "We size cabling, switch capacity, and Wi-Fi for where you're headed, so adding cameras or a second floor is a patch and a config change.",
      },
    ],
    useCases: [
      {
        title: "Retail & multi-location",
        body: "POS, back-office, and guest Wi-Fi need to be separated for PCI reasons and stay up through peak hours; segmentation and monitored switches keep sales flowing.",
      },
      {
        title: "Clinics & healthcare",
        body: "Patient records, imaging, and connected devices demand a segmented, firewalled network so privacy rules are met and the guest side can't reach clinical systems.",
      },
      {
        title: "Warehouses & logistics",
        body: "Scanners, cameras, and office traffic span a big footprint; a proper coverage plan with Cat6A and a fibre backbone keeps every corner online.",
      },
      {
        title: "Property & offices",
        body: "Multi-tenant spaces need clean cabling, isolated networks per tenant, and one provider who can wire new suites as they turn over.",
      },
    ],
    process: [
      {
        title: "Site survey & design",
        body: "We walk the space, map cable runs and AP placement, and size switches and firewall capacity to your device count and how you work.",
      },
      {
        title: "Cabling & hardware install",
        body: "We pull and certify the cabling, mount and configure switches, access points, and the firewall, and label everything at the patch panel.",
      },
      {
        title: "Segmentation & hardening",
        body: "We build the VLANs, set firewall rules, isolate guest and camera traffic, and verify coverage and throughput before we call it live.",
      },
      {
        title: "Monitoring & support",
        body: "We watch the equipment we installed, apply firmware and security updates, and respond when an alert or a call tells us something needs attention.",
      },
    ],
    relatedIds: ["security-surveillance", "business-communications", "web-ai-chatbots"],
  },

  "business-communications": {
    id: "business-communications",
    accentFrom: "oklch(0.66 0.21 290)",
    accentTo: "oklch(0.62 0.23 330)",
    hero: {
      eyebrow: "Cloud Phone Systems",
      title: "Business phones that reach your team on",
      titleAccent: "desk, mobile, and web",
      subtitle:
        "GKPulseGrid designs, installs, and monitors cloud VoIP phone systems for Canadian businesses so every customer call gets answered — whether your staff are at their desk, on the floor, or out on the road.",
    },
    overview:
      "We replace aging PBX hardware and copper lines with a cloud-hosted VoIP system that runs your desk phones, a softphone on every laptop, and a mobile app on staff phones from one platform. Calls route through an auto-attendant and hunt groups so the right person picks up, voicemails land in email as audio files, and every call is recorded and reported when you need the record. Because we also build and monitor your network, we tune the switches, QoS, and bandwidth underneath so voice stays clear even when the office is busy on the same connection.",
    features: [
      {
        icon: "cloud",
        title: "Cloud VoIP platform",
        body: "Your entire phone system runs from the cloud, so there's no on-site PBX box to fail and no server closet full of aging voice hardware to maintain.",
      },
      {
        icon: "phone",
        title: "Desk phones & softphones",
        body: "Physical handsets for front-counter staff and a matching softphone for laptops, so the same extension works whether someone is sitting down or remote.",
      },
      {
        icon: "smartphone",
        title: "Mobile app extensions",
        body: "Staff take and place business calls from their own phone through the mobile app, using the company number instead of their personal one.",
      },
      {
        icon: "workflow",
        title: "Auto-attendant & IVR",
        body: "A recorded menu greets callers and sends them to sales, support, or a location by pressing a number, so nobody waits on a receptionist to transfer.",
      },
      {
        icon: "users",
        title: "Call routing & hunt groups",
        body: "Incoming calls ring a defined group or roll to the next available person on a schedule, so a busy line never dumps a caller straight to voicemail.",
      },
      {
        icon: "voicemail",
        title: "Voicemail-to-email",
        body: "Missed messages arrive in the inbox as an audio file with a text transcript, so voicemails get read and returned even when someone is away.",
      },
    ],
    benefits: [
      {
        title: "Never miss a customer call",
        body: "Hunt groups, mobile apps, and after-hours routing mean an inbound call always finds a person or a tracked voicemail instead of ringing out.",
      },
      {
        title: "One number, three ways to work",
        body: "Desk, mobile, and web share the same extension and caller ID, so customers reach your business on one line regardless of where staff are.",
      },
      {
        title: "Voice your network can carry",
        body: "Because we build and monitor the network too, we set QoS and bandwidth so calls stay clear during busy hours instead of breaking up.",
      },
      {
        title: "A record when you need one",
        body: "Call recording and analytics give you the transcript, timeline, and volumes to settle disputes, coach staff, and see which hours get busy.",
      },
    ],
    useCases: [
      {
        title: "Multi-location retail",
        body: "Route a single published number to whichever store has staff free, and let managers take overflow calls on the mobile app during a rush.",
      },
      {
        title: "Medical & dental",
        body: "An auto-attendant handles booking, prescriptions, and billing menus while voicemail-to-email keeps patient callbacks from slipping through the cracks.",
      },
      {
        title: "Logistics & dispatch",
        body: "Drivers and dispatchers stay on the same extension from the truck or the desk, and call recording gives you a record of every instruction.",
      },
      {
        title: "Property management",
        body: "Tenant and maintenance calls ring a hunt group so an on-call person always answers, and business texting confirms access without personal numbers.",
      },
    ],
    process: [
      {
        title: "Assess & port planning",
        body: "We map how calls flow through your business today, count the numbers and extensions you need, and plan the port so you keep your numbers.",
      },
      {
        title: "Network prep",
        body: "We check bandwidth, set QoS on the switches, and confirm the connection can carry voice cleanly alongside everyday traffic before a phone ships.",
      },
      {
        title: "Build & provision",
        body: "We configure the auto-attendant, hunt groups, voicemail, and recording, then set up desk phones, softphones, and the mobile app for each person.",
      },
      {
        title: "Cutover & monitoring",
        body: "We port the numbers, go live on a scheduled window, confirm inbound and outbound calls work, and keep monitoring so issues get caught early.",
      },
    ],
    relatedIds: ["network-it", "security-surveillance", "web-ai-chatbots"],
  },

  "web-ai-chatbots": {
    id: "web-ai-chatbots",
    accentFrom: "oklch(0.7 0.26 330)",
    accentTo: "oklch(0.62 0.22 295)",
    hero: {
      eyebrow: "Web & AI Chatbots",
      title: "A website that sells while you",
      titleAccent: "close for the night",
      subtitle:
        "We build fast Next.js sites and train AI chatbots on your own business info, so every visitor gets answered, qualified, and booked — day or night. It's the same discipline we bring to your cameras and network, pointed at your front door online.",
    },
    overview:
      "Most business websites are brochures that sit still while visitors leave without a word. We change that. GKPulseGrid builds fast, responsive sites on Next.js that load quickly and rank well, then adds an AI chatbot trained on your services, pricing, hours, and policies so it answers real questions the moment someone asks. The bot qualifies the lead, captures their contact details, books the appointment, and pulls in a human the second a conversation needs one, so a click at 11pm becomes a booked job by morning.",
    features: [
      {
        icon: "rocket",
        title: "Fast Next.js builds",
        body: "We build on Next.js so pages load in a fraction of a second and hold up on phones, tablets, and slow connections alike.",
      },
      {
        icon: "search",
        title: "SEO-ready from day one",
        body: "Clean markup, fast load times, and proper metadata are baked in so search engines can actually find and rank your pages.",
      },
      {
        icon: "bot",
        title: "AI chatbot on your own info",
        body: "We train the chatbot on your services, pricing, hours, and policies so its answers sound like your business, not a generic script.",
      },
      {
        icon: "clock",
        title: "Answers 24/7",
        body: "The chatbot handles questions at midnight, on weekends, and during your busiest hours without anyone on staff having to reply.",
      },
      {
        icon: "users",
        title: "Qualifies & captures leads",
        body: "It asks the right questions, sorts serious buyers from browsers, and saves every name, email, and phone number straight to you.",
      },
      {
        icon: "workflow",
        title: "Books & hands off",
        body: "The bot schedules appointments against your calendar and pulls in a live person the moment a conversation needs a human touch.",
      },
    ],
    benefits: [
      {
        title: "Stop losing after-hours visitors",
        body: "The leads that arrive after you close no longer bounce; they get answered and booked while your competitors' sites sit silent.",
      },
      {
        title: "Fewer repetitive questions",
        body: "Your team stops answering the same questions about hours, pricing, and availability, and spends that time on real work.",
      },
      {
        title: "A site that keeps up with you",
        body: "Fast, mobile-first pages mean visitors don't wait on a slow load and leave before they ever see what you offer.",
      },
      {
        title: "Every lead in one place",
        body: "Contact details and conversation history land where you can act on them, so nothing slips through the cracks.",
      },
    ],
    useCases: [
      {
        title: "Retail & service shops",
        body: "Answer stock, hours, and location questions instantly and turn casual browsers into booked appointments or store visits.",
      },
      {
        title: "Clinics & healthcare",
        body: "Let patients check services, availability, and intake steps around the clock while sensitive requests route straight to staff.",
      },
      {
        title: "Property management",
        body: "Field tenant and prospect questions, capture leasing inquiries, and book showings without tying up the front desk.",
      },
      {
        title: "Logistics & B2B",
        body: "Qualify inbound inquiries, capture quote requests, and hand serious prospects to sales while filtering out the noise.",
      },
    ],
    process: [
      {
        title: "Map your business",
        body: "We gather your services, pricing, hours, and the questions customers actually ask, so the site and bot reflect reality.",
      },
      {
        title: "Build & train",
        body: "We build the Next.js site and train the chatbot on your information, then tune its answers until they sound right.",
      },
      {
        title: "Connect the handoffs",
        body: "We wire the bot to your calendar and your team so bookings land and live handoffs reach the right person.",
      },
      {
        title: "Launch & refine",
        body: "We go live, watch the real conversations, and sharpen the answers and lead flow based on what visitors actually ask.",
      },
    ],
    relatedIds: ["business-communications", "network-it", "security-surveillance"],
  },
};

export const servicesIndex = {
  hero: {
    eyebrow: "Our services",
    title: "Everything to secure and",
    titleAccent: "connect your business",
    subtitle:
      "Five disciplines, one accountable Canadian team. Cameras, doors, networks, phones, and web — engineered to work together as a single system, not five vendors you have to referee.",
  },
  consult: {
    title: "Not sure what you",
    titleAccent: "need?",
    body: "Tell us about your building and what you're trying to protect or improve. We'll walk your site, recommend what actually fits, and send a clear, fixed quote — free, and no pressure.",
    cta: { label: "Get a free consult", href: "/contact" },
  },
};
