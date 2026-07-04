import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { partners } from "@/content/about";

/** Representative hardware brands GKPulseGrid installs with. */
export function PartnersStrip() {
  return (
    <section className="border-t border-border/60 py-16">
      <Container className="flex flex-col items-center gap-6">
        <Reveal className="flex flex-col items-center gap-2 text-center">
          <h2 className="font-display text-h3 font-semibold text-foreground">{partners.title}</h2>
          <p className="text-sm text-muted">{partners.note}</p>
        </Reveal>
        <RevealGroup
          className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
          stagger={0.05}
        >
          {partners.brands.map((brand) => (
            <RevealItem key={brand}>
              <span className="font-display text-lg font-medium text-muted transition-colors hover:text-foreground">
                {brand}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
