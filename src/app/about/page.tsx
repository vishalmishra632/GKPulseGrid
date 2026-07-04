import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutTeam } from "@/components/about/AboutTeam";
import { AboutValues } from "@/components/about/AboutValues";
import { CallToActionBand } from "@/components/sections/CallToActionBand";
import { CoverageSection } from "@/components/sections/CoverageSection";
import { PageHero } from "@/components/sections/PageHero";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { StatsBand } from "@/components/sections/StatsBand";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Button } from "@/components/ui/Button";
import { aboutCoverage, aboutCta, aboutHero, aboutStats } from "@/content/about";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "GKPulseGrid is a locally owned Canadian team doing security, network, and web under one roof — one accountable partner instead of three vendors.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutHero.eyebrow}
        title={aboutHero.title}
        titleAccent={aboutHero.titleAccent}
        subtitle={aboutHero.subtitle}
        showNodes
      >
        <Button href="/contact" size="lg" rightIcon={ArrowRight}>
          Get a free quote
        </Button>
        <Button href="/services" size="lg" variant="outline">
          Explore services
        </Button>
      </PageHero>
      <AboutStory />
      <AboutValues />
      <WhyChooseUs />
      <StatsBand
        eyebrow="By the numbers"
        title="One team,"
        titleAccent="measurable results"
        stats={aboutStats}
      />
      <CoverageSection
        eyebrow={aboutCoverage.eyebrow}
        title={aboutCoverage.title}
        titleAccent={aboutCoverage.titleAccent}
        body={aboutCoverage.body}
        regions={aboutCoverage.regions}
        caption="Local service, nationwide reach"
      />
      <AboutTeam />
      <PartnersStrip />
      <CallToActionBand title={aboutCta.title} titleAccent={aboutCta.titleAccent} body={aboutCta.body}>
        <Button href={aboutCta.cta.href} size="lg" rightIcon={ArrowRight}>
          {aboutCta.cta.label}
        </Button>
      </CallToActionBand>
    </>
  );
}
