import type {ReactNode} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {
  ARCADE_REVEAL_STAGGER_MS,
  MOTION_DURATION,
  MOTION_EASE,
  VIEWPORT_CONFIG,
} from '../../utils/motionTokens';

export type RevealDirection = 'up' | 'left' | 'right' | 'scale';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  staggerIndex?: number;
  className?: string;
  immediate?: boolean;
  ready?: boolean;
  direction?: RevealDirection;
  distance?: number;
  duration?: number;
}

function getInitialOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case 'left':
      return {opacity: 0, x: -distance, y: 0, scale: 1};
    case 'right':
      return {opacity: 0, x: distance, y: 0, scale: 1};
    case 'scale':
      return {opacity: 0, x: 0, y: Math.round(distance * 0.45), scale: 0.96};
    case 'up':
    default:
      return {opacity: 0, x: 0, y: distance, scale: 1};
  }
}

export function Reveal({
  children,
  delay,
  staggerIndex,
  className = '',
  immediate = false,
  ready = true,
  direction = 'up',
  distance = 22,
  duration = MOTION_DURATION.reveal,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const delaySec =
    typeof delay === 'number'
      ? delay
      : typeof staggerIndex === 'number'
        ? (staggerIndex * ARCADE_REVEAL_STAGGER_MS) / 1000
        : 0;

  const hidden = getInitialOffset(direction, distance);
  const shown = {opacity: 1, x: 0, y: 0, scale: 1};

  return (
    <motion.div
      initial={hidden}
      animate={immediate ? (ready ? shown : hidden) : undefined}
      whileInView={immediate ? undefined : shown}
      viewport={immediate ? undefined : VIEWPORT_CONFIG}
      transition={{
        duration,
        delay: delaySec,
        ease: MOTION_EASE.editorial,
      }}
      className={`will-change-transform ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface SectionDividerProps {
  text?: string;
  className?: string;
}

export function SectionDivider({
  text = 'WEBCRAFT AFRICA · FREELANCE WEB DEVELOPER · BANGLADESH · CLEAN CODE · FAST DELIVERY',
  className = '',
}: SectionDividerProps) {
  const repeated = `${text}  ///  ${text}  ///`;

  return (
    <div
      aria-hidden="true"
      className={`arcade-marquee-band ${className}`.trim()}
    >
      <div className="arcade-marquee-track">
        <span className="pr-8">{repeated}</span>
        <span className="pr-8">{repeated}</span>
      </div>
    </div>
  );
}
