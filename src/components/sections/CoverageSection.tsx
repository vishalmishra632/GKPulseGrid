import { MapPin } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CoverageMap } from "@/components/ui/CoverageMap";
import { GridBackground } from "@/components/ui/GridBackground";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

type CoverageSectionProps = {
  id?: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  body: string;
  regions: readonly string[];
  caption: string;
};

/** Coverage statement + stylized network map. Reused by the homepage and /about. */
export function CoverageSection({
  id,
  eyebrow,
  title,
  titleAccent,
  body,
  regions,
  caption,
}: CoverageSectionProps) {
  return (
    <Section id={id} className="border-t border-border/60">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow={eyebrow} title={title} titleAccent={titleAccent} subtitle={body} />
          <RevealGroup className="flex flex-wrap gap-2">
            {regions.map((region) => (
              <RevealItem key={region}>
                <Tag icon={MapPin}>{region}</Tag>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
        <Reveal>
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-border bg-surface/40">
            <GridBackground animated={false} />
            <CoverageMap />
            <span className="absolute bottom-4 left-4 text-sm font-medium text-muted">{caption}</span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
