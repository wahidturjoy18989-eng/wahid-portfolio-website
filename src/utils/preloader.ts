export interface PreloaderPhases {
  totalMs: number;
  dotMs: number;
  lineDelayMs: number;
  lineMs: number;
  holdDelayMs: number;
  holdMs: number;
  shutterDelayMs: number;
  shutterMs: number;
  lineFadeMs: number;
  counterFadeDelayMs: number;
  counterFadeMs: number;
  heroRevealMs: number;
}

const REFERENCE_TOTAL_MS = 2250;

/**
 * Computes proportional phase timings in milliseconds from a single total duration.
 * Reference timings at 2250ms:
 *   0-500ms:   dot pops in
 *   500-1200ms: line expands horizontally (cubic-bezier(0.76, 0, 0.24, 1))
 *   1200-1400ms: subtle lime glow hold & counter fade-out
 *   1400-2250ms: split-shutter opens top & bottom halves
 */
export function buildPreloaderPhases(totalDurationMs: number): PreloaderPhases {
  const safeTotal = Math.max(800, Math.round(totalDurationMs));
  const scale = safeTotal / REFERENCE_TOTAL_MS;

  const dotMs = Math.round(500 * scale);
  const lineDelayMs = dotMs;
  const lineMs = Math.round(700 * scale);
  const holdDelayMs = lineDelayMs + lineMs;
  const holdMs = Math.round(200 * scale);
  const shutterDelayMs = holdDelayMs + holdMs;
  const shutterMs = Math.max(250, safeTotal - shutterDelayMs);
  const lineFadeMs = Math.round(shutterMs * 0.55);
  const counterFadeDelayMs = Math.max(
    lineDelayMs,
    shutterDelayMs - Math.round(160 * scale),
  );
  const counterFadeMs = Math.max(80, shutterDelayMs - counterFadeDelayMs);
  const heroRevealMs = shutterDelayMs + Math.round(shutterMs * 0.32);

  return {
    totalMs: safeTotal,
    dotMs,
    lineDelayMs,
    lineMs,
    holdDelayMs,
    holdMs,
    shutterDelayMs,
    shutterMs,
    lineFadeMs,
    counterFadeDelayMs,
    counterFadeMs,
    heroRevealMs,
  };
}

function sampleCubicBezier(t: number, p1: number, p2: number): number {
  const inv = 1 - t;
  return 3 * inv * inv * t * p1 + 3 * inv * t * t * p2 + t * t * t;
}

function sampleCubicBezierDerivative(t: number, p1: number, p2: number): number {
  const inv = 1 - t;
  return 3 * inv * inv * p1 + 6 * inv * t * (p2 - p1) + 3 * t * t * (1 - p2);
}

/**
 * Evaluates Y(x) for cubic-bezier(x1, y1, x2, y2) so JS counter ticks match CSS easing.
 */
export function evaluateCubicBezier(
  progressX: number,
  x1 = 0.76,
  y1 = 0,
  x2 = 0.24,
  y2 = 1,
): number {
  const x = Math.min(1, Math.max(0, progressX));
  if (x === 0 || x === 1) return x;

  let t = x;
  for (let i = 0; i < 6; i++) {
    const currentX = sampleCubicBezier(t, x1, x2) - x;
    const slope = sampleCubicBezierDerivative(t, x1, x2);
    if (Math.abs(slope) < 1e-6) break;
    t = Math.min(1, Math.max(0, t - currentX / slope));
  }

  // Binary refine for strict monotonicity accuracy
  let lo = 0;
  let hi = 1;
  if (Math.abs(sampleCubicBezier(t, x1, x2) - x) > 1e-4) {
    t = x;
    for (let i = 0; i < 12; i++) {
      const mid = (lo + hi) * 0.5;
      if (sampleCubicBezier(mid, x1, x2) < x) {
        lo = mid;
      } else {
        hi = mid;
      }
      t = mid;
    }
  }

  return Math.min(1, Math.max(0, sampleCubicBezier(t, y1, y2)));
}

export function formatPreloaderPercent(ratio: number): string {
  const clamped = Math.min(1, Math.max(0, ratio));
  const value = Math.round(clamped * 100);
  return value < 10 ? `0${value}` : String(value);
}

export function hasPlayedPreloaderSession(key: string): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

export function markPreloaderSessionPlayed(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(key, '1');
  } catch {
    // Ignore storage quota / privacy mode restrictions cleanly.
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
