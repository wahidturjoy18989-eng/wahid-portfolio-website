/**
 * Unified Motion Design System Tokens & Pure Math Helpers
 * Brand identity: #0A0A0C dark, #E6FF00 lime accent, sharp editorial cadence.
 */

export const ARCADE_REVEAL_STAGGER_MS = 110;
export const ARCADE_REVEAL_DURATION_MS = 880;
export const ARCADE_OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0.14,
  rootMargin: '0px 0px -48px 0px',
};

/** Signature easing curves */
export const MOTION_EASE = {
  /** Calm, long-tail editorial deceleration that glides smoothly to rest with zero bounce */
  editorial: [0.19, 1, 0.22, 1] as const,
  /** Poised symmetric shutter glide matching the preloader sequence */
  shutter: [0.76, 0, 0.24, 1] as const,
  /** Smooth weighted settle for micro-interactions */
  tactile: [0.25, 1, 0.5, 1] as const,
} as const;

/** Shared Framer Motion spring configs — calm, weighted, zero overshoot */
export const MOTION_SPRING = {
  magnetic: {stiffness: 190, damping: 28, mass: 0.85},
  tilt: {stiffness: 145, damping: 28, mass: 0.9},
  progress: {stiffness: 95, damping: 30, mass: 0.9, restDelta: 0.0005},
  navPill: {stiffness: 220, damping: 32, mass: 0.9},
  stack: {stiffness: 110, damping: 28, mass: 0.9},
} as const;

/** Standard durations in seconds for motion/react */
export const MOTION_DURATION = {
  char: 0.76,
  word: 0.86,
  reveal: 0.94,
  imageWipe: 1.12,
  lineDraw: 1.08,
  navPulse: 0.72,
} as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some' as const,
  margin: '0px 0px -24px 0px',
} as const;

export interface MagneticOffset {
  x: number;
  y: number;
}

/**
 * Computes bounded magnetic offset for cursor attraction on buttons/icons.
 * Returns {0, 0} for degenerate element dimensions.
 */
export function computeMagneticOffset(
  pointerX: number,
  pointerY: number,
  rect: {left: number; top: number; width: number; height: number},
  maxOffset = 8,
): MagneticOffset {
  if (rect.width <= 0 || rect.height <= 0 || maxOffset <= 0) {
    return {x: 0, y: 0};
  }

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const normX = Math.max(-1, Math.min(1, (pointerX - centerX) / (rect.width / 2)));
  const normY = Math.max(-1, Math.min(1, (pointerY - centerY) / (rect.height / 2)));

  return {
    x: Number((normX * maxOffset).toFixed(2)),
    y: Number((normY * maxOffset).toFixed(2)),
  };
}

export interface TiltState {
  rotateX: number;
  rotateY: number;
  spotX: number;
  spotY: number;
}

/**
 * Computes clamped 3D perspective tilt angles and normalized radial spotlight % coordinates.
 */
export function computeTiltAngles(
  pointerX: number,
  pointerY: number,
  rect: {left: number; top: number; width: number; height: number},
  maxDeg = 5,
): TiltState {
  if (rect.width <= 0 || rect.height <= 0 || maxDeg <= 0) {
    return {rotateX: 0, rotateY: 0, spotX: 50, spotY: 50};
  }

  const relX = Math.max(0, Math.min(1, (pointerX - rect.left) / rect.width));
  const relY = Math.max(0, Math.min(1, (pointerY - rect.top) / rect.height));

  // Cursor at top -> tilt top edge back (positive rotateX)
  // Cursor at right -> tilt right edge back (positive rotateY)
  const rotateY = Number(((relX - 0.5) * 2 * maxDeg).toFixed(2));
  const rotateX = Number(((0.5 - relY) * 2 * maxDeg).toFixed(2));

  return {
    rotateX,
    rotateY,
    spotX: Math.round(relX * 100),
    spotY: Math.round(relY * 100),
  };
}

/**
 * Splits text into displayable word tokens while stripping redundant outer whitespace.
 */
export function splitIntoWords(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  return trimmed.split(/\s+/);
}

/**
 * Splits a single word or short phrase into Unicode-safe characters.
 */
export function splitWordIntoChars(word: string): string[] {
  if (!word) return [];
  return Array.from(word);
}

/**
 * Determines which section id is currently active based on viewport anchor position.
 */
export function resolveActiveSectionId(
  sections: Array<{id: string; top: number; bottom: number}>,
  anchorY: number,
): string | null {
  if (sections.length === 0) return null;

  // Prefer the section whose bounds contain the anchor line
  for (const section of sections) {
    if (section.top <= anchorY && section.bottom > anchorY) {
      return section.id;
    }
  }

  // Fallback: last section whose top passed the anchor line
  let lastPassed: string | null = null;
  for (const section of sections) {
    if (section.top <= anchorY) {
      lastPassed = section.id;
    }
  }

  return lastPassed;
}

export type AlternatingDirection = 'left' | 'right';

/**
 * Resolves alternating horizontal entrance direction (left -> right -> left -> right)
 * for cards, info tiles, and feature blocks across sections.
 */
export function getAlternatingDirection(
  index: number,
  startWith: AlternatingDirection = 'left',
): AlternatingDirection {
  const safeIndex = Math.max(0, Math.floor(index));
  const isEven = safeIndex % 2 === 0;
  if (startWith === 'right') {
    return isEven ? 'right' : 'left';
  }
  return isEven ? 'left' : 'right';
}

/**
 * Computes subtle staggered entrance delay (in seconds) with a gentle row cap
 * so long card grids feel rhythmic without delaying lower items.
 */
export function getAlternatingRevealDelay(
  index: number,
  stepSec = 0.11,
  maxDelaySec = 0.52,
): number {
  const safeIndex = Math.max(0, Math.floor(index));
  const safeStep = Math.max(0, stepSec);
  return Number(Math.min(maxDelaySec, safeIndex * safeStep).toFixed(3));
}

