import {useState} from 'react';
import {PROFILE} from '../../data/portfolio';

export interface BrandLogoProps {
  /** Surface color behind the logo mark (retained for API compatibility). */
  surface?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({surface = 'dark', className = ''}: BrandLogoProps) {
  const [useFallbackPng, setUseFallbackPng] = useState(false);

  const ringClass =
    surface === 'light'
      ? 'bg-[var(--ink-on-accent)]'
      : 'bg-transparent';

  return (
    <span
      className={`inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`arcade-brand-avatar relative inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full overflow-hidden ${ringClass} shrink-0`}
      >
        <picture className="block w-full h-full">
          {!useFallbackPng ? (
            <source
              type="image/webp"
              srcSet={PROFILE.brandLogoWebpSrcSet}
              sizes="(min-width: 768px) 44px, 36px"
            />
          ) : null}
          <img
            src={useFallbackPng ? PROFILE.brandLogoPngSrc : PROFILE.avatarWebpSrc}
            alt=""
            width={192}
            height={192}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setUseFallbackPng(true)}
            className="w-full h-full object-contain select-none pointer-events-none block"
          />
        </picture>
      </span>

      <span>{PROFILE.name}</span>
      <span aria-hidden="true" className="arcade-pixel-dot shrink-0" />
    </span>
  );
}
