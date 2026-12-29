import {useRef, type PointerEvent, type ReactNode} from 'react';
import {motion, useMotionValue, useSpring} from 'motion/react';
import {useMotionProfile} from '../../../hooks/useMotionProfile';
import {MOTION_SPRING, computeMagneticOffset} from '../../../utils/motionTokens';

export interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
  /** Maximum pixel travel toward cursor along each axis. */
  strength?: number;
}

/**
 * Tactile cursor-magnetic pull using motion values & springs (zero React re-renders).
 * Automatically inert on touch devices, compact mobile viewports, and prefers-reduced-motion.
 */
export function MagneticWrap({
  children,
  className = '',
  strength = 7,
}: MagneticWrapProps) {
  const profile = useMotionProfile();
  const ref = useRef<HTMLDivElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MOTION_SPRING.magnetic);
  const y = useSpring(rawY, MOTION_SPRING.magnetic);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!profile.enablePointerFX || event.pointerType === 'touch') return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const next = computeMagneticOffset(event.clientX, event.clientY, rect, strength);
    rawX.set(next.x);
    rawY.set(next.y);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (!profile.enablePointerFX) {
    return <div className={`inline-block ${className}`.trim()}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{x, y}}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`magnetic-wrap inline-block will-change-transform ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
