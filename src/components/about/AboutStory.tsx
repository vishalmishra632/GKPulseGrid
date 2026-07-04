import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutMission, aboutStory } from "@/content/about";

export function AboutStory() {
  return (
    <Section className="border-t border-border/60">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Our story" title="Why we do it all" titleAccent="under one roof" />
          <dl className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface/40">
            {aboutStory.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1 px-5 py-4">
                <dt className="text-xs uppercase tracking-widest text-muted">{fact.label}</dt>
                <dd className="font-medium text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <RevealGroup className="flex flex-col gap-5">
          <RevealItem>
            <p className="border-l-2 border-accent/50 pl-5 font-display text-h3 font-medium text-foreground">
              {aboutMission}
            </p>
          </RevealItem>
          {aboutStory.paragraphs.map((paragraph, index) => (
            <RevealItem key={index}>
              <p className="text-body text-muted">{paragraph}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
