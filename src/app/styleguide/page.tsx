import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight, Camera, Network, Shield, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, GlassCard } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FormField } from "@/components/ui/FormField";
import { GlowDivider } from "@/components/ui/GlowDivider";
import { GradientText } from "@/components/ui/GradientText";
import { GridBackground } from "@/components/ui/GridBackground";
import { Input } from "@/components/ui/Input";
import { NetworkNodes } from "@/components/ui/NetworkNodes";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Select } from "@/components/ui/Select";
import { StatCounter } from "@/components/ui/StatCounter";
import { Tag } from "@/components/ui/Tag";
import { Textarea } from "@/components/ui/Textarea";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const semanticSwatches = [
  { token: "canvas", className: "bg-canvas" },
  { token: "surface", className: "bg-surface" },
  { token: "surface-raised", className: "bg-surface-raised" },
  { token: "accent", className: "bg-accent" },
  { token: "accent-2", className: "bg-accent-2" },
  { token: "success", className: "bg-success" },
  { token: "warning", className: "bg-warning" },
  { token: "danger", className: "bg-danger" },
];

const neutralRamp = [
  "bg-neutral-50",
  "bg-neutral-100",
  "bg-neutral-200",
  "bg-neutral-300",
  "bg-neutral-400",
  "bg-neutral-500",
  "bg-neutral-600",
  "bg-neutral-700",
  "bg-neutral-800",
  "bg-neutral-900",
  "bg-neutral-950",
];

const accentRamp = [
  "bg-cyan-300",
  "bg-cyan-400",
  "bg-cyan-500",
  "bg-cyan-600",
  "bg-violet-400",
  "bg-violet-500",
  "bg-violet-600",
  "bg-violet-700",
];

export default function StyleguidePage() {
  return (
    <div className="py-28">
      <Container className="flex flex-col gap-16">
        <header className="flex flex-col gap-3">
          <Badge variant="accent" dot>
            Internal · not indexed
          </Badge>
          <h1 className="font-display text-display font-semibold text-foreground">
            Design <GradientText>System</GradientText>
          </h1>
          <p className="max-w-2xl text-body text-muted">
            Every primitive and motif in the GKPulseGrid system, rendered in one place for
            review. All values are token-driven; nothing here is hard-coded.
          </p>
        </header>

        <Block title="Colour" description="Semantic tokens and the raw ramps behind them.">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {semanticSwatches.map((swatch) => (
              <Swatch key={swatch.token} token={swatch.token} className={swatch.className} />
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted">Signal gradient</span>
            <div className="h-16 rounded-lg bg-[image:var(--gradient-signal)]" />
          </div>
          <Ramp label="Neutral" swatches={neutralRamp} />
          <Ramp label="Accent" swatches={accentRamp} />
        </Block>

        <Block title="Typography" description="Space Grotesk display over Inter body, on a fluid scale.">
          <div className="flex flex-col gap-3">
            <p className="font-display text-hero font-semibold text-foreground">Hero display</p>
            <p className="font-display text-display font-semibold text-foreground">Display</p>
            <h2 className="font-display text-h1 font-semibold text-foreground">Heading one</h2>
            <h3 className="font-display text-h2 font-semibold text-foreground">Heading two</h3>
            <h4 className="font-display text-h3 font-semibold text-foreground">Heading three</h4>
            <p className="max-w-2xl text-body text-foreground">
              Body copy in Inter. <GradientText>Gradient emphasis</GradientText> for key phrases,
              with <span className="text-muted">muted secondary text</span> for support.
            </p>
            <p className="text-sm text-muted">Small — captions and helper text.</p>
          </div>
        </Block>

        <Block title="Buttons" description="Four variants, three sizes, with icons, loading, and links.">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="outline">Outline</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button leftIcon={Shield}>With left icon</Button>
            <Button variant="outline" rightIcon={ArrowRight}>
              With right icon
            </Button>
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
            <Button href="#" variant="secondary" rightIcon={ArrowRight}>
              As link
            </Button>
          </div>
        </Block>

        <Block title="Badges & Tags" description="Status pills and capability chips.">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Default</Badge>
            <Badge variant="accent" dot>
              Accent
            </Badge>
            <Badge variant="success" dot>
              Operational
            </Badge>
            <Badge variant="warning">Pending</Badge>
            <Badge variant="danger">Offline</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Tag icon={Camera}>CCTV</Tag>
            <Tag icon={Network}>Networking</Tag>
            <Tag icon={Sparkles}>AI Chatbots</Tag>
            <Tag>Access Control</Tag>
          </div>
        </Block>

        <Block title="Cards" description="Solid and glass surfaces; the glass reads over the grid.">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <h3 className="font-display text-h3 font-semibold text-foreground">Card</h3>
              <p className="mt-2 text-sm text-muted">
                A solid surface panel with a hairline border for grouping content.
              </p>
            </Card>
            <Card interactive>
              <h3 className="font-display text-h3 font-semibold text-foreground">Interactive card</h3>
              <p className="mt-2 text-sm text-muted">Hover for the lift and emphasis.</p>
            </Card>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-border p-6">
            <GridBackground />
            <NetworkNodes className="opacity-40" />
            <div className="relative grid gap-6 md:grid-cols-2">
              <GlassCard>
                <h3 className="font-display text-h3 font-semibold text-foreground">Glass card</h3>
                <p className="mt-2 text-sm text-muted">
                  Frosted, translucent, with a soft sheen — layered over the motifs.
                </p>
              </GlassCard>
              <GlassCard interactive>
                <h3 className="font-display text-h3 font-semibold text-foreground">Interactive glass</h3>
                <p className="mt-2 text-sm text-muted">Hover for the accent glow.</p>
              </GlassCard>
            </div>
          </div>
        </Block>

        <Block title="Forms" description="Inputs, textareas, and selects with labels, helpers, and errors.">
          <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
            <FormField name="sg-name" label="Full name" required helper="On the quote.">
              {(field) => <Input placeholder="Jane Doe" {...field} />}
            </FormField>
            <FormField name="sg-email" label="Email" required error="Enter a valid email address">
              {(field) => <Input type="email" placeholder="jane@company.com" {...field} />}
            </FormField>
            <FormField name="sg-service" label="Service">
              {(field) => (
                <Select defaultValue="" {...field}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </Select>
              )}
            </FormField>
            <FormField name="sg-phone" label="Phone" helper="Optional.">
              {(field) => <Input type="tel" placeholder="(555) 012-3456" {...field} />}
            </FormField>
            <FormField name="sg-message" label="Message" className="sm:col-span-2">
              {(field) => <Textarea placeholder="Tell us about your project" {...field} />}
            </FormField>
          </div>
        </Block>

        <Block title="Section heading" description="Eyebrow + title + subtitle, left and centered.">
          <SectionHeading
            eyebrow="What we do"
            title="Security that stays"
            titleAccent="online"
            subtitle="From cameras to networks, designed and installed to keep running."
          />
          <SectionHeading
            align="center"
            eyebrow="Why us"
            title="Built by"
            titleAccent="specialists"
            subtitle="One team for security and network infrastructure — no handoffs."
          />
        </Block>

        <Block title="Stats" description="Count up when scrolled into view.">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <StatCounter value={500} suffix="+" label="Installations" />
            <StatCounter value={24} suffix="/7" label="Monitoring" />
            <StatCounter value={99.9} decimals={1} suffix="%" label="Uptime" />
            <StatCounter value={15} suffix="yr" label="Experience" />
          </div>
        </Block>

        <Block title="Divider" description="Glowing hairline rule.">
          <GlowDivider />
        </Block>

        <Block title="Motion" description="Scroll-triggered reveals — single and staggered.">
          <Reveal className="rounded-xl border border-border bg-surface p-6">
            <p className="text-body text-foreground">This block fades and slides up on scroll.</p>
          </Reveal>
          <RevealGroup className="grid gap-4 sm:grid-cols-3">
            {["First", "Second", "Third"].map((item) => (
              <RevealItem key={item}>
                <Card>
                  <p className="text-body text-foreground">{item}</p>
                  <p className="mt-1 text-sm text-muted">Staggered entrance.</p>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </Block>

        <Block title="Motifs" description="The signature grid backdrop and network nodes.">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative h-56 overflow-hidden rounded-2xl border border-border">
              <GridBackground />
              <span className="absolute bottom-3 left-3 text-xs text-muted">GridBackground</span>
            </div>
            <div className="relative h-56 overflow-hidden rounded-2xl border border-border bg-surface/40">
              <NetworkNodes />
              <span className="absolute bottom-3 left-3 text-xs text-muted">NetworkNodes</span>
            </div>
          </div>
        </Block>
      </Container>
    </div>
  );
}

function Block({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-h2 font-semibold text-foreground">{title}</h2>
        {description ? <p className="text-sm text-muted">{description}</p> : null}
      </div>
      {children}
      <GlowDivider className="mt-4" />
    </section>
  );
}

function Swatch({ token, className }: { token: string; className: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className={cn("h-16 rounded-lg border border-border", className)} />
      <span className="text-xs text-muted">{token}</span>
    </div>
  );
}

function Ramp({ label, swatches }: { label: string; swatches: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs uppercase tracking-widest text-muted">{label}</span>
      <div className="flex overflow-hidden rounded-lg border border-border">
        {swatches.map((swatch) => (
          <div key={swatch} className={cn("h-12 flex-1", swatch)} />
        ))}
      </div>
    </div>
  );
}
