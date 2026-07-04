import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { GridBackground } from "@/components/ui/GridBackground";
import { NetworkNodes } from "@/components/ui/NetworkNodes";

type CallToActionBandProps = {
  title: string;
  titleAccent: string;
  body: string;
  /** The action button(s). */
  children: ReactNode;
  id?: string;
};

/** The closing call-to-action band — gradient + grid motif — used by the
 *  homepage, the services index, and every service detail page. One source of
 *  truth for the shell so the three stay in sync. */
export function CallToActionBand({ title, titleAccent, body, children, id }: CallToActionBandProps) {
  return (
    <section id={id} className="px-gutter py-section">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-surface/40 px-6 py-16 text-center sm:px-16">
            <GridBackground />
            <NetworkNodes className="opacity-40" />
            <div
              className="pointer-events-none absolute inset-0 bg-[image:var(--gradient-signal-soft)] opacity-30"
              aria-hidden
            />
            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
              <h2 className="text-balance font-display text-h1 font-semibold text-foreground">
                {title} <GradientText>{titleAccent}</GradientText>
              </h2>
              <p className="text-body text-muted">{body}</p>
              <div className="flex flex-col gap-3 sm:flex-row">{children}</div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
