import type {ReactNode} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {
  MOTION_DURATION,
  MOTION_EASE,
  VIEWPORT_CONFIG,
  getAlternatingDirection,
  getAlternatingRevealDelay,
  type AlternatingDirection,
} from '../../../utils/motionTokens';

export interface AlternatingRevealProps {
  children: ReactNode;
  /** Zero-based card/item index controlling left -> right -> left -> right cadence. */
  index: number;
  /** Starting direction for index 0 (defaults to 'left'). */
  startWith?: AlternatingDirection;
  /** Horizontal travel distance in px (subtle by default to feel cinematic, never jerky). */
  distance?: number;
  /** Subtle starting scale settled smoothly to 1. */
  scaleFrom?: number;
  /** Delay step between consecutive indices in seconds. */
  stepSec?: number;
  /** Upper cap on stagger delay in seconds so tall lists never lag. */
  maxDelaySec?: number;
  duration?: number;
  className?: string;
}

/**
 * Consistent alternating-direction scroll reveal (left -> right -> left -> right)
 * with subtle scale, vertical settle, and opacity easing.
 * Respects `prefers-reduced-motion` and uses `amount: 'some'` so items never stall invisible.
 */
export function AlternatingReveal({
  children,
  index,
  startWith = 'left',
  distance = 26,
  scaleFrom = 0.965,
  stepSec = 0.075,
  maxDelaySec = 0.32,
  duration = MOTION_DURATION.reveal + 0.06,
  className = '',
}: AlternatingRevealProps) {
  const prefersReduced = useReducedMotion();
  const direction = getAlternatingDirection(index, startWith);
  const delay = getAlternatingRevealDelay(index, stepSec, maxDelaySec);

  if (prefersReduced) {
    return (
      <div data-reveal-dir="none" className={className}>
        {children}
      </div>
    );
  }

  const startX = direction === 'left' ? -distance : distance;

  return (
    <motion.div
      data-reveal-dir={direction}
      initial={{
        opacity: 0,
        x: startX,
        y: 10,
        scale: scaleFrom,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration,
        delay,
        ease: MOTION_EASE.editorial,
      }}
      className={`will-change-transform ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
