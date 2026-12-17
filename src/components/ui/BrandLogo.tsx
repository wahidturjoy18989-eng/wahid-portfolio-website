import {useState} from 'react';
import {PROFILE} from '../../data/portfolio';

export interface BrandLogoProps {
  /** Surface color behind the logo so the 2px avatar border keeps strong contrast. */
  surface?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({surface = 'dark', className = ''}: BrandLogoProps) {
  const [candidateIndex, setCandidateIndex] = useState(0);
  const portraitSrc = PROFILE.portraitCandidates[candidateIndex] ?? '';

  const handlePortraitError = () => {
    setCandidateIndex((prev) =>
      prev + 1 < PROFILE.portraitCandidates.length ? prev + 1 : PROFILE.portraitCandidates.length,
    );
  };

  const borderClass =
    surface === 'light'
      ? 'border-[var(--ink-on-accent)]'
      : 'border-[var(--border-strong)]';

  return (
    <span
      className={`inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`arcade-brand-avatar relative inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full overflow-hidden border-2 ${borderClass} bg-[var(--accent)] shrink-0`}
      >
        {portraitSrc ? (
          <picture className="block w-full h-full">
            {candidateIndex === 0 ? (
              <source type="image/webp" srcSet={PROFILE.avatarWebpSrc} />
            ) : null}
            <img
              src={candidateIndex === 0 ? PROFILE.avatarWebpSrc : portraitSrc}
              alt=""
              width={180}
              height={240}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={handlePortraitError}
              className="w-full h-full object-cover object-[50%_50%] scale-[1.82] origin-[50%_49%] select-none pointer-events-none block"
            />
          </picture>
        ) : (
          <span className="font-display font-extrabold text-sm text-[var(--ink-on-accent)] leading-none">
            {PROFILE.name.charAt(0)}
          </span>
        )}
      </span>

      <span>{PROFILE.name}</span>
      <span aria-hidden="true" className="arcade-pixel-dot shrink-0" />
    </span>
  );
}
