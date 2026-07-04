import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutValues, valueIcons } from "@/content/about";

export function AboutValues() {
  return (
    <Section className="border-t border-border/60">
      <SectionHeading align="center" eyebrow="What we stand for" title="Our" titleAccent="values" />
      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {aboutValues.map((value) => {
          const Icon = valueIcons[value.icon];
          return (
            <RevealItem key={value.title}>
              <Card className="flex h-full flex-col gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-display text-h3 font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted">{value.body}</p>
              </Card>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
