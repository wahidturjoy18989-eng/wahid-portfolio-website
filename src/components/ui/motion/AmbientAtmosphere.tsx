export interface AmbientAtmosphereProps {
  /** Placement preset matching the dark section rhythm. */
  variant?: 'hero' | 'services' | 'contact';
  className?: string;
}

/**
 * Pure-CSS GPU-friendly animated ambient lime aura & subtle scan drift.
 * Zero WebGL cost, respects prefers-reduced-motion, and never shifts layout.
 */
export function AmbientAtmosphere({
  variant = 'hero',
  className = '',
}: AmbientAtmosphereProps) {
  return (
    <div
      aria-hidden="true"
      data-variant={variant}
      className={`ambient-atmosphere pointer-events-none select-none ${className}`.trim()}
    >
      <span className="ambient-orb ambient-orb--a" />
      <span className="ambient-orb ambient-orb--b" />
      <span className="ambient-scan-line" />
    </div>
  );
}
