/**
 * Responsive Motion Profile — pure logic (zero DOM dependencies)
 * Gives desktop, laptop/tablet, and mobile distinct, intentional choreography
 * while sharing one calm, cinematic editorial identity.
 */

export type MotionTier = 'desktop-lg' | 'desktop' | 'mobile' | 'reduced';

export interface MotionProfile {
  tier: MotionTier;
  /** Default vertical reveal travel distance (px). */
  revealDistance: number;
  /** Alternating left/right horizontal travel distance (px). */
  altDistance: number;
  /** Subtle starting scale for editorial card entrances. */
  scaleFrom: number;
  /** Optical blur radius (px) applied during entrance; 0 on low-end/mobile/reduced. */
  blurPx: number;
  /** Duration (s) for standard reveal blocks. */
  revealDuration: number;
  /** Duration (s) for word-by-word masked reveals. */
  wordDuration: number;
  /** Duration (s) for character-by-character reveals. */
  charDuration: number;
  /** Duration (s) for horizontal divider line draws. */
  lineDrawDuration: number;
  /** Duration (s) for image shutter/aperture reveals. */
  imageWipeDuration: number;
  /** Stagger step (s) between sequential words. */
  wordStagger: number;
  /** Stagger step (s) between sequential characters. */
  charStagger: number;
  /** Stagger step (s) between alternating sibling items. */
  altStep: number;
  /** Maximum stagger cap (s) so long lists stay rhythmic without stalling. */
  altMaxDelay: number;
  /** Subtle inner parallax distance (px) for framed media. */
  parallaxRange: number;
  /** Enables 3D cursor tilt & magnetic springs (pointer-fine devices only). */
  enablePointerFX: boolean;
}

export interface MotionEnvironment {
  viewportWidth: number;
  prefersReducedMotion: boolean;
  /** Optional device logical CPU cores hint (navigator.hardwareConcurrency). */
  hardwareConcurrency?: number;
  /** Optional network/battery saver hint (navigator.connection.saveData). */
  saveData?: boolean;
}

export function isLowEndDevice(env: Pick<MotionEnvironment, 'hardwareConcurrency' | 'saveData'>): boolean {
  if (env.saveData === true) return true;
  if (
    typeof env.hardwareConcurrency === 'number' &&
    env.hardwareConcurrency > 0 &&
    env.hardwareConcurrency <= 4
  ) {
    return true;
  }
  return false;
}

/**
 * Resolves the unified responsive motion tier from viewport & capability signals.
 */
export function resolveMotionTier(env: MotionEnvironment): MotionTier {
  if (env.prefersReducedMotion) return 'reduced';
  const width = Number.isFinite(env.viewportWidth) ? env.viewportWidth : 1024;
  if (width >= 1280) return 'desktop-lg';
  if (width >= 768) return 'desktop';
  return 'mobile';
}

/**
 * Returns calibrated, calm cinematic timing & travel parameters for the active tier.
 * Desktop uses expansive space and subtle optical blur; mobile trims lateral distance
 * and skips expensive blur on low-end devices while preserving full storytelling.
 */
export function getMotionProfile(env: MotionEnvironment): MotionProfile {
  const tier = resolveMotionTier(env);
  const lowEnd = isLowEndDevice(env);

  if (tier === 'reduced') {
    return {
      tier,
      revealDistance: 0,
      altDistance: 0,
      scaleFrom: 1,
      blurPx: 0,
      revealDuration: 0,
      wordDuration: 0,
      charDuration: 0,
      lineDrawDuration: 0,
      imageWipeDuration: 0,
      wordStagger: 0,
      charStagger: 0,
      altStep: 0,
      altMaxDelay: 0,
      parallaxRange: 0,
      enablePointerFX: false,
    };
  }

  if (tier === 'desktop-lg') {
    return {
      tier,
      revealDistance: 26,
      altDistance: 32,
      scaleFrom: 0.965,
      blurPx: 0,
      revealDuration: 0.94,
      wordDuration: 0.86,
      charDuration: 0.76,
      lineDrawDuration: 1.08,
      imageWipeDuration: 1.12,
      wordStagger: 0.075,
      charStagger: 0.044,
      altStep: 0.115,
      altMaxDelay: 0.52,
      parallaxRange: lowEnd ? 18 : 26,
      enablePointerFX: true,
    };
  }

  if (tier === 'desktop') {
    return {
      tier,
      revealDistance: 22,
      altDistance: 26,
      scaleFrom: 0.97,
      blurPx: 0,
      revealDuration: 0.88,
      wordDuration: 0.8,
      charDuration: 0.7,
      lineDrawDuration: 1.0,
      imageWipeDuration: 1.04,
      wordStagger: 0.068,
      charStagger: 0.038,
      altStep: 0.105,
      altMaxDelay: 0.46,
      parallaxRange: lowEnd ? 14 : 20,
      enablePointerFX: true,
    };
  }

  // Dedicated mobile motion profile: responsive, calm, GPU-light, zero horizontal clipping
  return {
    tier: 'mobile',
    revealDistance: 16,
    altDistance: 16,
    scaleFrom: 0.978,
    blurPx: 0,
    revealDuration: 0.76,
    wordDuration: 0.7,
    charDuration: 0.62,
    lineDrawDuration: 0.88,
    imageWipeDuration: 0.92,
    wordStagger: 0.058,
    charStagger: 0.032,
    altStep: 0.088,
    altMaxDelay: 0.36,
    parallaxRange: lowEnd ? 8 : 14,
    enablePointerFX: false,
  };
}
