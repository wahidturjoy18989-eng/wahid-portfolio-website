import {useEffect, useId, useRef, useState, type RefObject} from 'react';
import {
  buildScrollSplinePath,
  computeScrollProgress,
  interpolateSampledPoint,
} from '../../utils/scrollSpline';

interface ScrollThreadProps {
  containerRef: RefObject<HTMLDivElement | null>;
}

const SAMPLE_STEPS = 260;
const INITIAL_LEAD_IN = 0.05;
const LERP_FACTOR = 0.24;
const SETTLE_EPSILON = 0.00035;

export function ScrollThread({containerRef}: ScrollThreadProps) {
  const coreGradId = useId();
  const sheenGradId = useId();
  const beadGradId = useId();

  const [size, setSize] = useState<{width: number; height: number}>({
    width: 1440,
    height: 5920,
  });
  const [reducedMotion, setReducedMotion] = useState(false);

  const shadowDeepRef = useRef<SVGPathElement | null>(null);
  const shadowSoftRef = useRef<SVGPathElement | null>(null);
  const corePathRef = useRef<SVGPathElement | null>(null);
  const filamentRef = useRef<SVGPathElement | null>(null);
  const tipRef = useRef<SVGGElement | null>(null);

  const metricsRef = useRef<{
    totalLength: number;
    xs: Float32Array;
    ys: Float32Array;
    docHeight: number;
  }>({
    totalLength: 0,
    xs: new Float32Array(0),
    ys: new Float32Array(0),
    docHeight: 5920,
  });

  // Track user's prefers-reduced-motion preference cleanly
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Measure page wrapper only on layout/viewport resizes (never during scroll)
  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;

    const updateSize = () => {
      const width = Math.round(target.clientWidth);
      const height = Math.round(target.scrollHeight);
      if (width > 0 && height > 0) {
        setSize((prev) =>
          prev.width === width && prev.height === height
            ? prev
            : {width, height},
        );
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(target);
    window.addEventListener('resize', updateSize, {passive: true});

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, [containerRef]);

  const pathData = buildScrollSplinePath(size.width, size.height);
  const isMobile = size.width < 640;

  // Pre-sample lookup table once per resize and drive critically smoothed rAF scroll loop
  useEffect(() => {
    const coreEl = corePathRef.current;
    const shadowDeepEl = shadowDeepRef.current;
    const shadowSoftEl = shadowSoftRef.current;
    const filamentEl = filamentRef.current;
    const tipEl = tipRef.current;

    if (!coreEl || !shadowDeepEl || !shadowSoftEl || !filamentEl) return;

    const totalLength = coreEl.getTotalLength();
    const xs = new Float32Array(SAMPLE_STEPS + 1);
    const ys = new Float32Array(SAMPLE_STEPS + 1);

    if (totalLength > 0) {
      for (let i = 0; i <= SAMPLE_STEPS; i++) {
        const pt = coreEl.getPointAtLength((totalLength * i) / SAMPLE_STEPS);
        xs[i] = pt.x;
        ys[i] = pt.y;
      }
    }

    metricsRef.current = {
      totalLength,
      xs,
      ys,
      docHeight: size.height,
    };

    const dashArray = `${totalLength}`;
    coreEl.style.strokeDasharray = dashArray;
    shadowDeepEl.style.strokeDasharray = dashArray;
    shadowSoftEl.style.strokeDasharray = dashArray;
    filamentEl.style.strokeDasharray = dashArray;

    if (reducedMotion) {
      coreEl.style.strokeDashoffset = '0';
      shadowDeepEl.style.strokeDashoffset = '0';
      shadowSoftEl.style.strokeDashoffset = '0';
      filamentEl.style.strokeDashoffset = '0';
      if (tipEl) {
        tipEl.style.opacity = '0';
      }
      return;
    }

    const computeTarget = () => {
      const raw = computeScrollProgress(
        window.scrollY,
        metricsRef.current.docHeight,
        window.innerHeight,
      );
      return Math.min(1, INITIAL_LEAD_IN + raw * (1 - INITIAL_LEAD_IN));
    };

    let currentDraw = computeTarget();
    let targetDraw = currentDraw;
    let rafId = 0;

    const applyDraw = (draw: number) => {
      const {totalLength: len, xs: sx, ys: sy} = metricsRef.current;
      if (len <= 0) return;

      const offset = `${len * (1 - draw)}`;
      coreEl.style.strokeDashoffset = offset;
      shadowDeepEl.style.strokeDashoffset = offset;
      shadowSoftEl.style.strokeDashoffset = offset;
      filamentEl.style.strokeDashoffset = offset;

      if (tipEl && sx.length > 0) {
        const pt = interpolateSampledPoint(sx, sy, draw);
        tipEl.style.opacity = '1';
        tipEl.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0)`;
      }
    };

    const tick = () => {
      rafId = 0;
      const diff = targetDraw - currentDraw;
      if (Math.abs(diff) <= SETTLE_EPSILON) {
        currentDraw = targetDraw;
        applyDraw(currentDraw);
        return;
      }

      currentDraw += diff * LERP_FACTOR;
      applyDraw(currentDraw);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetDraw = computeTarget();
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    applyDraw(currentDraw);
    window.addEventListener('scroll', onScroll, {passive: true});

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [pathData, size.height, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      <svg
        width={size.width}
        height={size.height}
        viewBox={`0 0 ${size.width} ${size.height}`}
        fill="none"
        className={`block w-full h-full ${reducedMotion ? 'opacity-30' : 'opacity-100'}`}
      >
        <defs>
          {/* Satin silk cord gradient with gentle top & bottom atmospheric taper */}
          <linearGradient
            id={coreGradId}
            x1="0"
            y1="82"
            x2="0"
            y2={size.height - 34}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1e40d8" stopOpacity="0" />
            <stop offset="1.5%" stopColor="#2647d8" stopOpacity="0.88" />
            <stop offset="35%" stopColor="#1e40d8" stopOpacity="0.92" />
            <stop offset="72%" stopColor="#123d52" stopOpacity="0.92" />
            <stop offset="97%" stopColor="#0f3d2e" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#0f3d2e" stopOpacity="0" />
          </linearGradient>

          {/* Co-axial centered specular filament for cylindrical 3D sheen without jagged offset */}
          <linearGradient
            id={sheenGradId}
            x1="0"
            y1="82"
            x2="0"
            y2={size.height - 34}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="2%" stopColor="#eef4ff" stopOpacity="0.48" />
            <stop offset="96%" stopColor="#d1fae5" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Jewel-like 3D cobalt-pearl tip bead */}
          <radialGradient id={beadGradId} cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="32%" stopColor="#93c5fd" />
            <stop offset="72%" stopColor="#1e40d8" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
        </defs>

        {/* Layer 1a: Wide soft atmospheric cast shadow (no GPU filter cost) */}
        <g transform="translate(2, 4.5)">
          <path
            ref={shadowSoftRef}
            d={pathData}
            stroke="rgba(18, 21, 20, 0.055)"
            strokeWidth={isMobile ? 3.8 : 5.6}
            strokeLinecap="round"
          />
        </g>

        {/* Layer 1b: Tighter ground shadow directly beneath the cord */}
        <g transform="translate(1, 2.2)">
          <path
            ref={shadowDeepRef}
            d={pathData}
            stroke="rgba(18, 21, 20, 0.10)"
            strokeWidth={isMobile ? 2.1 : 3.2}
            strokeLinecap="round"
          />
        </g>

        {/* Layer 2: Satin Cobalt-to-Forest 3D core cord */}
        <path
          ref={corePathRef}
          d={pathData}
          stroke={`url(#${coreGradId})`}
          strokeWidth={isMobile ? 1.65 : 2.55}
          strokeLinecap="round"
        />

        {/* Layer 3: Centered co-axial specular filament (silky cylindrical sheen) */}
        <path
          ref={filamentRef}
          d={pathData}
          stroke={`url(#${sheenGradId})`}
          strokeWidth={isMobile ? 0.55 : 0.85}
          strokeLinecap="round"
        />

        {/* Subtle 3D jewel bead at the leading drawing tip */}
        <g ref={tipRef} className="opacity-0">
          <circle
            cx="0"
            cy="0"
            r={isMobile ? 5.5 : 7.5}
            fill="rgba(30, 64, 216, 0.14)"
            className="thread-bead-aura"
          />
          <circle
            cx="0.9"
            cy="2.1"
            r={isMobile ? 3.1 : 4.2}
            fill="rgba(18, 21, 20, 0.16)"
          />
          <circle
            cx="0"
            cy="0"
            r={isMobile ? 2.8 : 3.8}
            fill={`url(#${beadGradId})`}
          />
        </g>
      </svg>
    </div>
  );
}
