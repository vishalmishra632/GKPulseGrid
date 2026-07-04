import { Check, X } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChoose, type NamedBlock } from "@/content/about";
import { cn } from "@/lib/utils";

/** Full-stack (one team) vs single-trade (many vendors) contrast. */
export function WhyChooseUs() {
  return (
    <Section className="border-t border-border/60">
      <SectionHeading
        align="center"
        eyebrow={whyChoose.eyebrow}
        title={whyChoose.title}
        titleAccent={whyChoose.titleAccent}
        subtitle={whyChoose.subtitle}
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <ContrastColumn
            label="The usual way"
            note="A separate trade for every system."
            items={whyChoose.usualWay}
          />
        </Reveal>
        <Reveal>
          <ContrastColumn
            label="The GKPulseGrid way"
            note="Everything under one roof."
            items={whyChoose.ourWay}
            positive
          />
        </Reveal>
      </div>
    </Section>
  );
}

function ContrastColumn({
  label,
  note,
  items,
  positive = false,
}: {
  label: string;
  note: string;
  items: NamedBlock[];
  positive?: boolean;
}) {
  const Icon = positive ? Check : X;
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-6 rounded-2xl border p-6 sm:p-8",
        positive ? "border-accent/30 bg-accent/5 shadow-glow-md" : "border-border bg-surface/40",
      )}
    >
      <div className="flex flex-col gap-1">
        <h3
          className={cn(
            "font-display text-h3 font-semibold",
            positive ? "text-foreground" : "text-muted",
          )}
        >
          {label}
        </h3>
        <p className={cn("text-sm", positive ? "text-accent" : "text-muted")}>{note}</p>
      </div>
      <ul className="flex flex-col gap-5">
        {items.map((item) => (
          <li key={item.title} className="flex gap-3">
            <span
              className={cn(
                "mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md",
                positive ? "bg-accent/15 text-accent" : "bg-surface-raised text-muted",
              )}
            >
              <Icon className="size-4" aria-hidden />
            </span>
            <div>
              <h4 className="font-medium text-foreground">{item.title}</h4>
              <p className="mt-1 text-sm text-muted">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
