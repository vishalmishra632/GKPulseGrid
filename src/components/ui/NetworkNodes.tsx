import { cn } from "@/lib/utils";

// Deterministic layout — hard-coded so server and client render identically
// (a random field would hydrate-mismatch). Coordinates are in a 100×100 space.
const nodes = [
  { x: 12, y: 22 },
  { x: 30, y: 68 },
  { x: 50, y: 34 },
  { x: 72, y: 58 },
  { x: 88, y: 26 },
  { x: 44, y: 86 },
  { x: 66, y: 14 },
] as const;

const edges = [
  [0, 2],
  [2, 4],
  [2, 3],
  [1, 5],
  [3, 5],
  [2, 6],
  [4, 6],
] as const;

type NetworkNodesProps = {
  className?: string;
};

/** Glowing, gently pulsing network nodes joined by faint links — a decorative
 *  accent that echoes the brand. Deterministic and reduced-motion aware. */
export function NetworkNodes({ className }: NetworkNodesProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      <g stroke="var(--color-accent)" strokeWidth={0.15} opacity={0.35}>
        {edges.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={nodes[from].x}
            y1={nodes[from].y}
            x2={nodes[to].x}
            y2={nodes[to].y}
          />
        ))}
      </g>
      <g
        fill="var(--color-accent)"
        className="[filter:drop-shadow(0_0_3px_var(--color-accent))]"
      >
        {nodes.map((node, index) => (
          <circle
            key={`${node.x}-${node.y}`}
            cx={node.x}
            cy={node.y}
            r={0.9}
            className="motion-safe:animate-node-pulse"
            style={{ animationDelay: `${(index % 5) * 0.4}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
