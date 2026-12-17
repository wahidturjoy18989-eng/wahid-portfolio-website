import {useState} from 'react';
import {ArrowDown, ArrowUpRight} from 'lucide-react';
import {PROFILE, WHATSAPP_URL} from '../../data/portfolio';
import {Button3D} from '../ui/Button3D';
import {Reveal} from '../ui/Reveal';
import {WhatsAppBrandIcon} from '../ui/SocialIconDock';

interface HeroSectionProps {
  heroReady?: boolean;
}

export function HeroSection({heroReady = true}: HeroSectionProps) {
  const [candidateIdx, setCandidateIdx] = useState(0);
  const portraitSrc = PROFILE.portraitCandidates[candidateIdx] ?? null;

  const handlePortraitError = () => {
    if (candidateIdx < PROFILE.portraitCandidates.length - 1) {
      setCandidateIdx((prev) => prev + 1);
    } else {
      setCandidateIdx(PROFILE.portraitCandidates.length);
    }
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-8 pb-14 md:pt-14 md:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10">
        {/* Left Column: Heavy Geometric Headline, Monospace Eyebrow & Sharp Offset CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <Reveal immediate ready={heroReady} className="space-y-2.5">
            <div aria-hidden="true" className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold tracking-wider uppercase bg-[var(--accent)] text-[var(--ink-on-accent)] px-2 py-0.5">
                PLAYER 01
              </span>
              <span className="font-mono text-xs tracking-wider border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] px-2 py-0.5">
                HP 100/100
              </span>
            </div>
            <p className="arcade-eyebrow flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{PROFILE.role}</span>
              <span aria-hidden="true">/</span>
              <span>{PROFILE.brand}</span>
              <span aria-hidden="true">/</span>
              <span>{PROFILE.location}</span>
            </p>
          </Reveal>

          <Reveal immediate ready={heroReady} staggerIndex={1}>
            <h1 id="hero-heading" className="arcade-hero-title max-w-3xl">
              Editorial clarity &amp;{' '}
              <span className="text-[var(--accent)]">tactile</span> web craft for
              growing businesses.
            </h1>
          </Reveal>

          <Reveal immediate ready={heroReady} staggerIndex={2}>
            <p className="text-base sm:text-lg leading-[1.6] text-[var(--text-muted)] max-w-[54ch]">
              {PROFILE.oneLineIdentity}
            </p>
          </Reveal>

          <Reveal
            immediate
            ready={heroReady}
            staggerIndex={3}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-2"
          >
            <Button3D
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              aria-label="Get in touch with Wahid on WhatsApp"
              className="w-full sm:w-auto"
            >
              <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
              <span>Get in touch</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button3D>

            <Button3D
              href="#projects"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button3D>
          </Reveal>
        </div>

        {/* Right Column: Inverted White Frame with Corner Brackets, Lime Circle, Dashed Ring & Black Monospace Bar */}
        <Reveal
          immediate
          ready={heroReady}
          staggerIndex={2}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="arcade-frame w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px]">
            <span aria-hidden="true" className="arcade-corner-tl" />
            <span aria-hidden="true" className="arcade-corner-tr" />

            <div className="relative aspect-[4/4.1] w-full overflow-hidden flex items-end justify-center bg-[var(--inverted-bg)]">
              {/* Outer dashed ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[8%] w-[82%] aspect-square rounded-full border-2 border-dashed border-[var(--ink-on-accent)]/40"
              />

              {/* Solid neon lime circle behind subject */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[12%] w-[70%] aspect-square rounded-full bg-[var(--accent)] border-2 border-[var(--ink-on-accent)]"
              />

              {portraitSrc ? (
                <picture className="relative z-10 w-full h-full block">
                  {candidateIdx === 0 ? (
                    <source
                      type="image/webp"
                      srcSet={PROFILE.heroWebpSrcSet}
                      sizes="(max-width: 640px) 360px, 420px"
                    />
                  ) : null}
                  <img
                    src={portraitSrc}
                    alt="Portrait of Wahid, freelance web developer and founder of WebCraft Africa"
                    width={800}
                    height={1067}
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={handlePortraitError}
                    className="w-full h-full object-cover object-[50%_76%] select-none"
                  />
                </picture>
              ) : (
                <div className="relative z-10 text-center p-6 font-mono text-sm text-[var(--inverted-text)]">
                  Portrait image unavailable.
                </div>
              )}
            </div>

            {/* Black monospace caption bar at bottom */}
            <div className="bg-[var(--bg)] text-[var(--text)] border-t-2 border-[var(--ink-on-accent)] px-4 py-3 flex items-center justify-between gap-3 font-mono text-xs tracking-wider uppercase">
              <span className="font-bold truncate">
                {PROFILE.name} &middot; {PROFILE.brand}
              </span>
              <span className="text-[var(--accent)] shrink-0">
                {PROFILE.location}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
