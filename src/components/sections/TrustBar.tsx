import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { trustBar } from "@/content/home";

/** Honest credibility strip — the sectors GKPulseGrid protects, rather than a
 *  fabricated logo wall. */
export function TrustBar() {
  return (
    <section className="border-y border-border/60 bg-surface/30 py-10">
      <Container className="flex flex-col items-center gap-6">
        <Reveal>
          <p className="text-center text-sm uppercase tracking-[0.2em] text-muted">
            {trustBar.label}
          </p>
        </Reveal>
        <RevealGroup className="flex flex-wrap items-center justify-center gap-3" stagger={0.06}>
          {trustBar.industries.map((industry) => (
            <RevealItem key={industry}>
              <span className="rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm font-medium text-muted">
                {industry}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
