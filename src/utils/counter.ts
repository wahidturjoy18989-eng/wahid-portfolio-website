export interface FormatCounterOptions {
  padLength?: number;
  prefix?: string;
  suffix?: string;
}

/**
 * Decelerating quartic easing for crisp counter roll-ups with zero overshoot.
 */
export function easeOutQuart(progress: number): number {
  const t = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - t, 4);
}

/**
 * Computes the rounded integer display value for a normalized progress [0..1].
 */
export function interpolateCounterValue(
  progress: number,
  target: number,
  start = 0,
): number {
  const eased = easeOutQuart(progress);
  return Math.round(start + (target - start) * eased);
}

/**
 * Formats an integer counter value with optional zero-padding, prefix, and suffix.
 */
export function formatCounterValue(
  value: number,
  options: FormatCounterOptions = {},
): string {
  const {padLength = 0, prefix = '', suffix = ''} = options;
  const isNegative = value < 0;
  const absText = Math.abs(Math.round(value)).toString();
  const padded = padLength > 0 ? absText.padStart(padLength, '0') : absText;
  return `${prefix}${isNegative ? '-' : ''}${padded}${suffix}`;
}
