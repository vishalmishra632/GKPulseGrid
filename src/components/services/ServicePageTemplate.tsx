import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CallToActionBand } from "@/components/sections/CallToActionBand";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CameraShowcase } from "@/components/three/CameraShowcase";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cardHoverGlow, cardSurface } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { GridBackground } from "@/components/ui/GridBackground";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceHeroVisual } from "./ServiceHeroVisual";
import { motionStagger } from "@/lib/design-tokens";
import {
  featureIcons,
  serviceDetails,
  type NamedBlock,
  type ServiceDetail,
  type ServiceFeature,
} from "@/content/service-details";
import { services, type Service } from "@/content/services";
import { accentVars, focusRing } from "@/lib/ui";
import { cn } from "@/lib/utils";

type ServicePageTemplateProps = {
  service: Service;
  detail: ServiceDetail;
};

/** Shared template for every service detail page. The service's accent colours
 *  override `--color-accent(-2)` on the root, so the whole page recolours. */
export function ServicePageTemplate({ service, detail }: ServicePageTemplateProps) {
  const related = detail.relatedIds
    .map((id) => services.find((item) => item.id === id))
    .filter((item): item is Service => Boolean(item));

  return (
    <div className="accent-scope" style={accentVars(detail.accentFrom, detail.accentTo)}>
      <ServiceHero service={service} detail={detail} />
      <FeaturesSection service={service} overview={detail.overview} features={detail.features} />
      <BenefitsSection benefits={detail.benefits} />
      <UseCasesSection useCases={detail.useCases} />
      <ProcessSection process={detail.process} />
      {related.length > 0 ? <RelatedSection related={related} /> : null}
      <CallToActionBand
        title="Let's scope your"
        titleAccent={service.name.toLowerCase()}
        body="Tell us about your site and goals. We'll design a system that fits and send a clear, fixed quote — no pressure."
      >
        <Button href="/contact" size="lg" rightIcon={ArrowRight}>
          Get a free quote
        </Button>
      </CallToActionBand>
    </div>
  );
}

function ServiceHero({ service, detail }: ServicePageTemplateProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32">
      <GridBackground />
      <div
        className="pointer-events-none absolute inset-0 bg-[image:linear-gradient(to_top,var(--color-canvas),transparent_55%)]"
        aria-hidden
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <RevealGroup className="flex flex-col items-start gap-5" stagger={motionStagger.loose}>
            <RevealItem>
              <nav className="flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
                <Link
                  href="/services"
                  className="inline-flex min-h-6 items-center rounded transition-colors hover:text-foreground"
                >
                  Services
                </Link>
                <span aria-hidden>/</span>
                <span className="text-foreground" aria-current="page">
                  {service.name}
                </span>
              </nav>
            </RevealItem>
            <RevealItem>
              <Badge variant="accent" dot>
                {detail.hero.eyebrow}
              </Badge>
            </RevealItem>
            {/* Bare child (not a RevealItem) so the LCP headline paints immediately. */}
            <h1 className="text-balance font-display text-display font-semibold text-foreground">
              {detail.hero.title} <GradientText>{detail.hero.titleAccent}</GradientText>
            </h1>
            <RevealItem>
              <p className="max-w-xl text-lg text-muted">{detail.hero.subtitle}</p>
            </RevealItem>
            <RevealItem className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg" rightIcon={ArrowRight}>
                Get a free quote
              </Button>
              <Button href="/services" size="lg" variant="outline">
                All services
              </Button>
            </RevealItem>
          </RevealGroup>

          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface/40">
              <GridBackground animated={false} />
              <div
                className="pointer-events-none absolute inset-0 bg-[image:var(--gradient-signal-soft)] opacity-40"
                aria-hidden
              />
              {service.id === "security-surveillance" ? (
                <CameraShowcase
                  className="absolute inset-0"
                  fallback={<ServiceHeroVisual id={service.id} />}
                />
              ) : (
                <ServiceHeroVisual id={service.id} />
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function FeaturesSection({
  service,
  overview,
  features,
}: {
  service: Service;
  overview: string;
  features: ServiceFeature[];
}) {
  return (
    <Section id="included" className="border-t border-border/60">
      <SectionHeading
        eyebrow="What's included"
        title="Everything in your"
        titleAccent={service.name.toLowerCase()}
        subtitle={overview}
      />
      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const FeatureIcon = featureIcons[feature.icon];
          return (
            <RevealItem key={feature.title}>
              <div className={cn(cardSurface, "flex h-full flex-col gap-3")}>
                <span className="inline-flex size-11 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <FeatureIcon className="size-5" aria-hidden />
                </span>
                <h3 className="font-display text-h3 font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted">{feature.body}</p>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}

function BenefitsSection({ benefits }: { benefits: NamedBlock[] }) {
  return (
    <Section className="border-t border-border/60">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading eyebrow="Why it matters" title="What it means for" titleAccent="your business" />
        <RevealGroup className="grid gap-5 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <RevealItem key={benefit.title}>
              <div className="flex h-full flex-col gap-2">
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-accent/15 text-accent">
                    <Check className="size-4" aria-hidden />
                  </span>
                  <h3 className="font-display text-h3 font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-sm text-muted">{benefit.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}

function UseCasesSection({ useCases }: { useCases: NamedBlock[] }) {
  return (
    <Section className="border-t border-border/60">
      <SectionHeading align="center" eyebrow="Who it's for" title="Built for" titleAccent="your operation" />
      <RevealGroup className="mx-auto mt-12 grid max-w-4xl gap-x-12 gap-y-8 sm:grid-cols-2">
        {useCases.map((useCase) => (
          <RevealItem key={useCase.title}>
            <div className="border-l-2 border-accent/40 pl-5">
              <h3 className="font-display text-h3 font-semibold text-foreground">{useCase.title}</h3>
              <p className="mt-1 text-sm text-muted">{useCase.body}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

function ProcessSection({ process }: { process: NamedBlock[] }) {
  return (
    <Section className="border-t border-border/60">
      <SectionHeading align="center" eyebrow="How it works" title="From quote to" titleAccent="live" />
      <div className="relative mt-16">
        <span
          className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-[image:linear-gradient(to_right,transparent,color-mix(in_oklab,var(--color-accent)_35%,transparent),transparent)] lg:block"
          aria-hidden
        />
        <RevealGroup className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <RevealItem key={step.title}>
              <div className="flex flex-col items-start gap-3 lg:items-center lg:text-center">
                <div className="relative inline-flex size-12 items-center justify-center rounded-full border border-accent/30 bg-canvas font-display text-sm font-semibold text-accent shadow-glow-sm">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-h3 font-semibold text-foreground lg:min-h-[2lh]">
                  {step.title}
                </h3>
                <p className="text-sm text-muted lg:max-w-[16rem]">{step.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}

function RelatedSection({ related }: { related: Service[] }) {
  return (
    <Section className="border-t border-border/60">
      <SectionHeading eyebrow="Related services" title="Works better" titleAccent="together" />
      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => {
          const RelatedIcon = item.icon;
          return (
            <RevealItem key={item.id}>
              <Link
                href={item.href}
                style={accentVars(serviceDetails[item.id].accentFrom)}
                className={cn("accent-scope", cardSurface, cardHoverGlow, focusRing, "group flex h-full flex-col gap-3")}
              >
                <span className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-surface-raised text-accent">
                  <RelatedIcon className="size-5" aria-hidden />
                </span>
                <h3 className="font-display text-h3 font-semibold text-foreground">{item.name}</h3>
                <p className="text-sm text-muted">{item.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent">
                  Explore
                  <ArrowUpRight
                    className="size-4 transition-transform duration-[var(--duration-base)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
