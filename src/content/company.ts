/** Company identity and headline copy. Edit marketing text here, not in JSX. */
export const company = {
  name: "GKPulseGrid",
  owner: "Manish",
  location: "Canada",
  tagline:
    "Security cameras, access control, and business networks — designed, installed, and kept online.",
  description:
    "GKPulseGrid builds security and network infrastructure for Canadian businesses: CCTV and access control, structured cabling, VoIP, and custom web + AI.",
  email: "support@gkpulsegrid.com",
  phone: "+1 (705) 971-5468",
  serviceArea: "Proudly serving businesses across Canada",
  // Placeholder hours — confirm the real schedule with the client.
  hours: [
    { days: "Mon – Fri", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "By appointment" },
    { days: "Monitoring & emergencies", time: "24 / 7" },
  ],
} as const;

export type Company = typeof company;
