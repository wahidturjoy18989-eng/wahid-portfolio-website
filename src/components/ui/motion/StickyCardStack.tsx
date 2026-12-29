import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
} from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {useMotionProfile} from '../../../hooks/useMotionProfile';
import {
  computeStackDepthTarget,
  computeStickyTopPx,
  getStackRecedeRange,
} from '../../../utils/cardStack';
import {MOTION_SPRING} from '../../../utils/motionTokens';

export interface StickyStackOffsets {
  baseTopPx: number;
  stepPx: number;
  maxStackOffsetPx: number;
}

interface StickyCardStackContextValue {
  scrollYProgress: MotionValue<number>;
  total: number;
  offsets: StickyStackOffsets;
  tone: 'dark' | 'light';
  isMobile: boolean;
}

const StickyCardStackContext = createContext<StickyCardStackContextValue | null>(null);

export interface StickyCardStackProps {
  children: ReactNode;
  /** Total number of cards inside this stack (used for depth & timing math). */
  total: number;
  /** Visual surface polarity for the subtle buried-card dim veil. */
  tone?: 'dark' | 'light';
  /** Desktop sticky offset tuning (>= 768px). */
  desktopOffsets?: StickyStackOffsets;
  /** Mobile sticky offset tuning (< 768px). */
  mobileOffsets?: StickyStackOffsets;
  className?: string;
}

const DEFAULT_DESKTOP_OFFSETS: StickyStackOffsets = {
  baseTopPx: 88,
  stepPx: 36,
  maxStackOffsetPx: 180,
};

const DEFAULT_MOBILE_OFFSETS: StickyStackOffsets = {
  baseTopPx: 74,
  stepPx: 14,
  maxStackOffsetPx: 70,
};

/**
 * Progressive Sticky Scroll Card Stack container.
 * Uses native CSS `position: sticky` paired with spring-damped Framer Motion `useScroll` / `useTransform`
 * for zero scroll-jacking, silky weighted depth scaling, and clean release after the final card.
 *
 * IMPORTANT: No ancestor of this component may use `overflow: hidden` (use `overflow-x: clip` instead).
 */
export function StickyCardStack({
  children,
  total,
  tone = 'dark',
  desktopOffsets = DEFAULT_DESKTOP_OFFSETS,
  mobileOffsets = DEFAULT_MOBILE_OFFSETS,
  className = '',
}: StickyCardStackProps) {
  const profile = useMotionProfile();
  const stackRef = useRef<HTMLDivElement | null>(null);

  const {scrollYProgress} = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  // Gentle spring damping eliminates abrupt wheel-tick stepping while preserving responsiveness
  const smoothProgress = useSpring(scrollYProgress, MOTION_SPRING.stack);

  if (profile.tier === 'reduced') {
    return (
      <div
        data-sticky-stack={tone}
        data-reduced-motion="true"
        className={`flex flex-col gap-6 sm:gap-8 ${className}`.trim()}
      >
        {children}
      </div>
    );
  }

  const isMobile = profile.tier === 'mobile';
  const offsets = isMobile ? mobileOffsets : desktopOffsets;

  return (
    <StickyCardStackContext.Provider
      value={{
        scrollYProgress: smoothProgress,
        total,
        offsets,
        tone,
        isMobile,
      }}
    >
      <div
        ref={stackRef}
        data-sticky-stack={tone}
        className={`relative ${className}`.trim()}
      >
        {children}
      </div>
    </StickyCardStackContext.Provider>
  );
}

export interface StickyStackCardProps {
  children: ReactNode;
  /** Zero-based card index inside the parent StickyCardStack. */
  index: number;
  /** Non-sticky scroll runway height class placed before cards after index 0 (ignored on index 0). */
  spacerClassName?: string;
  className?: string;
}

/**
 * Individual card slot inside a `StickyCardStack`.
 * Pins at a responsive sticky offset, then smoothly scales and dims as newer cards stack over it.
 */
export function StickyStackCard({
  children,
  index,
  spacerClassName = 'h-14 sm:h-24 md:h-28',
  className = '',
}: StickyStackCardProps) {
  const context = useContext(StickyCardStackContext);
  const profile = useMotionProfile();

  if (profile.tier === 'reduced' || !context) {
    return (
      <div data-stack-card={index} className={className}>
        {children}
      </div>
    );
  }

  return (
    <StickyStackCardAnimated
      index={index}
      spacerClassName={spacerClassName}
      className={className}
      context={context}
    >
      {children}
    </StickyStackCardAnimated>
  );
}

interface StickyStackCardAnimatedProps {
  children: ReactNode;
  index: number;
  spacerClassName: string;
  className: string;
  context: StickyCardStackContextValue;
}

function StickyStackCardAnimated({
  children,
  index,
  spacerClassName,
  className,
  context,
}: StickyStackCardAnimatedProps) {
  const {scrollYProgress, total, offsets, tone, isMobile} = context;
  const isLast = index >= total - 1;

  const stickyTopPx = computeStickyTopPx(index, offsets);
  const scaleStep = tone === 'light' ? 0.03 : isMobile ? 0.016 : 0.024;
  const minScale = isMobile ? 0.92 : 0.88;
  const depthTarget = computeStackDepthTarget(index, total, scaleStep, minScale);
  const range = getStackRecedeRange(index, total);
  const targetVeilOpacity =
    tone === 'light'
      ? depthTarget.overlayOpacity * 0.5
      : depthTarget.overlayOpacity * (isMobile ? 0.65 : 0.9);

  const scale = useTransform(scrollYProgress, range, [1, depthTarget.scale]);
  const veilOpacity = useTransform(scrollYProgress, range, [0, targetVeilOpacity]);

  return (
    <>
      {index > 0 && spacerClassName ? (
        <div aria-hidden="true" className={`w-full shrink-0 ${spacerClassName}`} />
      ) : null}
      <div
        data-stack-card={index}
        className={`relative ${className}`.trim()}
        style={{
          position: 'sticky',
          top: `${stickyTopPx}px`,
          zIndex: index + 1,
        }}
      >
        <motion.div
          style={{
            scale,
            transformOrigin: 'top center',
          }}
          className="relative will-change-transform"
        >
          {children}
          {!isLast ? (
            <motion.div
              aria-hidden="true"
              style={{opacity: veilOpacity}}
              className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-[#0A0A0C]"
            />
          ) : null}
        </motion.div>
      </div>
    </>
  );
}
