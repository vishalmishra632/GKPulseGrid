import { CoverageSection } from "./CoverageSection";
import { serviceArea } from "@/content/home";

/** Homepage coverage section. */
export function ServiceArea() {
  return (
    <CoverageSection
      id="coverage"
      eyebrow={serviceArea.eyebrow}
      title={serviceArea.title}
      titleAccent={serviceArea.titleAccent}
      body={serviceArea.body}
      regions={serviceArea.regions}
      caption="Nationwide coverage, local service"
      interactive
    />
  );
}
