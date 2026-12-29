import {useRef, type PointerEvent, type ReactNode} from 'react';
import {motion, useMotionValue, useSpring} from 'motion/react';
import {useMotionProfile} from '../../../hooks/useMotionProfile';
import {MOTION_SPRING, computeTiltAngles} from '../../../utils/motionTokens';

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum 3D tilt angle in degrees (kept subtle for sharp-edged editorial readability). */
  maxDeg?: number;
  /** Show subtle lime radial sheen tracking pointer position. */
  showSheen?: boolean;
  /** Surface context tunes sheen opacity cleanly. */
  surface?: 'dark' | 'light';
}

/**
 * Physical 3D perspective tilt wrapper powered by Framer Motion springs and CSS custom properties
 * so moving the cursor never triggers React re-renders. Disabled automatically on touch, mobile & reduced motion.
 */
export function TiltCard({
  children,
  className = '',
  maxDeg = 4,
  showSheen = true,
  surface = 'dark',
}: TiltCardProps) {
  const profile = useMotionProfile();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, MOTION_SPRING.tilt);
  const rotateY = useSpring(rawRotateY, MOTION_SPRING.tilt);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!profile.enablePointerFX || event.pointerType === 'touch') return;
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const state = computeTiltAngles(event.clientX, event.clientY, rect, maxDeg);
    rawRotateX.set(state.rotateX);
    rawRotateY.set(state.rotateY);
    node.style.setProperty('--tilt-x', `${state.spotX}%`);
    node.style.setProperty('--tilt-y', `${state.spotY}%`);
    node.style.setProperty('--tilt-sheen', '1');
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    const node = containerRef.current;
    if (node) {
      node.style.setProperty('--tilt-sheen', '0');
    }
  };

  if (!profile.enablePointerFX) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-surface={surface}
      className={`tilt-card-perspective ${className}`.trim()}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="tilt-card-inner relative h-full will-change-transform"
      >
        {children}
        {showSheen ? (
          <span aria-hidden="true" className="tilt-card-sheen" />
        ) : null}
      </motion.div>
    </div>
  );
}
