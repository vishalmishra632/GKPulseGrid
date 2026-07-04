import type { Metadata } from "next";
import { ArrowLeft, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { GridBackground } from "@/components/ui/GridBackground";
import { NetworkNodes } from "@/components/ui/NetworkNodes";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[75vh] items-center overflow-hidden py-section">
      <GridBackground />
      <NetworkNodes className="opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div
        className="pointer-events-none absolute inset-0 bg-[image:linear-gradient(to_top,var(--color-canvas),transparent_55%)]"
        aria-hidden
      />
      <Container className="relative">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-sm text-muted backdrop-blur">
            <span className="size-1.5 rounded-full bg-danger" />
            404 · Signal lost
          </span>
          <h1 className="text-balance font-display text-display font-semibold text-foreground">
            This node isn&apos;t on the <GradientText>grid</GradientText>
          </h1>
          <p className="text-lg text-muted">
            The page you were after has moved or never existed. Let&apos;s get you back on a live link.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/" size="lg" leftIcon={ArrowLeft}>
              Back home
            </Button>
            <Button href="/contact" size="lg" variant="outline" leftIcon={LifeBuoy}>
              Contact us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
