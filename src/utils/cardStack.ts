/**
 * Pure math helpers for responsive Sticky Scroll Card Stacking.
 * Zero DOM dependencies so every curve and offset is unit-tested via node:test.
 */

export interface StickyOffsetOptions {
  /** Top sticky offset for card 0 (clearing the sticky site header). */
  baseTopPx?: number;
  /** Vertical peek gap between each pinned stacked card header. */
  stepPx?: number;
  /** Cap on total additional fan offset so tall stacks remain comfortably visible. */
  maxStackOffsetPx?: number;
}

/**
 * Computes the sticky `top` pixel offset for a card at `index` inside a stack.
 */
export function computeStickyTopPx(
  index: number,
  options: StickyOffsetOptions = {},
): number {
  const safeIndex = Math.max(0, Math.floor(index));
  const baseTop = options.baseTopPx ?? 96;
  const step = Math.max(0, options.stepPx ?? 16);
  const maxOffset = Math.max(0, options.maxStackOffsetPx ?? 96);

  return Math.round(baseTop + Math.min(safeIndex * step, maxOffset));
}

export interface StackDepthState {
  scale: number;
  overlayOpacity: number;
  translateY: number;
}

/**
 * Computes the progressive target depth state (scale, subtle dim veil, gentle lift)
 * for a pinned card at `index` as subsequent cards stack above it.
 *
 * - Active top card (index === total - 1) never shrinks under anything.
 * - Each buried card smoothly recedes using a bounded scale floor so typography stays legible.
 */
export function computeStackDepthTarget(
  index: number,
  total: number,
  scaleStep = 0.032,
  minScale = 0.88,
): StackDepthState {
  if (total <= 1 || index >= total - 1) {
    return {scale: 1, overlayOpacity: 0, translateY: 0};
  }

  const cardsAbove = Math.max(0, total - 1 - index);
  const scale = Number(Math.max(minScale, 1 - cardsAbove * scaleStep).toFixed(4));
  const overlayOpacity = Number(Math.min(0.28, cardsAbove * 0.055).toFixed(3));
  const translateY = Math.round(Math.min(18, cardsAbove * 3));

  return {scale, overlayOpacity, translateY};
}

/**
 * Returns the normalized [start, end] scroll segment during which card `index`
 * recedes behind the cards stacked after it.
 */
export function getStackRecedeRange(
  index: number,
  total: number,
): [number, number] {
  if (total <= 1 || index >= total - 1) {
    return [1, 1];
  }

  const safeIndex = Math.max(0, Math.min(total - 2, index));
  const start = Number((safeIndex / Math.max(1, total - 1)).toFixed(4));
  return [start, 1];
}
