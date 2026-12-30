import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {useReducedMotion} from 'motion/react';
import {getMotionProfile, type MotionProfile} from '../utils/motionProfile';

const DEFAULT_PROFILE = getMotionProfile({
  viewportWidth: 1280,
  prefersReducedMotion: false,
});

const MotionProfileContext = createContext<MotionProfile>(DEFAULT_PROFILE);

function readEnvSnapshot(prefersReduced: boolean) {
  if (typeof window === 'undefined') {
    return {viewportWidth: 1280, prefersReducedMotion: prefersReduced};
  }
  let hardwareConcurrency: number | undefined;
  let saveData = false;
  try {
    const nav = navigator as Navigator & {
      connection?: {saveData?: boolean};
    };
    hardwareConcurrency = nav.hardwareConcurrency;
    saveData = Boolean(nav.connection?.saveData);
  } catch {
    // Restricted browser/iframe contexts may disallow navigator connection hints
  }
  return {
    viewportWidth: window.innerWidth,
    prefersReducedMotion: prefersReduced,
    hardwareConcurrency,
    saveData,
  };
}

/**
 * Provides a single shared responsive MotionProfile across the entire app
 * with zero duplicate matchMedia listeners.
 */
export function MotionProfileProvider({children}: {children: ReactNode}) {
  const prefersReduced = Boolean(useReducedMotion());
  const [profile, setProfile] = useState<MotionProfile>(() =>
    getMotionProfile(readEnvSnapshot(prefersReduced)),
  );

  useEffect(() => {
    let rafId = 0;

    const sync = () => {
      rafId = 0;
      const next = getMotionProfile(readEnvSnapshot(prefersReduced));
      setProfile((prev) =>
        prev.tier === next.tier && prev.blurPx === next.blurPx ? prev : next,
      );
    };

    const onResize = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(sync);
      }
    };

    sync();
    window.addEventListener('resize', onResize, {passive: true});
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReduced]);

  return (
    <MotionProfileContext.Provider value={profile}>
      {children}
    </MotionProfileContext.Provider>
  );
}

export function useMotionProfile(): MotionProfile {
  return useContext(MotionProfileContext);
}
