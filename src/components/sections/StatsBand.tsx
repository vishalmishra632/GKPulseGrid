import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { GridBackground } from "@/components/ui/GridBackground";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import type { Stat } from "@/content/types";

type StatsBandProps = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  stats: Stat[];
};

/** A distinct band of animated stat counters over a static grid. Shared by the
 *  homepage and /about. */
export function StatsBand({ eyebrow, title, titleAccent, stats }: StatsBandProps) {
  return (
    <Section
      contained={false}
      className="relative overflow-hidden border-y border-border/60 bg-surface/50"
    >
      <GridBackground animated={false} className="opacity-100" />
      <div
        className="pointer-events-none absolute inset-0 bg-[image:var(--gradient-signal-soft)] opacity-[0.07]"
        aria-hidden
      />
      <Container className="relative">
        <SectionHeading align="center" eyebrow={eyebrow} title={title} titleAccent={titleAccent} />
        <RevealGroup className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <RevealItem key={stat.label}>
              <StatCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                decimals={stat.decimals}
                label={stat.label}
                className="flex flex-col items-center text-center"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
