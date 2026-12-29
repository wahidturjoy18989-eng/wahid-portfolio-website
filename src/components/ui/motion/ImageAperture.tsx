import {useRef, type ReactNode} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {
  MOTION_DURATION,
  MOTION_EASE,
  VIEWPORT_CONFIG,
} from '../../../utils/motionTokens';

export interface ImageApertureProps {
  children: ReactNode;
  className?: string;
  /** Inner parallax travel distance in pixels across the scroll viewport. */
  parallaxRange?: number;
  /** Sync immediate reveal with hero preloader instead of scroll viewport. */
  immediate?: boolean;
  ready?: boolean;
  delay?: number;
  /** Direction of the clip-path shutter opening. */
  revealFrom?: 'bottom' | 'left';
}

/**
 * Cinematic image reveal (clip-path shutter wipe + gentle scale settle)
 * paired with smooth GPU-accelerated scroll-linked vertical parallax.
 */
export function ImageAperture({
  children,
  className = '',
  parallaxRange = 24,
  immediate = false,
  ready = true,
  delay = 0.08,
  revealFrom = 'bottom',
}: ImageApertureProps) {
  const prefersReduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement | null>(null);

  const {scrollYProgress} = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-parallaxRange / 2, parallaxRange / 2],
  );

  const hiddenClip =
    revealFrom === 'left'
      ? 'inset(0% 100% 0% 0%)'
      : 'inset(16% 0% 0% 0%)';
  const visibleClip = 'inset(0% 0% 0% 0%)';

  if (prefersReduced) {
    return <div className={`relative overflow-hidden ${className}`.trim()}>{children}</div>;
  }

  return (
    <motion.div
      ref={frameRef}
      className={`relative overflow-hidden ${className}`.trim()}
      initial={{clipPath: hiddenClip, opacity: 0.45}}
      animate={
        immediate
          ? ready
            ? {clipPath: visibleClip, opacity: 1}
            : {clipPath: hiddenClip, opacity: 0.45}
          : undefined
      }
      whileInView={immediate ? undefined : {clipPath: visibleClip, opacity: 1}}
      viewport={immediate ? undefined : VIEWPORT_CONFIG}
      transition={{
        duration: MOTION_DURATION.imageWipe,
        delay,
        ease: MOTION_EASE.editorial,
      }}
    >
      <motion.div
        style={{y}}
        className="w-full h-full will-change-transform scale-[1.06]"
        initial={{scale: 1.12}}
        animate={
          immediate
            ? ready
              ? {scale: 1.06}
              : {scale: 1.12}
            : undefined
        }
        whileInView={immediate ? undefined : {scale: 1.06}}
        viewport={immediate ? undefined : VIEWPORT_CONFIG}
        transition={{
          duration: MOTION_DURATION.imageWipe + 0.16,
          delay,
          ease: MOTION_EASE.editorial,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
