import { Quote } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { GlassCard } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/home";

/** Client quotes as a responsive grid of glass cards. */
export function Testimonials() {
  return (
    <Section id="testimonials" className="border-t border-border/60">
      <SectionHeading
        align="center"
        eyebrow={testimonials.eyebrow}
        title={testimonials.title}
        titleAccent={testimonials.titleAccent}
      />
      <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.items.map((item) => (
          <RevealItem key={item.name}>
            <GlassCard as="figure" className="flex h-full flex-col gap-5">
              <Quote className="size-8 text-accent/70" aria-hidden />
              <blockquote className="relative flex-1 text-body text-foreground/90">
                {item.quote}
              </blockquote>
              <figcaption className="relative flex flex-col">
                <span className="font-medium text-foreground">{item.name}</span>
                <span className="text-sm text-muted">
                  {item.role}, {item.company}
                </span>
              </figcaption>
            </GlassCard>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
