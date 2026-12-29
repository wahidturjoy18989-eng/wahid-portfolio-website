import {useEffect, useRef, useState} from 'react';

export interface AmbientAtmosphereProps {
  /** Placement preset matching the dark section rhythm. */
  variant?: 'hero' | 'services' | 'contact';
  className?: string;
}

/**
 * Pure-CSS GPU-friendly animated ambient lime aura & subtle scan drift.
 * Uses pure radial gradients (no heavy blur filters) and pauses automatically
 * via IntersectionObserver when scrolled out of view to keep modest hardware fast.
 */
export function AmbientAtmosphere({
  variant = 'hero',
  className = '',
}: AmbientAtmosphereProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(variant === 'hero');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      {rootMargin: '120px 0px'},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-variant={variant}
      data-inview={inView ? 'true' : 'false'}
      className={`ambient-atmosphere pointer-events-none select-none ${className}`.trim()}
    >
      <span className="ambient-orb ambient-orb--a" />
      <span className="ambient-orb ambient-orb--b" />
      <span className="ambient-scan-line" />
    </div>
  );
}
