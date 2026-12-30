import {useState} from 'react';
import {PROFILE} from '../../data/portfolio';

export interface BrandLogoProps {
  /** Surface color behind the logo mark (retained for API compatibility). */
  surface?: 'dark' | 'light';
  className?: string;
}

type LogoStage = 'webp' | 'png' | 'monogram';

export function BrandLogo({surface = 'dark', className = ''}: BrandLogoProps) {
  const [stage, setStage] = useState<LogoStage>('webp');

  const ringClass =
    surface === 'light'
      ? 'bg-[var(--ink-on-accent)] border-2 border-[var(--ink-on-accent)]'
      : 'bg-[var(--surface)] border-2 border-[var(--accent)]';

  const handleImgError = () => {
    setStage((prev) => (prev === 'webp' ? 'png' : 'monogram'));
  };

  return (
    <span
      className={`inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`arcade-brand-avatar relative inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full overflow-hidden ${ringClass} shrink-0`}
      >
        {stage === 'monogram' ? (
          <span className="w-full h-full rounded-full bg-[var(--bg)] text-[var(--accent)] font-display font-extrabold text-sm md:text-base flex items-center justify-center select-none">
            W
          </span>
        ) : (
          <picture className="block w-full h-full">
            {stage === 'webp' ? (
              <source
                type="image/webp"
                srcSet={PROFILE.brandLogoWebpSrcSet}
                sizes="(min-width: 768px) 44px, 36px"
              />
            ) : null}
            <img
              src={stage === 'webp' ? PROFILE.avatarWebpSrc : PROFILE.brandLogoPngSrc}
              alt=""
              width={192}
              height={192}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={handleImgError}
              className="w-full h-full object-cover select-none pointer-events-none block"
            />
          </picture>
        )}
      </span>

      <span>{PROFILE.name}</span>
      <span aria-hidden="true" className="arcade-pixel-dot shrink-0" />
    </span>
  );
}
