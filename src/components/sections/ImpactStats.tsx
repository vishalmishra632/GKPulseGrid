import { StatsBand } from "./StatsBand";
import { impact } from "@/content/home";

/** Homepage impact-stats band. */
export function ImpactStats() {
  return (
    <StatsBand
      eyebrow={impact.eyebrow}
      title={impact.title}
      titleAccent={impact.titleAccent}
      stats={impact.stats}
    />
  );
}
