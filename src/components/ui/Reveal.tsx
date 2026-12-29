import {useEffect, useRef, useState, type ReactNode} from 'react';
import {motion} from 'motion/react';
import {useMotionProfile} from '../../hooks/useMotionProfile';
import {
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
  /** Opt out of subtle entrance blur (e.g. for dense UI chrome or crisp text labels). */
  disableBlur?: boolean;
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
  distance,
  duration,
}: RevealProps) {
  const profile = useMotionProfile();

  if (profile.tier === 'reduced') {
    return <div className={className}>{children}</div>;
  }

  // Scale caller-supplied distance subtly on mobile so narrow layouts feel composed, not jumpy
  const resolvedDistance =
    typeof distance === 'number'
      ? profile.tier === 'mobile'
        ? Math.min(distance, Math.round(distance * 0.72))
        : distance
      : profile.revealDistance;

  const resolvedDuration =
    typeof duration === 'number' ? duration : profile.revealDuration;

  const delaySec =
    typeof delay === 'number'
      ? delay
      : typeof staggerIndex === 'number'
        ? Number((staggerIndex * profile.altStep).toFixed(3))
        : 0;

  const hidden = getInitialOffset(direction, resolvedDistance);
  const shown = {opacity: 1, x: 0, y: 0, scale: 1};

  return (
    <motion.div
      initial={hidden}
      animate={immediate ? (ready ? shown : hidden) : undefined}
      whileInView={immediate ? undefined : shown}
      viewport={immediate ? undefined : VIEWPORT_CONFIG}
      transition={{
        duration: resolvedDuration,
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
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      {rootMargin: '80px 0px'},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-inview={inView ? 'true' : 'false'}
      className={`arcade-marquee-band ${className}`.trim()}
    >
      <div className="arcade-marquee-track">
        <span className="pr-8">{repeated}</span>
        <span className="pr-8">{repeated}</span>
      </div>
    </div>
  );
}
