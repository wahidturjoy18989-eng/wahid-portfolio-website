export interface SplinePoint {
  x: number;
  y: number;
}

/**
 * Clamps normalized scroll progress to [0, 1] safely for any scroll height.
 */
export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number,
): number {
  const scrollable = scrollHeight - viewportHeight;
  if (scrollable <= 0) {
    return 1;
  }
  const raw = scrollY / scrollable;
  if (raw <= 0) return 0;
  if (raw >= 1) return 1;
  return raw;
}

/**
 * Computes the safe right-hand decorative corridor [minX, maxX] strictly
 * outside the page's content column across mobile, tablet, and desktop widths.
 */
export function computeSafeRightCorridor(width: number): {
  minX: number;
  maxX: number;
  stepHeight: number;
} {
  const safeW = Math.max(width, 320);

  if (safeW >= 1340) {
    // Wide desktop: generous architectural margin outside max-w-[1240px]
    const contentRight = Math.round((safeW + 1240) / 2) - 24;
    return {
      minX: Math.max(safeW - 112, contentRight + 14),
      maxX: safeW - 24,
      stepHeight: 165,
    };
  }

  if (safeW >= 1260) {
    const contentRight = Math.round((safeW + 1240) / 2) - 24;
    return {
      minX: contentRight + 8,
      maxX: safeW - 14,
      stepHeight: 145,
    };
  }

  if (safeW >= 640) {
    // Tablet / sm-xl containers use px-8 (32px right padding)
    return {
      minX: safeW - 26,
      maxX: safeW - 10,
      stepHeight: 130,
    };
  }

  // Mobile (< 640px) uses px-5 (20px right padding); stay cleanly outside [20 .. width - 20]
  return {
    minX: safeW - 16.5,
    maxX: safeW - 5.5,
    stepHeight: 96,
  };
}

/**
 * Generates an organic dual-harmonic S-ribbon curve from Hero to Footer inside
 * the unobstructed right architectural gutter.
 */
export function buildSplineWaypoints(
  width: number,
  height: number,
): SplinePoint[] {
  const safeH = Math.max(height, 640);
  const startY = 82;
  const endY = Math.max(safeH - 34, startY + 240);
  const span = endY - startY;

  const {minX, maxX, stepHeight} = computeSafeRightCorridor(width);
  const midX = (minX + maxX) / 2;
  const halfAmp = Math.max(2, (maxX - minX) / 2);

  const count = Math.max(12, Math.round(span / stepHeight));
  const points: SplinePoint[] = [];

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const y = Math.round(startY + span * t);

    // Blend primary wave with subtle secondary harmonic so curves feel natural and calligraphic
    const primaryCycles = Math.max(2.5, span / (stepHeight * 3.4));
    const phase = t * Math.PI * 2 * primaryCycles;
    const harmonic = 0.76 * Math.sin(phase) + 0.24 * Math.sin(phase * 1.65 + 0.85);
    const x = Math.round((midX + halfAmp * harmonic) * 10) / 10;

    points.push({x, y});
  }

  return points;
}

/**
 * Converts waypoints into a smooth Catmull-Rom cubic Bezier SVG path string.
 */
export function catmullRomToSvgPath(points: SplinePoint[], tension = 0.5): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  const parts: string[] = [`M ${points[0].x} ${points[0].y}`];

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];

    const cp1x = Math.round((p1.x + ((p2.x - p0.x) / 6) * tension * 2) * 10) / 10;
    const cp1y = Math.round((p1.y + ((p2.y - p0.y) / 6) * tension * 2) * 10) / 10;
    const cp2x = Math.round((p2.x - ((p3.x - p1.x) / 6) * tension * 2) * 10) / 10;
    const cp2y = Math.round((p2.y - ((p3.y - p1.y) / 6) * tension * 2) * 10) / 10;

    parts.push(`C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`);
  }

  return parts.join(' ');
}

export function buildScrollSplinePath(width: number, height: number): string {
  return catmullRomToSvgPath(buildSplineWaypoints(width, height));
}

/**
 * Samples points linearly between precomputed lookup coordinates for O(1) scroll frames.
 */
export function interpolateSampledPoint(
  xs: Float32Array,
  ys: Float32Array,
  progress: number,
): SplinePoint {
  const count = xs.length;
  if (count === 0) return {x: 0, y: 0};
  if (count === 1 || progress <= 0) return {x: xs[0], y: ys[0]};
  if (progress >= 1) return {x: xs[count - 1], y: ys[count - 1]};

  const scaled = progress * (count - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const nextIdx = Math.min(idx + 1, count - 1);

  return {
    x: xs[idx] + (xs[nextIdx] - xs[idx]) * frac,
    y: ys[idx] + (ys[nextIdx] - ys[idx]) * frac,
  };
}
