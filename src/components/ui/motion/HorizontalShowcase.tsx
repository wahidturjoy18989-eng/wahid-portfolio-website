import {
  Children,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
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
} from '../../../utils/horizontalScroll';
import {prefersReducedMotion} from '../../../utils/preloader';

gsap.registerPlugin(ScrollTrigger);

export interface HorizontalShowcaseProps {
  /** Header content (eyebrow, title, subtitle) rendered inside the pinned desktop stage. */
  header?: ReactNode;
  /** Accessible label for the horizontal showcase region. */
  ariaLabel?: string;
  /** Total panels rendered inside the track (each direct child becomes one panel). */
  children: ReactNode;
  /** Optional labels for slide indicator buttons. */
  panelLabels?: string[];
  className?: string;
}

type ShowcaseMode = 'pinned' | 'touch' | 'static';

function getInitialShowcaseMode(): ShowcaseMode {
  if (typeof window === 'undefined') return 'touch';
  if (prefersReducedMotion()) return 'static';
  return window.matchMedia('(min-width: 768px)').matches ? 'pinned' : 'touch';
}

function getStickyHeaderOffsetPx(): number {
  const header = document.querySelector('header');
  if (!header) return 80;
  return Math.round(header.getBoundingClientRect().height);
}

/**
 * GSAP ScrollTrigger Pinned Horizontal Showcase.
 *
 * - Desktop (>= 768px, motion enabled): temporarily pins cleanly beneath the sticky navbar
 *   and smoothly translates panels horizontally on vertical scroll with depth scale,
 *   opacity falloff, and subtle inner media parallax before releasing naturally.
 * - Mobile / touch (< 768px): switches to a native horizontal scroll-snap carousel
 *   with zero scroll-jacking and full touch momentum.
 * - Reduced motion: renders a clean responsive static grid with all content immediately visible.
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

  const [mode, setMode] = useState<ShowcaseMode>(getInitialShowcaseMode);
  const [activeIndex, setActiveIndex] = useState(0);

  const setActiveIfChanged = useCallback((nextIndex: number) => {
    if (activeIndexRef.current !== nextIndex) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  }, []);

  // Sync panel depth (scale, opacity, inner media horizontal parallax) directly via DOM/GSAP
  // to stay 60fps with zero React re-renders during scrolling.
  const applyPanelDepth = useCallback((scrollProgress?: number) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const panelEls = track.querySelectorAll<HTMLElement>('[data-showcase-panel]');
    const vpRect = viewport.getBoundingClientRect();
    const p =
      typeof scrollProgress === 'number'
        ? Math.max(0, Math.min(1, scrollProgress))
        : 0;
    const focalFloat = p * Math.max(0, panelEls.length - 1);
    const vpCenter = vpRect.left + vpRect.width / 2;
    const normSpan = Math.max(vpRect.width * 0.78, 360);

    panelEls.forEach((panel, index) => {
      const inner = panel.querySelector<HTMLElement>('[data-showcase-panel-inner]');
      const media = panel.querySelector<HTMLElement>('[data-showcase-parallax]');
      const rect = panel.getBoundingClientRect();
      const panelCenter = rect.left + rect.width / 2;
      const visualOffset = (panelCenter - vpCenter) / normSpan;
      // Blend panel index distance with viewport position so the active card at start/mid/end
      // always hits crisp scale 1 & opacity 1 regardless of container gutter width.
      const indexOffset = index - focalFloat;
      const depth = computePanelDepthState(indexOffset, 5);
      const mediaDepth = computePanelDepthState(visualOffset, 5);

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

  // Reset inline GSAP transforms when leaving pinned mode
  const resetPanelDepth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    track
      .querySelectorAll<HTMLElement>('[data-showcase-panel-inner], [data-showcase-parallax]')
      .forEach((el) => {
        gsap.set(el, {clearProps: 'transform,opacity'});
      });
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
        isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        isReduced: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const {isDesktop, isReduced} = context.conditions as {
          isDesktop: boolean;
          isMobile: boolean;
          isReduced: boolean;
        };

        if (isReduced) {
          setMode('static');
          resetPanelDepth();
          return;
        }

        if (!isDesktop) {
          setMode('touch');
          scrollTriggerRef.current = null;
          resetPanelDepth();
          return;
        }

        setMode('pinned');

        const getTravelDistance = () => {
          return computeHorizontalTrackDistance(
            track.scrollWidth,
            viewport.clientWidth,
          );
        };

        const tween = gsap.to(track, {
          x: () => -getTravelDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: () => `top ${getStickyHeaderOffsetPx()}px`,
            end: () => `+=${computeHorizontalPinScrollDistance(getTravelDistance(), 1.28, 620)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.95,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              const idx = computeHorizontalActiveIndex(self.progress, panelCount);
              setActiveIfChanged(idx);
              if (progressBarRef.current) {
                const filled = 1 / panelCount + self.progress * (1 - 1 / panelCount);
                gsap.set(progressBarRef.current, {scaleX: filled});
              }
              applyPanelDepth(self.progress);
            },
            onUpdate: (self) => {
              const idx = computeHorizontalActiveIndex(self.progress, panelCount);
              setActiveIfChanged(idx);
              if (progressBarRef.current) {
                const filled = (1 / panelCount) + self.progress * (1 - 1 / panelCount);
                gsap.set(progressBarRef.current, {scaleX: filled});
              }
              applyPanelDepth(self.progress);
            },
          },
        });

        scrollTriggerRef.current = tween.scrollTrigger ?? null;
        applyPanelDepth(tween.scrollTrigger?.progress ?? 0);

        const refreshRaf = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          applyPanelDepth(tween.scrollTrigger?.progress ?? 0);
        });

        let rafId = 0;
        let lastWidth = track.scrollWidth;
        const resizeObserver = new ResizeObserver(() => {
          if (rafId !== 0) return;
          rafId = window.requestAnimationFrame(() => {
            rafId = 0;
            const nextWidth = track.scrollWidth;
            if (Math.abs(nextWidth - lastWidth) > 2) {
              lastWidth = nextWidth;
              ScrollTrigger.refresh();
            }
          });
        });
        resizeObserver.observe(track);
        resizeObserver.observe(viewport);

        return () => {
          window.cancelAnimationFrame(refreshRaf);
          if (rafId !== 0) {
            window.cancelAnimationFrame(rafId);
          }
          resizeObserver.disconnect();
          scrollTriggerRef.current = null;
          tween.kill();
          resetPanelDepth();
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, [applyPanelDepth, panelCount, resetPanelDepth, setActiveIfChanged]);

  // Native touch horizontal scroll progress + live subtle panel depth & parallax on mobile
  useEffect(() => {
    if (mode !== 'touch') return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let rafId = 0;
    const syncTouchScroll = () => {
      rafId = 0;
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      const progress = Math.max(0, Math.min(1, viewport.scrollLeft / maxScroll));
      setActiveIfChanged(computeHorizontalActiveIndex(progress, panelCount));
      if (progressBarRef.current) {
        const filled = 1 / panelCount + progress * (1 - 1 / panelCount);
        progressBarRef.current.style.transform = `scaleX(${filled})`;
      }

      // Subtle touch-swipe depth & media parallax so mobile feels just as polished as desktop
      const vpRect = viewport.getBoundingClientRect();
      const vpCenter = vpRect.left + vpRect.width / 2;
      const normSpan = Math.max(vpRect.width * 0.85, 280);
      const panelEls = track.querySelectorAll<HTMLElement>('[data-showcase-panel]');
      panelEls.forEach((panel) => {
        const inner = panel.querySelector<HTMLElement>('[data-showcase-panel-inner]');
        const media = panel.querySelector<HTMLElement>('[data-showcase-parallax]');
        const rect = panel.getBoundingClientRect();
        const panelCenter = rect.left + rect.width / 2;
        const offset = (panelCenter - vpCenter) / normSpan;
        const depth = computePanelDepthState(offset, 4);
        if (inner) {
          inner.style.transform = `scale(${depth.scale})`;
          inner.style.opacity = `${depth.opacity}`;
        }
        if (media) {
          media.style.transform = `translate3d(${depth.mediaParallaxPercent}%, 0, 0) scale(1.1)`;
        }
      });
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(syncTouchScroll);
      }
    };

    syncTouchScroll();
    viewport.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    return () => {
      viewport.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [mode, panelCount, setActiveIfChanged]);

  // Smoothly jump to a specific panel index on either pinned desktop or touch mobile
  const scrollToPanel = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(panelCount - 1, targetIndex));
      const st = scrollTriggerRef.current;

      if (mode === 'pinned' && st) {
        const progress = computePanelTargetProgress(clamped, panelCount);
        const y = Math.round(st.start + progress * (st.end - st.start));
        window.scrollTo({top: y, behavior: 'smooth'});
        return;
      }

      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (mode === 'touch' && viewport && track) {
        const panelEls = track.querySelectorAll<HTMLElement>('[data-showcase-panel]');
        const target = panelEls[clamped];
        if (target) {
          viewport.scrollTo({
            left: Math.max(0, target.offsetLeft - 16),
            behavior: 'smooth',
          });
        }
      }
    },
    [mode, panelCount],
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
      className={`relative w-full ${
        mode === 'pinned'
          ? 'min-h-[calc(100svh-5rem)] flex flex-col justify-center py-8 md:py-10'
          : 'py-12 md:py-16'
      } ${className}`.trim()}
    >
      {/* Header + Minimal Controls Row */}
      <div className="mx-auto w-full max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-7 md:mb-8">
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
                className="w-11 h-11 min-w-[44px] min-h-[44px] border-2 border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-[3px_3px_0_var(--border)] inline-flex items-center justify-center transition-all duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[var(--border-strong)] disabled:hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-3 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToPanel(activeIndex + 1)}
                disabled={isLast}
                aria-label="Next showcase slide"
                className="w-11 h-11 min-w-[44px] min-h-[44px] border-2 border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-[3px_3px_0_var(--border)] inline-flex items-center justify-center transition-all duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[var(--border-strong)] disabled:hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-3 cursor-pointer"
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
            : mode === 'touch'
              ? 'relative w-full overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 horizontal-touch-viewport'
              : 'mx-auto w-full max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8'
        }
      >
        <div
          ref={trackRef}
          data-showcase-track
          className={
            mode === 'pinned'
              ? 'flex flex-nowrap items-stretch gap-8 will-change-transform w-max horizontal-pinned-track'
              : mode === 'touch'
                ? 'flex flex-nowrap items-stretch gap-4 px-4 w-max'
                : 'grid grid-cols-1 gap-8'
          }
        >
          {panels.map((panel, index) => (
            <div
              key={index}
              data-showcase-panel={index}
              className={
                mode === 'pinned'
                  ? 'shrink-0 w-[min(920px,74vw)] flex'
                  : mode === 'touch'
                    ? 'shrink-0 w-[86vw] max-w-[440px] snap-center flex'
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
        <div className="mx-auto w-full max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 mt-6 md:mt-7 flex items-center gap-5">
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
                  className={`h-2.5 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-3 ${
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
