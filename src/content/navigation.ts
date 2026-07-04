import {
  // FacebookIcon, — commented until the Facebook account exists
  InstagramIcon,
  LinkedInIcon,
  type BrandIcon,
} from "@/components/ui/brand-icons";
import { services } from "./services";

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

const serviceLinks: NavLink[] = services.map((service) => ({
  label: service.name,
  href: service.href,
}));

/** Primary navigation shown in the header and mobile drawer. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", children: serviceLinks },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Grouped link columns for the footer. */
export const footerNav: { title: string; links: NavLink[] }[] = [
  { title: "Services", links: serviceLinks },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export type SocialLink = { label: string; href: string; icon: BrandIcon };

/** Public social profiles — shown in the footer and emitted as JSON-LD `sameAs`.
 *  Facebook is commented out until that account exists. */
export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gkpulsegrid-solutions-inc-20bb2741b/",
    icon: LinkedInIcon,
  },
  { label: "Instagram", href: "https://www.instagram.com/gkpulsegrid/", icon: InstagramIcon },
  // { label: "Facebook", href: "https://www.facebook.com/<page>", icon: FacebookIcon },
];
