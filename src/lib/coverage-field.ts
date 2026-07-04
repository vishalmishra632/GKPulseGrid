/** West-to-east coverage nodes as fractions (0–1) of the map frame. One source of
 *  truth so the 2D SVG fallback and the 3D coverage field place the same provinces
 *  in the same spots — the DOM label overlay reuses these fractions too. */
export type CoverageNode = {
  label: string;
  fx: number;
  fy: number;
};

export const coverageNodes: readonly CoverageNode[] = [
  { label: "BC", fx: 0.1, fy: 0.6 },
  { label: "AB", fx: 0.26, fy: 0.5 },
  { label: "MB", fx: 0.42, fy: 0.44 },
  { label: "ON", fx: 0.58, fy: 0.54 },
  { label: "QC", fx: 0.75, fy: 0.46 },
  { label: "NS", fx: 0.9, fy: 0.56 },
];
