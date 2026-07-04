import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { GridBackground } from "@/components/ui/GridBackground";
import { NetworkNodes } from "@/components/ui/NetworkNodes";
import { motionStagger } from "@/lib/design-tokens";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  /** Layer the node motif behind the grid. */
  showNodes?: boolean;
  /** Optional action button(s), revealed as the final staggered item. */
  children?: ReactNode;
};

/** Centered page hero shared by the standalone routes (/services, /about, /faq). */
export function PageHero({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  showNodes = false,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32">
      <GridBackground />
      {showNodes ? (
        <NetworkNodes className="opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      ) : null}
      <div
        className="pointer-events-none absolute inset-0 bg-[image:linear-gradient(to_top,var(--color-canvas),transparent_55%)]"
        aria-hidden
      />
      <Container className="relative">
        <RevealGroup
          className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center"
          stagger={motionStagger.loose}
        >
          <RevealItem>
            <Badge variant="accent" dot>
              {eyebrow}
            </Badge>
          </RevealItem>
          {/* Bare child (not a RevealItem) so the LCP headline paints immediately. */}
          <h1 className="text-balance font-display text-display font-semibold text-foreground">
            {title} <GradientText>{titleAccent}</GradientText>
          </h1>
          <RevealItem>
            <p className="max-w-2xl text-lg text-muted">{subtitle}</p>
          </RevealItem>
          {children ? (
            <RevealItem className="flex flex-col gap-3 sm:flex-row">{children}</RevealItem>
          ) : null}
        </RevealGroup>
      </Container>
    </section>
  );
}
