import {Fragment, useRef} from 'react';
import {motion, useInView} from 'motion/react';
import {useMotionProfile} from '../../../hooks/useMotionProfile';
import {
  MOTION_EASE,
  splitIntoWords,
  splitWordIntoChars,
} from '../../../utils/motionTokens';

export interface SplitWordsProps {
  text: string;
  className?: string;
  /** Render immediately controlled by `ready` (used for above-the-fold hero text synced with preloader). */
  immediate?: boolean;
  ready?: boolean;
  delay?: number;
  stagger?: number;
  duration?: number;
}

/**
 * Masked word-by-word vertical reveal driven by a single parent `useInView` observer
 * on the unclipped wrapper so words never get stuck invisible during fast scrolls or anchor jumps.
 * Calibrates timing & rhythm smoothly across desktop, laptop, and mobile.
 */
export function SplitWords({
  text,
  className = '',
  immediate = false,
  ready = true,
  delay = 0,
  stagger,
  duration,
}: SplitWordsProps) {
  const profile = useMotionProfile();
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(rootRef, {once: true, amount: 'some'});
  const words = splitIntoWords(text);

  if (profile.tier === 'reduced' || words.length === 0) {
    return <span className={className}>{text}</span>;
  }

  const isVisible = immediate ? ready : inView;
  const resolvedStagger = typeof stagger === 'number' ? stagger : profile.wordStagger;
  const resolvedDuration = typeof duration === 'number' ? duration : profile.wordDuration;

  return (
    <span ref={rootRef} className={className} aria-label={text}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-top pb-[0.14em] -mb-[0.14em]"
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={{y: '112%', opacity: 0}}
              animate={
                isVisible
                  ? {y: '0%', opacity: 1}
                  : {y: '112%', opacity: 0}
              }
              transition={{
                duration: resolvedDuration,
                delay: delay + index * resolvedStagger,
                ease: MOTION_EASE.editorial,
              }}
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
}

export interface SplitCharsProps {
  text: string;
  className?: string;
  immediate?: boolean;
  ready?: boolean;
  delay?: number;
  stagger?: number;
  duration?: number;
}

/**
 * Character-by-character kinetic baseline reveal driven by a single parent `useInView` observer
 * on the unclipped wrapper so glyphs always fire synchronously and glide calmly into place.
 */
export function SplitChars({
  text,
  className = '',
  immediate = false,
  ready = true,
  delay = 0,
  stagger,
  duration,
}: SplitCharsProps) {
  const profile = useMotionProfile();
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(rootRef, {once: true, amount: 'some'});
  const chars = splitWordIntoChars(text);

  if (profile.tier === 'reduced' || chars.length === 0) {
    return <span className={className}>{text}</span>;
  }

  const isVisible = immediate ? ready : inView;
  const resolvedStagger = typeof stagger === 'number' ? stagger : profile.charStagger;
  const resolvedDuration = typeof duration === 'number' ? duration : profile.charDuration;

  return (
    <span
      ref={rootRef}
      className={`inline-block whitespace-nowrap ${className}`.trim()}
      aria-label={text}
    >
      {chars.map((char, index) => (
        <span
          key={`${char}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-top pb-[0.16em] -mb-[0.16em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{y: '115%', opacity: 0, rotate: profile.tier === 'mobile' ? 1.5 : 2.5}}
            animate={
              isVisible
                ? {y: '0%', opacity: 1, rotate: 0}
                : {y: '115%', opacity: 0, rotate: profile.tier === 'mobile' ? 1.5 : 2.5}
            }
            transition={{
              duration: resolvedDuration,
              delay: delay + index * resolvedStagger,
              ease: MOTION_EASE.editorial,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
