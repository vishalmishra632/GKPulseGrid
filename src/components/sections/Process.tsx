import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/content/home";
import { ProcessConnector } from "./ProcessConnector";

/** The four-step engagement timeline — stacked on mobile, 2-up on tablet, and a
 *  connected 4-across row on desktop with a scroll-driven connector. */
export function Process() {
  return (
    <Section id="process" className="border-t border-border/60">
      <SectionHeading
        align="center"
        eyebrow={process.eyebrow}
        title={process.title}
        titleAccent={process.titleAccent}
      />
      <div className="relative mt-16">
        <ProcessConnector />
        <RevealGroup className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step) => (
            <RevealItem key={step.number}>
              <div className="flex flex-col items-start gap-3 lg:items-center lg:text-center">
                <div className="relative inline-flex size-12 items-center justify-center rounded-full border border-accent/30 bg-canvas text-accent shadow-glow-sm">
                  <step.icon className="size-5" aria-hidden />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-sm font-semibold text-accent">
                    {step.number}
                  </span>
                  <h3 className="font-display text-h3 font-semibold text-foreground">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm text-muted lg:max-w-[16rem]">{step.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
