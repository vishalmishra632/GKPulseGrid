import { coverageNodes } from "@/lib/coverage-field";
import { cn } from "@/lib/utils";

// Project the shared fractional nodes into this SVG's 100x70 viewBox so the 2D
// fallback and the 3D field are driven by one source of truth.
const mapPoints = coverageNodes.map((node) => ({
  label: node.label,
  x: node.fx * 100,
  y: node.fy * 70,
}));

type CoverageMapProps = {
  className?: string;
};

/** A light, stylized coverage network — labelled province nodes linked west to
 *  east — standing in for a map without a heavy map library. Accent-driven. */
export function CoverageMap({ className }: CoverageMapProps) {
  return (
    <svg
      viewBox="0 0 100 70"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
      className={cn("absolute inset-0 size-full", className)}
    >
      <g stroke="var(--color-accent)" strokeWidth={0.25} opacity={0.4}>
        {mapPoints.slice(1).map((node, index) => (
          <line
            key={node.label}
            x1={mapPoints[index].x}
            y1={mapPoints[index].y}
            x2={node.x}
            y2={node.y}
          />
        ))}
      </g>
      {mapPoints.map((node, index) => (
        <g key={node.label}>
          <circle
            cx={node.x}
            cy={node.y}
            r={1.4}
            fill="var(--color-accent)"
            className="motion-safe:animate-node-pulse [filter:drop-shadow(0_0_2px_var(--color-accent))]"
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animationDelay: `${(index % 4) * 0.4}s`,
            }}
          />
          <text x={node.x} y={node.y - 3.4} textAnchor="middle" fontSize={3.2} className="fill-muted">
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
