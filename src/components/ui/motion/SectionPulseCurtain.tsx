import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {MOTION_DURATION, MOTION_EASE} from '../../../utils/motionTokens';

export interface SectionPulseCurtainProps {
  /** Monotonically incremented token each time the user clicks an in-page section link. */
  pulseKey: number;
}

/**
 * Refined, non-blocking top lime laser sweep + ambient vignette pulse triggered on
 * internal section navigation, delivering crisp page-transition feel with zero scroll-jacking.
 */
export function SectionPulseCurtain({pulseKey}: SectionPulseCurtainProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced || pulseKey === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={pulseKey}
          className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)] origin-left will-change-transform"
          initial={{scaleX: 0, opacity: 1}}
          animate={{scaleX: [0, 1, 1], opacity: [1, 1, 0]}}
          exit={{opacity: 0}}
          transition={{
            duration: MOTION_DURATION.navPulse + 0.18,
            times: [0, 0.58, 1],
            ease: MOTION_EASE.shutter,
          }}
        />
      </AnimatePresence>
    </div>
  );
}
