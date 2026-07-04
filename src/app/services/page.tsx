import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CallToActionBand } from "@/components/sections/CallToActionBand";
import { PageHero } from "@/components/sections/PageHero";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cardHoverGlow, cardSurface } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { serviceDetails, servicesIndex, type ServiceDetail } from "@/content/service-details";
import { services, type Service } from "@/content/services";
import { pageMetadata } from "@/lib/seo/metadata";
import { accentVars, focusRing } from "@/lib/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Security cameras, alarm & access control, network & IT, business phones, and web + AI chatbots — one accountable Canadian team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesIndex.hero.eyebrow}
        title={servicesIndex.hero.title}
        titleAccent={servicesIndex.hero.titleAccent}
        subtitle={servicesIndex.hero.subtitle}
        showNodes
      >
        <Button href="/contact" size="lg" rightIcon={ArrowRight}>
          Get a free quote
        </Button>
      </PageHero>

      <Section className="border-t border-border/60">
        <RevealGroup className="grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <RevealItem
              key={service.id}
              className={service.id === "web-ai-chatbots" ? "sm:col-span-2" : undefined}
            >
              <ServiceIndexCard
                service={service}
                detail={serviceDetails[service.id]}
                featured={service.id === "web-ai-chatbots"}
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <CallToActionBand
        title={servicesIndex.consult.title}
        titleAccent={servicesIndex.consult.titleAccent}
        body={servicesIndex.consult.body}
      >
        <Button href={servicesIndex.consult.cta.href} size="lg" rightIcon={ArrowRight}>
          {servicesIndex.consult.cta.label}
        </Button>
      </CallToActionBand>
    </>
  );
}

function ServiceIndexCard({
  service,
  detail,
  featured,
}: {
  service: Service;
  detail: ServiceDetail;
  featured: boolean;
}) {
  const Icon = service.icon;
  const highlights = detail.features.slice(0, 3);

  return (
    <Link
      href={service.href}
      style={accentVars(detail.accentFrom)}
      className={cn(
        "accent-scope",
        cardSurface,
        cardHoverGlow,
        focusRing,
        "group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl p-8",
        featured && "border-accent/30 bg-accent/5 sm:flex-row sm:items-center sm:gap-10",
      )}
    >
      <span
        className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-[image:var(--gradient-signal)] opacity-0 blur-3xl transition-opacity duration-[var(--duration-base)] group-hover:opacity-20"
        aria-hidden
      />
      <div className="relative flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex size-14 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
            <Icon className="size-7" aria-hidden />
          </span>
          <h2 className="font-display text-h2 font-semibold text-foreground">{service.name}</h2>
          {featured ? <Badge variant="accent">Our modern edge</Badge> : null}
        </div>
        <p className="text-muted">{service.summary}</p>
        {!featured ? <Highlights features={highlights} /> : null}
        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent">
          Explore {service.name}
          <ArrowUpRight
            className="size-4 transition-transform duration-[var(--duration-base)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
      {featured ? <Highlights features={highlights} className="relative sm:w-64 sm:shrink-0" /> : null}
    </Link>
  );
}

function Highlights({
  features,
  className,
}: {
  features: { title: string }[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {features.map((feature) => (
        <li key={feature.title} className="flex items-center gap-2 text-sm text-muted">
          <Check className="size-4 shrink-0 text-accent" aria-hidden />
          {feature.title}
        </li>
      ))}
    </ul>
  );
}
