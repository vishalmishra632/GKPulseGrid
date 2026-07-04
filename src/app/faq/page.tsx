import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CallToActionBand } from "@/components/sections/CallToActionBand";
import { PageHero } from "@/components/sections/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { faqCategories, faqCta, faqIntro } from "@/content/faq";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Common questions about GKPulseGrid — monitoring, warranties, service areas, response times, residential vs commercial, and whether we build websites too.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow={faqIntro.eyebrow}
        title={faqIntro.title}
        titleAccent={faqIntro.titleAccent}
        subtitle={faqIntro.subtitle}
      />

      <Section containerSize="narrow" className="border-t border-border/60">
        <div className="flex flex-col gap-12">
          {faqCategories.map((category) => (
            <div key={category.label} className="flex flex-col gap-5">
              <h2 className="font-display text-h2 font-semibold text-foreground">{category.label}</h2>
              <Accordion
                items={category.items.map((item) => ({
                  title: item.question,
                  content: item.answer,
                }))}
              />
            </div>
          ))}
        </div>
      </Section>

      <CallToActionBand title={faqCta.title} titleAccent={faqCta.titleAccent} body={faqCta.body}>
        <Button href={faqCta.cta.href} size="lg" rightIcon={ArrowRight}>
          {faqCta.cta.label}
        </Button>
      </CallToActionBand>
    </>
  );
}
