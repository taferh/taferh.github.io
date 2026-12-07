import { MOTIF_STRUCTURE } from "@/resources/motif";
import { arcGeometry } from "@/utils/arcs";

interface ArcMotifProps {
  structure?: string;
  /** Height in pixels; the width follows from the structure's length. */
  height?: number;
  className?: string;
}

// Lines keep their width when the SVG is scaled (non-scaling-stroke).
// The RNA arc diagram from src/resources/motif.ts, in the theme's ink colour.
export function ArcMotif({ structure = MOTIF_STRUCTURE, height = 88, className }: ArcMotifProps) {
  const g = arcGeometry(structure);
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox={`0 0 ${g.width} ${g.height}`}
      style={{ height, width: "auto", maxWidth: "100%", color: "var(--brand-on-background-medium)" }}
    >
      <g fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" opacity={0.85}>
        {g.paths.map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
        <line x1={4} y1={g.baseline} x2={g.width - 4} y2={g.baseline} strokeOpacity={0.5} vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}
