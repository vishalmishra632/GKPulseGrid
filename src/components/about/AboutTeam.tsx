import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { team } from "@/content/about";

/** Initials monogram for the placeholder avatars. */
function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AboutTeam() {
  return (
    <Section className="border-t border-border/60">
      <SectionHeading
        align="center"
        eyebrow="Meet the team"
        title="The people behind the"
        titleAccent="pulse"
        subtitle="Five disciplines, one accountable team — the people who design, install, and support it all."
      />
      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member) => (
          <RevealItem key={member.name}>
            <Card className="flex h-full flex-col items-center gap-4 text-center">
              <span
                className="inline-flex size-20 items-center justify-center rounded-full border border-accent/20 bg-[image:var(--gradient-signal)] font-display text-h3 font-semibold text-canvas"
                aria-hidden
              >
                {initials(member.name)}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-h3 font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm font-medium text-accent">{member.role}</p>
              </div>
              <p className="text-sm text-muted">{member.bio}</p>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
