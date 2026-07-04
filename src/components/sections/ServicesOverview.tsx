import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { cardHoverGlow, cardSurface } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesIntro } from "@/content/home";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

/** The five service lines as linked cards with a hover glow. Five cards sit on a
 *  6-column grid so the trailing pair centres instead of orphaning a cell. */
export function ServicesOverview() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow={servicesIntro.eyebrow}
        title={servicesIntro.title}
        titleAccent={servicesIntro.titleAccent}
        subtitle={servicesIntro.subtitle}
      />
      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {services.map((service, index) => (
          <RevealItem
            key={service.id}
            className={cn("lg:col-span-2", index === 3 && "lg:col-start-2")}
          >
            <Link
              id={service.id}
              href={service.href}
              className={cn(
                cardSurface,
                cardHoverGlow,
                "group relative flex h-full flex-col gap-4 overflow-hidden",
                focusRing,
              )}
            >
              <span
                className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-[image:var(--gradient-signal)] opacity-0 blur-2xl transition-opacity duration-[var(--duration-base)] group-hover:opacity-20"
                aria-hidden
              />
              <span className="relative inline-flex size-12 items-center justify-center rounded-lg border border-border bg-surface-raised text-accent">
                <service.icon className="size-6" aria-hidden />
              </span>
              <h3 className="relative font-display text-h3 font-semibold text-foreground">
                {service.name}
              </h3>
              <p className="relative text-sm text-muted">{service.summary}</p>
              <span className="relative mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent">
                Learn more
                <ArrowUpRight
                  className="size-4 transition-transform duration-[var(--duration-base)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
