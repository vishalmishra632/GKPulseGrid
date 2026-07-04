import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { contactHero } from "@/content/contact";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get a free, no-obligation quote for security cameras, access control, networking, business phones, or web + AI. One accountable Canadian team.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactHero.eyebrow}
        title={contactHero.title}
        titleAccent={contactHero.titleAccent}
        subtitle={contactHero.subtitle}
        showNodes
      />

      <Section className="border-t border-border/60">
        <RevealGroup className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <RevealItem className="min-w-0">
            <ContactForm />
          </RevealItem>
          <RevealItem className="min-w-0">
            <ContactInfo />
          </RevealItem>
        </RevealGroup>
      </Section>
    </>
  );
}
