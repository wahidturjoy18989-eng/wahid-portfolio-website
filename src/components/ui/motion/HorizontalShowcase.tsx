import {
  Children,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {
  computeHorizontalActiveIndex,
  computeHorizontalPinScrollDistance,
  computeHorizontalTrackDistance,
  computePanelDepthState,
  computePanelTargetProgress,
  resolveShowcaseMode,
  type ShowcaseInteractionMode,
} from '../../../utils/horizontalScroll';
import {prefersReducedMotion} from '../../../utils/preloader';

gsap.registerPlugin(ScrollTrigger);
// Prevent jarring re-pins when mobile browser URL bars expand/collapse during vertical scroll
ScrollTrigger.config({ignoreMobileResize: true});

export interface HorizontalShowcaseProps {
  /** Header content (eyebrow, title, subtitle) rendered inside the showcase stage. */
  header?: ReactNode;
  /** Accessible label for the horizontal showcase region. */
  ariaLabel?: string;
  /** Total panels rendered inside the track (each direct child becomes one panel). */
  children: ReactNode;
  /** Optional labels for slide indicator buttons. */
  panelLabels?: string[];
  className?: string;
}

function getInitialShowcaseMode(): ShowcaseInteractionMode {
  if (typeof window === 'undefined') return 'pinned';
  return resolveShowcaseMode(window.innerWidth, prefersReducedMotion());
}

function getStickyHeaderOffsetPx(): number {
  const header = document.querySelector('header');
  if (!header) return 80;
  return Math.round(header.getBoundingClientRect().height);
}

const GLIDE_PORTION = 0.92;
const SETTLE_PORTION = 1 - GLIDE_PORTION;

/**
 * Unified GSAP ScrollTrigger Pinned Horizontal Showcase.
 *
 * - Mobile, Tablet & Desktop (motion enabled): pins cleanly beneath the sticky navbar and
 *   translates panels horizontally from right to left as the user scrolls vertically, then
 *   holds briefly on the final card and releases naturally into the next section.
 *   Scrolling upward reverses the sequence smoothly.
 * - Reduced motion: renders a clean responsive vertical stack with all content immediately visible.
 */
export function HorizontalShowcase({
  header,
  ariaLabel = 'Featured horizontal showcase',
  children,
  panelLabels = [],
  className = '',
}: HorizontalShowcaseProps) {
  const panels = Children.toArray(children);
  const panelCount = panels.length;

  const pinStageRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeIndexRef = useRef(0);

  const [mode, setMode] = useState<ShowcaseInteractionMode>(getInitialShowcaseMode);
  const [activeIndex, setActiveIndex] = useState(0);

  const setActiveIfChanged = useCallback((nextIndex: number) => {
    if (activeIndexRef.current !== nextIndex) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  }, []);

  // Sync panel depth (scale, opacity, inner media horizontal parallax) directly via DOM/GSAP
  // to stay smooth and lightweight with zero React re-renders during scroll.
  const applyPanelDepth = useCallback((scrollProgress?: number, isCompact = false) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const panelEls = track.querySelectorAll<HTMLElement>('[data-showcase-panel]');
    const vpRect = viewport.getBoundingClientRect();
    const p =
      typeof scrollProgress === 'number'
        ? Math.max(0, Math.min(1, scrollProgress))
        : 0;
    const normalizedGlide = Math.min(1, p / GLIDE_PORTION);
    const focalFloat = normalizedGlide * Math.max(0, panelEls.length - 1);
    const vpCenter = vpRect.left + vpRect.width / 2;
    const normSpan = Math.max(vpRect.width * (isCompact ? 0.9 : 0.78), isCompact ? 280 : 360);
    const maxParallax = isCompact ? 3.5 : 5;

    panelEls.forEach((panel, index) => {
      const inner = panel.querySelector<HTMLElement>('[data-showcase-panel-inner]');
      const media = panel.querySelector<HTMLElement>('[data-showcase-parallax]');
      const rect = panel.getBoundingClientRect();
      const panelCenter = rect.left + rect.width / 2;
      const visualOffset = (panelCenter - vpCenter) / normSpan;
      const indexOffset = index - focalFloat;
      const depth = computePanelDepthState(indexOffset, maxParallax);
      const mediaDepth = computePanelDepthState(visualOffset, maxParallax);

      if (inner) {
        gsap.set(inner, {
          scale: depth.scale,
          opacity: depth.opacity,
          transformOrigin: 'center center',
        });
      }
      if (media) {
        gsap.set(media, {
          xPercent: mediaDepth.mediaParallaxPercent,
        });
      }
    });
  }, []);

  // Clear all inline GSAP transforms cleanly on teardown or reduced-motion transition
  const resetPanelDepth = useCallback(() => {
    const track = trackRef.current;
    if (track) {
      gsap.set(track, {clearProps: 'transform,x'});
      track
        .querySelectorAll<HTMLElement>('[data-showcase-panel-inner], [data-showcase-parallax]')
        .forEach((el) => {
          gsap.set(el, {clearProps: 'transform,opacity'});
          el.style.transform = '';
          el.style.opacity = '';
        });
    }
    if (progressBarRef.current) {
      gsap.set(progressBarRef.current, {clearProps: 'transform'});
    }
  }, []);

  useLayoutEffect(() => {
    const stage = pinStageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!stage || !viewport || !track || panelCount <= 1) return;

    if (prefersReducedMotion()) {
      setMode('static');
      resetPanelDepth();
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktopWide: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        isTablet: '(min-width: 640px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 639px) and (prefers-reduced-motion: no-preference)',
        isReduced: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const {isDesktopWide, isTablet, isMobile, isReduced} = context.conditions as {
          isDesktopWide: boolean;
          isTablet: boolean;
          isMobile: boolean;
          isReduced: boolean;
        };

        if (isReduced) {
          setMode('static');
          scrollTriggerRef.current = null;
          resetPanelDepth();
          return;
        }

        const isCompact = isMobile || isTablet;
        setMode('pinned');

        const getTravelDistance = () =>
          computeHorizontalTrackDistance(track.scrollWidth, viewport.clientWidth);

        // Responsive scroll pacing & scrub response — calm, fluid, controlled across all screens:
        // - Desktop (1.32x pace, 0.95 scrub) glides smoothly without snapping or rushing.
        // - Tablet (1.44x, 0.78 scrub) & Mobile (1.54x, 0.62 scrub) preserve crisp touch control.
        const paceMultiplier = isDesktopWide ? 1.32 : isTablet ? 1.44 : 1.54;
        const minDistance = isDesktopWide ? 620 : 580;
        const scrubValue = isDesktopWide ? 0.95 : isTablet ? 0.78 : 0.62;

        const syncState = (progress: number) => {
          const glideProgress = Math.min(1, progress / GLIDE_PORTION);
          setActiveIfChanged(computeHorizontalActiveIndex(glideProgress, panelCount));
          if (progressBarRef.current) {
            const filled = 1 / panelCount + glideProgress * (1 - 1 / panelCount);
            gsap.set(progressBarRef.current, {scaleX: filled});
          }
          applyPanelDepth(progress, isCompact);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: () => `top ${getStickyHeaderOffsetPx()}px`,
            end: () =>
              `+=${computeHorizontalPinScrollDistance(getTravelDistance(), paceMultiplier, minDistance)}`,
            pin: true,
            pinSpacing: true,
            scrub: scrubValue,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: (self) => syncState(self.progress),
            onUpdate: (self) => syncState(self.progress),
          },
        });

        tl.to(track, {
          x: () => -getTravelDistance(),
          ease: 'none',
          duration: GLIDE_PORTION,
        }).to({}, {duration: SETTLE_PORTION});

        scrollTriggerRef.current = tl.scrollTrigger ?? null;
        syncState(tl.scrollTrigger?.progress ?? 0);

        const refreshRaf = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          syncState(tl.scrollTrigger?.progress ?? 0);
        });

        let rafId = 0;
        let lastWidth = track.scrollWidth;
        const resizeObserver =
          typeof ResizeObserver !== 'undefined'
            ? new ResizeObserver(() => {
                if (rafId !== 0) return;
                rafId = window.requestAnimationFrame(() => {
                  rafId = 0;
                  const nextWidth = track.scrollWidth;
                  if (Math.abs(nextWidth - lastWidth) > 2) {
                    lastWidth = nextWidth;
                    ScrollTrigger.refresh();
                  }
                });
              })
            : null;
        resizeObserver?.observe(track);
        resizeObserver?.observe(viewport);

        let orientationTimer: number | undefined;
        const onOrientationChange = () => {
          if (orientationTimer !== undefined) {
            window.clearTimeout(orientationTimer);
          }
          orientationTimer = window.setTimeout(() => {
            ScrollTrigger.refresh();
          }, 180);
        };
        window.addEventListener('orientationchange', onOrientationChange, {passive: true});

        return () => {
          window.cancelAnimationFrame(refreshRaf);
          if (rafId !== 0) {
            window.cancelAnimationFrame(rafId);
          }
          if (orientationTimer !== undefined) {
            window.clearTimeout(orientationTimer);
          }
          window.removeEventListener('orientationchange', onOrientationChange);
          resizeObserver?.disconnect();
          scrollTriggerRef.current = null;
          tl.kill();
          resetPanelDepth();
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, [applyPanelDepth, panelCount, resetPanelDepth, setActiveIfChanged]);

  // Smoothly jump to a specific panel index by scrolling vertically to its scrubbed pin position
  const scrollToPanel = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(panelCount - 1, targetIndex));
      const st = scrollTriggerRef.current;

      if (mode === 'pinned' && st) {
        const glideProgress = computePanelTargetProgress(clamped, panelCount);
        const triggerProgress = glideProgress * GLIDE_PORTION;
        const y = Math.round(st.start + triggerProgress * (st.end - st.start));
        window.scrollTo({top: y, behavior: 'smooth'});
      }
    },
    [mode, panelCount],
  );

  // Keyboard arrow support when focus is inside the showcase region
  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (mode === 'static') return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollToPanel(activeIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollToPanel(activeIndex - 1);
      }
    },
    [activeIndex, mode, scrollToPanel],
  );

  const counterLabel = `${String(activeIndex + 1).padStart(2, '0')} / ${String(panelCount).padStart(2, '0')}`;
  const isFirst = activeIndex <= 0;
  const isLast = activeIndex >= panelCount - 1;

  return (
    <div
      ref={pinStageRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      data-horizontal-showcase={mode}
      data-active-index={activeIndex}
      onKeyDown={handleKeyDown}
      className={`relative w-full ${
        mode === 'pinned'
          ? 'min-h-[calc(100svh-4.25rem)] md:min-h-[calc(100svh-5rem)] flex flex-col justify-center py-3 sm:py-7 lg:py-10'
          : 'py-12 md:py-16'
      } ${className}`.trim()}
    >
      {/* Header + Minimal Controls Row */}
      <div className="mx-auto w-full max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-6 mb-3 sm:mb-6 lg:mb-8">
        <div className="min-w-0 flex-1">{header}</div>

        {mode !== 'static' && panelCount > 1 ? (
          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
            <span
              aria-live="polite"
              data-testid="showcase-counter"
              className="font-mono text-xs font-bold tracking-[0.12em] uppercase text-[var(--accent)] tabular-nums"
            >
              {counterLabel}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToPanel(activeIndex - 1)}
                disabled={isFirst}
                aria-label="Previous showcase slide"
                className="w-11 h-11 min-w-[44px] min-h-[44px] border-2 border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-[3px_3px_0_var(--border)] inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[var(--border-strong)] disabled:hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-3 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToPanel(activeIndex + 1)}
                disabled={isLast}
                aria-label="Next showcase slide"
                className="w-11 h-11 min-w-[44px] min-h-[44px] border-2 border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-[3px_3px_0_var(--border)] inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[var(--border-strong)] disabled:hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-3 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Horizontal Track Viewport */}
      <div
        ref={viewportRef}
        data-showcase-viewport
        className={
          mode === 'pinned'
            ? 'relative w-full overflow-hidden'
            : 'mx-auto w-full max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8'
        }
      >
        <div
          ref={trackRef}
          data-showcase-track
          className={
            mode === 'pinned'
              ? 'flex flex-nowrap items-stretch gap-4 sm:gap-5 lg:gap-8 will-change-transform w-max horizontal-pinned-track'
              : 'grid grid-cols-1 gap-8'
          }
        >
          {panels.map((panel, index) => (
            <div
              key={index}
              data-showcase-panel={index}
              className={
                mode === 'pinned'
                  ? 'shrink-0 w-[86vw] max-w-[420px] sm:w-[72vw] sm:max-w-[520px] lg:w-[min(920px,74vw)] lg:max-w-none flex'
                  : 'w-full'
              }
            >
              <div
                data-showcase-panel-inner
                className="w-full flex flex-col will-change-transform"
              >
                {panel}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Progress Rail & Slide Jump Indicators */}
      {mode !== 'static' && panelCount > 1 ? (
        <div className="mx-auto w-full max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 mt-3 sm:mt-6 lg:mt-7 flex items-center gap-5">
          <div
            aria-hidden="true"
            className="relative flex-1 h-[3px] bg-[var(--border)] overflow-hidden"
          >
            <div
              ref={progressBarRef}
              className="absolute inset-0 bg-[var(--accent)] origin-left will-change-transform"
              style={{transform: `scaleX(${1 / panelCount})`}}
            />
          </div>

          <div
            role="tablist"
            aria-label="Jump to project slide"
            className="flex items-center gap-2 shrink-0"
          >
            {panels.map((_, index) => {
              const isActive = activeIndex === index;
              const label = panelLabels[index] ?? `Slide ${index + 1}`;
              return (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${label}`}
                  onClick={() => scrollToPanel(index)}
                  className={`h-2.5 transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-3 ${
                    isActive
                      ? 'w-7 bg-[var(--accent)]'
                      : 'w-2.5 bg-[var(--border-strong)]/35 hover:bg-[var(--border-strong)]/70'
                  }`}
                />
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
