import {useRef, type ReactNode} from 'react';
import {motion, useReducedMotion, useScroll, useSpring} from 'motion/react';
import {MOTION_SPRING} from '../../../utils/motionTokens';

export interface ProcessScrollTrackProps {
  children: ReactNode;
  className?: string;
}

/**
 * Continuous scroll-driven vertical lime energy rail accompanying the 01 -> 05 Process steps.
 */
export function ProcessScrollTrack({
  children,
  className = '',
}: ProcessScrollTrackProps) {
  const listRef = useRef<HTMLOListElement | null>(null);
  const prefersReduced = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: listRef,
    offset: ['start 76%', 'end 68%'],
  });

  const smoothScaleY = useSpring(scrollYProgress, MOTION_SPRING.progress);

  return (
    <ol ref={listRef} className={`relative ${className}`.trim()}>
      {/* Subtle full-height base track aligned directly behind the square 44px step nodes */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[1.3125rem] top-11 bottom-11 w-[2px] bg-[var(--border)]"
      />

      {/* Scroll-drawn neon lime progress fill */}
      <motion.span
        aria-hidden="true"
        style={
          prefersReduced
            ? {scaleY: 1, transformOrigin: 'top center'}
            : {scaleY: smoothScaleY, transformOrigin: 'top center'}
        }
        className="pointer-events-none absolute left-[1.3125rem] top-11 bottom-11 w-[2.5px] bg-[var(--accent)] will-change-transform"
      />

      {children}
    </ol>
  );
}
