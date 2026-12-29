import type {ReactNode} from 'react';
import {motion} from 'motion/react';
import {useMotionProfile} from '../../../hooks/useMotionProfile';
import {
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
  /** Optional desktop horizontal travel distance override (px). Auto-scaled via motion profile. */
  distance?: number;
  /** Subtle starting scale settled smoothly to 1. */
  scaleFrom?: number;
  /** Optional delay step between consecutive indices in seconds. */
  stepSec?: number;
  /** Optional upper cap on stagger delay in seconds. */
  maxDelaySec?: number;
  duration?: number;
  className?: string;
}

/**
 * Consistent alternating-direction scroll reveal (left -> right -> left -> right)
 * calibrated separately for large desktop, laptop/tablet, and mobile via MotionProfile.
 * Uses subtle opacity, position, scale, and low-end-gated blur transitions.
 */
export function AlternatingReveal({
  children,
  index,
  startWith = 'left',
  distance,
  scaleFrom,
  stepSec,
  maxDelaySec,
  duration,
  className = '',
}: AlternatingRevealProps) {
  const profile = useMotionProfile();
  const direction = getAlternatingDirection(index, startWith);

  if (profile.tier === 'reduced') {
    return (
      <div data-reveal-dir="none" className={className}>
        {children}
      </div>
    );
  }

  const resolvedDistance =
    typeof distance === 'number'
      ? profile.tier === 'mobile'
        ? Math.min(18, Math.round(distance * 0.6))
        : profile.tier === 'desktop-lg'
          ? Math.round(distance * 1.15)
          : distance
      : profile.altDistance;

  const resolvedScale = typeof scaleFrom === 'number' ? scaleFrom : profile.scaleFrom;
  const resolvedStep = typeof stepSec === 'number' ? stepSec : profile.altStep;
  const resolvedCap = typeof maxDelaySec === 'number' ? maxDelaySec : profile.altMaxDelay;
  const resolvedDuration =
    typeof duration === 'number' ? duration : profile.revealDuration + 0.06;

  const delay = getAlternatingRevealDelay(index, resolvedStep, resolvedCap);
  const startX = direction === 'left' ? -resolvedDistance : resolvedDistance;

  return (
    <motion.div
      data-reveal-dir={direction}
      initial={{
        opacity: 0,
        x: startX,
        y: profile.tier === 'mobile' ? 10 : 16,
        scale: resolvedScale,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: resolvedDuration,
        delay,
        ease: MOTION_EASE.editorial,
      }}
      className={`will-change-transform ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
