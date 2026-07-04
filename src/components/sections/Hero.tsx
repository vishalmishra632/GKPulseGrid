import { ArrowRight, Check } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { HeroBackdrop } from "@/components/three/HeroBackdrop";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { hero } from "@/content/home";
import { motionStagger } from "@/lib/design-tokens";

/** Landing hero: the 3D node-field backdrop, the value proposition, two CTAs,
 *  and trust signals. The headline renders immediately (LCP); the surrounding
 *  content staggers in. */
export function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-28">
      <HeroBackdrop />
      <div
        className="pointer-events-none absolute inset-0 bg-[image:linear-gradient(to_right,var(--color-canvas),transparent_60%),linear-gradient(to_top,var(--color-canvas),transparent_45%)]"
        aria-hidden
      />
      <Container className="relative">
        <RevealGroup className="flex max-w-3xl flex-col items-start gap-6" stagger={motionStagger.loose}>
          <RevealItem>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-sm text-muted backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent shadow-glow-sm motion-safe:animate-node-pulse" />
              {hero.eyebrow}
            </span>
          </RevealItem>
          <h1 className="text-balance font-display text-hero font-semibold text-foreground">
            {hero.title} <GradientText>{hero.titleAccent}</GradientText>
          </h1>
          <RevealItem>
            <p className="max-w-2xl text-lg text-muted">{hero.subtitle}</p>
          </RevealItem>
          <RevealItem className="flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <Button href={hero.primaryCta.href} size="lg" rightIcon={ArrowRight}>
                {hero.primaryCta.label}
              </Button>
            </Magnetic>
            <Button href={hero.secondaryCta.href} size="lg" variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </RevealItem>
          <RevealItem className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
            {hero.trustSignals.map((signal) => (
              <span key={signal} className="inline-flex items-center gap-2 text-sm text-muted">
                <Check className="size-4 text-accent" aria-hidden />
                {signal}
              </span>
            ))}
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}
