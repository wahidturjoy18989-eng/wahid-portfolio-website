import {useEffect, useLayoutEffect, useState, type CSSProperties} from 'react';
import {
  buildPreloaderPhases,
  evaluateCubicBezier,
  formatPreloaderPercent,
  markPreloaderSessionPlayed,
} from '../../utils/preloader';

/**
 * Easy-to-edit Preloader configuration constants:
 * - totalDurationMs: Total sequence duration in ms (recommended 2200-2600ms)
 * - accentColor: Neon lime dot, line, glow, and counter color
 * - overlayColor: Split-shutter overlay background color
 * - sessionStorageKey: Key stored in sessionStorage so intro plays once per session
 */
export const PRELOADER_CONFIG = {
  totalDurationMs: 2250,
  accentColor: '#E6FF00',
  overlayColor: '#0A0A0C',
  sessionStorageKey: 'wahid_preloader_played_v1',
} as const;

interface PreloaderProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

export function Preloader({onRevealStart, onComplete}: PreloaderProps) {
  const [percentText, setPercentText] = useState('00');
  const [isOpening, setIsOpening] = useState(false);

  const phases = buildPreloaderPhases(PRELOADER_CONFIG.totalDurationMs);

  // Lock page scrolling before paint while the shutter covers the screen
  useLayoutEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Mark session flag, drive synced 00 -> 100 monospace counter, and trigger hero + unmount
  useEffect(() => {
    markPreloaderSessionPlayed(PRELOADER_CONFIG.sessionStorageKey);

    let rafId = 0;
    const startTime = performance.now();

    const updateCounter = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed >= phases.lineDelayMs && elapsed <= phases.holdDelayMs) {
        const rawProgress = (elapsed - phases.lineDelayMs) / phases.lineMs;
        const eased = evaluateCubicBezier(rawProgress, 0.76, 0, 0.24, 1);
        setPercentText(formatPreloaderPercent(eased));
      } else if (elapsed > phases.holdDelayMs) {
        setPercentText('100');
        return;
      }
      rafId = window.requestAnimationFrame(updateCounter);
    };

    rafId = window.requestAnimationFrame(updateCounter);

    const openTimer = window.setTimeout(() => {
      setIsOpening(true);
    }, phases.shutterDelayMs);

    const heroTimer = window.setTimeout(() => {
      onRevealStart();
    }, phases.heroRevealMs);

    const finishTimer = window.setTimeout(() => {
      onRevealStart();
      onComplete();
    }, phases.totalMs);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.clearTimeout(openTimer);
      window.clearTimeout(heroTimer);
      window.clearTimeout(finishTimer);
    };
  }, [
    onComplete,
    onRevealStart,
    phases.holdDelayMs,
    phases.heroRevealMs,
    phases.lineDelayMs,
    phases.lineMs,
    phases.shutterDelayMs,
    phases.totalMs,
  ]);

  const cssVars = {
    '--pl-accent': PRELOADER_CONFIG.accentColor,
    '--pl-bg': PRELOADER_CONFIG.overlayColor,
    '--pl-dot-ms': `${phases.dotMs}ms`,
    '--pl-line-delay': `${phases.lineDelayMs}ms`,
    '--pl-line-ms': `${phases.lineMs}ms`,
    '--pl-hold-delay': `${phases.holdDelayMs}ms`,
    '--pl-hold-ms': `${phases.holdMs}ms`,
    '--pl-shutter-delay': `${phases.shutterDelayMs}ms`,
    '--pl-shutter-ms': `${phases.shutterMs}ms`,
    '--pl-line-fade-ms': `${phases.lineFadeMs}ms`,
    '--pl-counter-fade-delay': `${phases.counterFadeDelayMs}ms`,
    '--pl-counter-fade-ms': `${phases.counterFadeMs}ms`,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      data-testid="intro-preloader"
      style={cssVars}
      className={`arcade-preloader ${isOpening ? 'pointer-events-none' : 'pointer-events-auto'}`}
    >
      {/* Top & Bottom Black Split Shutters */}
      <div className="arcade-preloader-shutter arcade-preloader-shutter--top">
        <span className="arcade-preloader-seam arcade-preloader-seam--top" />
      </div>
      <div className="arcade-preloader-shutter arcade-preloader-shutter--bottom">
        <span className="arcade-preloader-seam arcade-preloader-seam--bottom" />
      </div>

      {/* Stage 1: Center Lime Pulse Ring & 14px Dot */}
      <div className="arcade-preloader-ring" />
      <div className="arcade-preloader-dot" />

      {/* Stage 2-3: Full-Width Horizontal Lime Line & Hold Glow */}
      <div className="arcade-preloader-line-wrap">
        <div className="arcade-preloader-glow" />
        <div className="arcade-preloader-line" />
      </div>

      {/* Subtle Arcade Counter Synced With Line Expansion */}
      <div className="arcade-preloader-meta">
        <span>LOADING...</span>
        <span className="tabular-nums">{percentText}</span>
      </div>
    </div>
  );
}
