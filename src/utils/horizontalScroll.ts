/**
 * Pure math helpers for the pinned horizontal showcase scroll experience.
 * Zero DOM dependencies so every curve, clamp, and index mapping is unit-tested via node:test.
 */

export interface HorizontalPanelDepth {
  /** Subtle scale for entering/leaving panels (0.93 -> 1.0 -> 0.93). */
  scale: number;
  /** Subtle opacity falloff for off-center panels (0.62 -> 1.0 -> 0.62). */
  opacity: number;
  /** Gentle horizontal parallax offset (%) applied to inner media frame. */
  mediaParallaxPercent: number;
  /** 0 = centered focus, 1 = fully off-center. */
  distanceFromCenter: number;
}

/**
 * Clamps a numeric value to the inclusive [min, max] range.
 */
function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

/**
 * Computes the horizontal translate distance required so the final panel
 * aligns cleanly inside the visible showcase viewport without overshooting.
 */
export function computeHorizontalTrackDistance(
  trackScrollWidth: number,
  viewportWidth: number,
): number {
  if (!Number.isFinite(trackScrollWidth) || !Number.isFinite(viewportWidth)) {
    return 0;
  }
  return Math.max(0, Math.round(trackScrollWidth - viewportWidth));
}

/**
 * Computes the vertical scroll distance allocated to a pinned horizontal sequence.
 * Slightly pacing above 1:1 makes each card linger comfortably under mouse wheel & trackpad.
 */
export function computeHorizontalPinScrollDistance(
  trackDistance: number,
  paceMultiplier = 1.15,
  minDistance = 420,
): number {
  if (!Number.isFinite(trackDistance) || trackDistance <= 0) {
    return 0;
  }
  const safePace = Math.max(1, paceMultiplier);
  return Math.round(Math.max(minDistance, trackDistance * safePace));
}

/**
 * Maps normalized scroll progress [0, 1] to the active panel index [0, panelCount - 1].
 */
export function computeHorizontalActiveIndex(
  progress: number,
  panelCount: number,
): number {
  const safeCount = Math.max(1, Math.floor(panelCount));
  if (safeCount === 1) return 0;

  const p = clamp(progress, 0, 1);
  return Math.min(safeCount - 1, Math.round(p * (safeCount - 1)));
}

/**
 * Computes the target normalized progress [0, 1] that centers panel `index`.
 */
export function computePanelTargetProgress(
  index: number,
  panelCount: number,
): number {
  const safeCount = Math.max(1, Math.floor(panelCount));
  if (safeCount === 1) return 0;

  const safeIndex = clamp(Math.floor(index), 0, safeCount - 1);
  return Number((safeIndex / (safeCount - 1)).toFixed(4));
}

export type ShowcaseInteractionMode = 'pinned' | 'touch' | 'static';

/**
 * Selects the showcase interaction mode for the current environment.
 * - Reduced motion -> static accessible stack.
 * - All standard viewports (mobile, tablet, desktop) -> vertical scroll-driven pinned horizontal showcase.
 */
export function resolveShowcaseMode(
  _viewportWidth: number,
  prefersReducedMotion: boolean,
): ShowcaseInteractionMode {
  if (prefersReducedMotion) return 'static';
  return 'pinned';
}

/**
 * Computes subtle depth scale, opacity, and inner media horizontal parallax
 * from a panel's normalized distance relative to the viewport center [-1..1+].
 *
 * - Centered panel (offset = 0) -> scale 1, opacity 1, parallax 0%.
 * - Entering panel (offset > 0) -> slightly scaled down, softened, media shifts slightly right.
 * - Exiting panel (offset < 0) -> slightly scaled down, softened, media shifts slightly left.
 */
export function computePanelDepthState(
  normalizedOffset: number,
  maxParallaxPercent = 5,
): HorizontalPanelDepth {
  const signedOffset = clamp(normalizedOffset, -1.5, 1.5);
  const absOffset = clamp(Math.abs(signedOffset), 0, 1);
  // Smooth ease-out falloff so active card glides softly to full crispness
  const eased = absOffset * absOffset * (3 - 2 * absOffset);

  const scale = Number((1 - eased * 0.04).toFixed(4));
  const opacity = Number((1 - eased * 0.18).toFixed(4));
  const mediaParallaxPercent = Number(
    (clamp(signedOffset, -1, 1) * maxParallaxPercent).toFixed(2),
  );

  return {
    scale,
    opacity,
    mediaParallaxPercent,
    distanceFromCenter: Number(absOffset.toFixed(4)),
  };
}
