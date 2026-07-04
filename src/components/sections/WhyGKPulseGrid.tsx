import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/content/home";

/** The differentiators — why one integrated team beats three vendors. */
export function WhyGKPulseGrid() {
  return (
    <Section id="why" className="border-t border-border/60">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow={whyUs.eyebrow}
          title={whyUs.title}
          titleAccent={whyUs.titleAccent}
          subtitle={whyUs.subtitle}
        />
        <RevealGroup className="grid gap-5 sm:grid-cols-2">
          {whyUs.points.map((point) => (
            <RevealItem key={point.title}>
              <Card className="flex h-full flex-col gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <point.icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-display text-h3 font-semibold text-foreground">{point.title}</h3>
                <p className="text-sm text-muted">{point.body}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
