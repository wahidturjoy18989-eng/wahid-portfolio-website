import {useEffect, useState} from 'react';
import {formatCounterValue, interpolateCounterValue} from '../../utils/counter';
import {prefersReducedMotion} from '../../utils/preloader';

export interface AnimatedCounterProps {
  /** Final integer value to count up to. */
  target: number;
  /** Starting integer value (defaults to 0). */
  start?: number;
  /** Begins the count-up when true (e.g., once the hero reveal begins). */
  active?: boolean;
  /** Total duration of the count-up in milliseconds. */
  durationMs?: number;
  /** Optional stagger delay before counting begins in milliseconds. */
  delayMs?: number;
  /** Minimum digit width with leading zeroes (e.g., 2 -> "02"). */
  padLength?: number;
  /** Optional prefix text (e.g., "PLAYER "). */
  prefix?: string;
  /** Optional suffix text (e.g., "/100"). */
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  target,
  start = 0,
  active = true,
  durationMs = 1100,
  delayMs = 0,
  padLength = 0,
  prefix = '',
  suffix = '',
  className = '',
}: AnimatedCounterProps) {
  const [reducedMotion] = useState(() => prefersReducedMotion());
  const [displayValue, setDisplayValue] = useState(() =>
    reducedMotion ? target : start,
  );

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(target);
      return;
    }

    if (!active) {
      setDisplayValue(start);
      return;
    }

    let rafId = 0;
    let delayTimer = 0;
    const safeDuration = Math.max(120, durationMs);

    const runAnimation = () => {
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - startTime) / safeDuration));
        const nextVal = interpolateCounterValue(progress, target, start);
        setDisplayValue((prev) => (prev === nextVal ? prev : nextVal));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    if (delayMs > 0) {
      delayTimer = window.setTimeout(runAnimation, delayMs);
    } else {
      runAnimation();
    }

    return () => {
      if (delayTimer !== 0) {
        window.clearTimeout(delayTimer);
      }
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [active, delayMs, durationMs, reducedMotion, start, target]);

  const finalLabel = formatCounterValue(target, {padLength, prefix, suffix});
  const currentText = formatCounterValue(displayValue, {
    padLength,
    prefix,
    suffix,
  });

  return (
    <span className={`tabular-nums inline-block ${className}`.trim()}>
      <span aria-hidden="true">{currentText}</span>
      <span className="sr-only">{finalLabel}</span>
    </span>
  );
}
