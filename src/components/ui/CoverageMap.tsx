import { cn } from "@/lib/utils";

// Roughly west-to-east province nodes, connected as a coverage network.
const coverageNodes = [
  { label: "BC", x: 12, y: 58 },
  { label: "AB", x: 27, y: 50 },
  { label: "MB", x: 45, y: 46 },
  { label: "ON", x: 61, y: 57 },
  { label: "QC", x: 76, y: 48 },
  { label: "NS", x: 90, y: 54 },
] as const;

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
        {coverageNodes.slice(1).map((node, index) => (
          <line
            key={node.label}
            x1={coverageNodes[index].x}
            y1={coverageNodes[index].y}
            x2={node.x}
            y2={node.y}
          />
        ))}
      </g>
      {coverageNodes.map((node, index) => (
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
