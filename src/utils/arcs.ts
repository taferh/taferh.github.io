// Geometry for the arc diagram: shared by the page component (ArcMotif)
// and the build-time preview images (src/app/og/[image]/route.tsx).

export interface ArcGeometry {
  width: number;
  height: number;
  baseline: number;
  /** One SVG path per base pair, a half circle above the baseline. */
  paths: string[];
}

/** Base pairs (i, j) with i < j, read from dot-bracket notation. Unbalanced brackets are ignored. */
export function pairsFromDotBracket(structure: string): Array<[number, number]> {
  const open: number[] = [];
  const pairs: Array<[number, number]> = [];
  [...structure].forEach((char, i) => {
    if (char === "(") open.push(i);
    else if (char === ")") {
      const j = open.pop();
      if (j !== undefined) pairs.push([j, i]);
    }
  });
  return pairs;
}

/** Positions are `step` units apart; the outermost arc sets the height. */
export function arcGeometry(structure: string, step = 10, pad = 4): ArcGeometry {
  const pairs = pairsFromDotBracket(structure);
  const width = (structure.length - 1) * step + 2 * pad;
  const maxRadius = Math.max(0, ...pairs.map(([i, j]) => ((j - i) * step) / 2));
  const baseline = maxRadius + pad;
  const x = (i: number) => pad + i * step;
  const paths = pairs.map(([i, j]) => {
    const r = ((j - i) * step) / 2;
    return `M ${x(i)} ${baseline} A ${r} ${r} 0 0 1 ${x(j)} ${baseline}`;
  });
  return { width, height: baseline + pad, baseline, paths };
}

/** The same drawing as a standalone SVG string, for places that cannot render JSX SVG. */
export function arcSvg(structure: string, color: string, strokeWidth = 1.5): string {
  const g = arcGeometry(structure);
  const arcs = g.paths.map((d) => `<path d="${d}"/>`).join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${g.width} ${g.height}">` +
    `<g fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round">${arcs}` +
    `<line x1="4" y1="${g.baseline}" x2="${g.width - 4}" y2="${g.baseline}"/></g></svg>`
  );
}
