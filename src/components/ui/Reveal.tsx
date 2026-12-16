import {useEffect, useRef, useState, type ReactNode} from 'react';
import {
  ARCADE_OBSERVER_OPTIONS,
  ARCADE_REVEAL_STAGGER_MS,
} from '../../utils/motionTokens';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  staggerIndex?: number;
  className?: string;
  immediate?: boolean;
  ready?: boolean;
}

export function Reveal({
  children,
  delay,
  staggerIndex,
  className = '',
  immediate = false,
  ready = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => immediate && ready);

  useEffect(() => {
    if (immediate) {
      if (ready) {
        setVisible(true);
      }
      return;
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      }
    }, ARCADE_OBSERVER_OPTIONS);

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, ready]);

  const delayMs =
    typeof staggerIndex === 'number'
      ? staggerIndex * ARCADE_REVEAL_STAGGER_MS
      : typeof delay === 'number'
        ? Math.round(delay * 1000)
        : 0;

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? {transitionDelay: `${delayMs}ms`} : undefined}
      className={`arcade-reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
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
        <span className="pr-6">{repeated}</span>
        <span className="pr-6">{repeated}</span>
      </div>
    </div>
  );
}
