import type { CSSProperties, ReactNode } from "react";
import type { ServiceId } from "@/content/services";

const pulse: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

/** A distinct, accent-coloured line illustration per service, so no two hero
 *  panels read as the same asset recoloured. `currentColor` resolves to the
 *  page's accent. Deterministic (no random) and decorative (aria-hidden). */
export function ServiceHeroVisual({ id }: { id: ServiceId }) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center text-accent"
      aria-hidden
    >
      {visuals[id]}
    </div>
  );
}

const svgClass = "w-3/4 max-w-72";
const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function SecurityVisual() {
  return (
    <svg viewBox="0 0 200 200" className={svgClass} {...stroke}>
      <g strokeWidth={2.5}>
        <path d="M42 58 V42 H58" />
        <path d="M158 58 V42 H142" />
        <path d="M42 142 V158 H58" />
        <path d="M158 142 V158 H142" />
      </g>
      <circle cx={100} cy={100} r={26} strokeWidth={2} opacity={0.85} />
      <circle cx={100} cy={100} r={13} strokeWidth={2} />
      <circle cx={100} cy={100} r={4} fill="currentColor" stroke="none" />
      <g strokeWidth={1.5} opacity={0.45}>
        <line x1={100} y1={62} x2={100} y2={78} />
        <line x1={100} y1={122} x2={100} y2={138} />
        <line x1={62} y1={100} x2={78} y2={100} />
        <line x1={122} y1={100} x2={138} y2={100} />
      </g>
      <circle
        cx={54}
        cy={54}
        r={3.5}
        fill="currentColor"
        stroke="none"
        className="motion-safe:animate-node-pulse"
        style={pulse}
      />
      <text x={63} y={58} fontSize={9} fontWeight={600} fill="currentColor" stroke="none">
        REC
      </text>
    </svg>
  );
}

function AccessVisual() {
  const keypad: ReactNode[] = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      keypad.push(<circle key={`${row}-${col}`} cx={88 + col * 12} cy={92 + row * 12} r={2.2} />);
    }
  }
  return (
    <svg viewBox="0 0 200 200" className={svgClass} {...stroke}>
      <g strokeWidth={1.5} opacity={0.35}>
        <line x1={100} y1={70} x2={46} y2={48} />
        <line x1={100} y1={70} x2={154} y2={48} />
        <line x1={100} y1={70} x2={40} y2={150} />
        <line x1={100} y1={70} x2={160} y2={150} />
      </g>
      <path d="M92 66 a8 8 0 0 1 16 0 v6" strokeWidth={2.5} />
      <rect x={78} y={72} width={44} height={86} rx={5} strokeWidth={2.5} />
      <g fill="currentColor" stroke="none" opacity={0.85}>
        {keypad}
      </g>
      <circle cx={112} cy={132} r={2.6} fill="currentColor" stroke="none" />
      {[
        [46, 48],
        [154, 48],
        [40, 150],
        [160, 150],
      ].map(([cx, cy], index) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={4}
          fill="currentColor"
          stroke="none"
          className="motion-safe:animate-node-pulse"
          style={{ ...pulse, animationDelay: `${index * 0.4}s` }}
        />
      ))}
    </svg>
  );
}

function NetworkVisual() {
  const nodes = [
    [50, 50],
    [150, 50],
    [40, 120],
    [160, 120],
    [100, 158],
  ];
  return (
    <svg viewBox="0 0 200 200" className={svgClass} {...stroke}>
      <g strokeWidth={1.5} opacity={0.4}>
        {nodes.map(([x, y]) => (
          <line key={`${x}-${y}`} x1={100} y1={100} x2={x} y2={y} />
        ))}
      </g>
      <rect x={78} y={90} width={44} height={22} rx={5} strokeWidth={2.5} />
      <g fill="currentColor" stroke="none">
        {[84, 94, 104, 114].map((x) => (
          <rect key={x} x={x - 2} y={104} width={4} height={4} rx={1} />
        ))}
      </g>
      {nodes.map(([x, y], index) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={6}
          strokeWidth={2}
          fill="var(--color-canvas)"
          className="motion-safe:animate-node-pulse"
          style={{ ...pulse, animationDelay: `${index * 0.3}s` }}
        />
      ))}
    </svg>
  );
}

function CommsVisual() {
  return (
    <svg viewBox="0 0 200 200" className={svgClass} {...stroke}>
      <g strokeWidth={1.5}>
        <circle cx={100} cy={94} r={30} opacity={0.5} />
        <circle cx={100} cy={94} r={46} opacity={0.28} />
        <circle cx={100} cy={94} r={62} opacity={0.12} />
      </g>
      <path
        d="M84 82 a6 6 0 0 1 6-6 h4 a4 4 0 0 1 4 3 l2 8 a4 4 0 0 1-2 4 l-4 2 a20 20 0 0 0 12 12 l2-4 a4 4 0 0 1 4-2 l8 2 a4 4 0 0 1 3 4 v4 a6 6 0 0 1-6 6 a44 44 0 0 1-42-42 z"
        fill="currentColor"
        stroke="none"
      />
      <g fill="currentColor" stroke="none" opacity={0.85}>
        {[
          [72, 10],
          [82, 18],
          [92, 6],
          [102, 20],
          [112, 12],
          [122, 22],
          [132, 8],
        ].map(([x, h], index) => (
          <rect key={x} x={x} y={150 - h} width={5} height={h} rx={2} style={index % 2 === 0 ? pulse : undefined} />
        ))}
      </g>
    </svg>
  );
}

function WebAiVisual() {
  return (
    <svg viewBox="0 0 200 200" className={svgClass} {...stroke}>
      <rect x={34} y={44} width={132} height={92} rx={8} strokeWidth={2.5} />
      <line x1={34} y1={62} x2={166} y2={62} strokeWidth={1.5} opacity={0.5} />
      <g fill="currentColor" stroke="none">
        <circle cx={44} cy={53} r={2.2} />
        <circle cx={52} cy={53} r={2.2} />
        <circle cx={60} cy={53} r={2.2} />
      </g>
      <path d="M52 78 h52 a8 8 0 0 1 8 8 v10 a8 8 0 0 1-8 8 H72 l-8 8 v-8 h-4 a8 8 0 0 1-8-8 v-10 a8 8 0 0 1 8-8 z" strokeWidth={2} />
      <g fill="currentColor" stroke="none">
        {[68, 78, 88].map((cx, index) => (
          <circle
            key={cx}
            cx={cx}
            cy={91}
            r={2.4}
            className="motion-safe:animate-node-pulse"
            style={{ ...pulse, animationDelay: `${index * 0.25}s` }}
          />
        ))}
      </g>
      <rect x={116} y={104} width={38} height={30} rx={9} strokeWidth={2} />
      <g fill="currentColor" stroke="none">
        <circle cx={127} cy={119} r={2.4} />
        <circle cx={143} cy={119} r={2.4} />
      </g>
      <line x1={135} y1={104} x2={135} y2={97} strokeWidth={2} />
      <circle cx={135} cy={95} r={2.4} fill="currentColor" stroke="none" />
    </svg>
  );
}

const visuals: Record<ServiceId, ReactNode> = {
  "security-surveillance": <SecurityVisual />,
  "alarm-access-control": <AccessVisual />,
  "network-it": <NetworkVisual />,
  "business-communications": <CommsVisual />,
  "web-ai-chatbots": <WebAiVisual />,
};
