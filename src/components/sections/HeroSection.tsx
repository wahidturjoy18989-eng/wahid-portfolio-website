import {useState} from 'react';
import {ArrowDown, ArrowUpRight} from 'lucide-react';
import {
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SERVICES,
  WHATSAPP_URL,
} from '../../data/portfolio';
import {AnimatedCounter} from '../ui/AnimatedCounter';
import {Button3D} from '../ui/Button3D';
import {Reveal} from '../ui/Reveal';
import {WhatsAppBrandIcon} from '../ui/SocialIconDock';
import {
  AmbientAtmosphere,
  ImageAperture,
  MagneticWrap,
  SplitChars,
  SplitWords,
  TiltCard,
} from '../ui/motion';

interface HeroSectionProps {
  heroReady?: boolean;
  onNavigate?: () => void;
}

const HERO_STATS = [
  {
    id: 'projects',
    value: PROJECTS.length,
    padLength: 2,
    label: 'Projects',
    href: '#projects',
    ariaLabel: `${PROJECTS.length} live projects — jump to Projects section`,
    delayMs: 120,
  },
  {
    id: 'services',
    value: SERVICES.length,
    padLength: 2,
    label: 'Services',
    href: '#services',
    ariaLabel: `${SERVICES.length} services offered — jump to Services section`,
    delayMs: 220,
  },
  {
    id: 'process',
    value: PROCESS_STEPS.length,
    padLength: 2,
    label: 'Process',
    href: '#process',
    ariaLabel: `${PROCESS_STEPS.length} process steps — jump to Process section`,
    delayMs: 320,
  },
] as const;

export function HeroSection({heroReady = true, onNavigate}: HeroSectionProps) {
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
      className="relative overflow-x-clip"
    >
      <AmbientAtmosphere variant="hero" />

      <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-8 pb-14 md:pt-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-10">
          {/* Left Column: Kinetic Typography Headline, Monospace Eyebrow & Magnetic CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal immediate ready={heroReady} className="space-y-2.5">
              <div aria-hidden="true" className="flex items-center gap-2.5">
                <span className="arcade-stat-badge arcade-stat-badge--accent font-mono text-xs font-bold tracking-wider uppercase bg-[var(--accent)] text-[var(--ink-on-accent)] px-2 py-0.5 select-none">
                  <AnimatedCounter
                    target={1}
                    padLength={2}
                    prefix="PLAYER "
                    active={heroReady}
                    durationMs={680}
                  />
                </span>
                <span
                  data-ready={heroReady ? 'true' : 'false'}
                  className="arcade-stat-badge arcade-stat-badge--meter relative overflow-hidden font-mono text-xs tracking-wider border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] px-2 py-0.5 select-none"
                >
                  <AnimatedCounter
                    target={100}
                    prefix="HP "
                    suffix="/100"
                    active={heroReady}
                    durationMs={960}
                    delayMs={90}
                  />
                  <span aria-hidden="true" className="arcade-hp-bar" />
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

            <h1 id="hero-heading" className="arcade-hero-title max-w-3xl">
              <SplitWords
                text="Editorial clarity &"
                immediate
                ready={heroReady}
                delay={0.04}
                stagger={0.05}
              />{' '}
              <SplitChars
                text="tactile"
                immediate
                ready={heroReady}
                delay={0.18}
                stagger={0.036}
                className="text-[var(--accent)]"
              />{' '}
              <SplitWords
                text="web craft for growing businesses."
                immediate
                ready={heroReady}
                delay={0.28}
                stagger={0.045}
              />
            </h1>

            <Reveal immediate ready={heroReady} delay={0.34}>
              <p className="text-base sm:text-lg leading-[1.6] text-[var(--text-muted)] max-w-[54ch]">
                {PROFILE.oneLineIdentity}
              </p>
            </Reveal>

            <Reveal
              immediate
              ready={heroReady}
              delay={0.42}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-2"
            >
              <MagneticWrap strength={7} className="w-full sm:w-auto">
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
              </MagneticWrap>

              <MagneticWrap strength={6} className="w-full sm:w-auto">
                <Button3D
                  href="#projects"
                  variant="secondary"
                  onClick={onNavigate}
                  className="w-full sm:w-auto"
                >
                  <span>View Projects</span>
                  <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button3D>
              </MagneticWrap>
            </Reveal>

            {/* Verified Portfolio Statistics Cards with Alternating Entrances, Counter Roll-Up & Hover Micro-Interactions */}
            <div className="pt-2 max-w-xl">
              <ul
                aria-label="Portfolio overview"
                className="grid grid-cols-3 gap-2.5 sm:gap-3.5 list-none m-0 p-0"
              >
                {HERO_STATS.map((stat, statIndex) => {
                  const statDir =
                    statIndex === 0 ? 'left' : statIndex === 1 ? 'scale' : 'right';

                  return (
                    <li key={stat.id} className="min-w-0">
                      <Reveal
                        immediate
                        ready={heroReady}
                        direction={statDir}
                        distance={14}
                        delay={0.48 + statIndex * 0.06}
                      >
                        <a
                          href={stat.href}
                          onClick={onNavigate}
                          aria-label={stat.ariaLabel}
                          className="group arcade-stat-card relative flex flex-col justify-between gap-1.5 sm:gap-2 p-3 sm:p-4 min-h-[76px] sm:min-h-[86px] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-3"
                        >
                          <span aria-hidden="true" className="arcade-stat-card-bar" />
                          <div className="flex items-start justify-between gap-1">
                            <span className="arcade-stat-card-value font-display text-2xl sm:text-[1.9rem] font-extrabold leading-none tracking-[-0.03em] text-[var(--text)]">
                              <AnimatedCounter
                                target={stat.value}
                                padLength={stat.padLength}
                                active={heroReady}
                                durationMs={850}
                                delayMs={stat.delayMs}
                              />
                            </span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="arcade-stat-card-arrow w-3.5 h-3.5 shrink-0 text-[var(--text-muted)]"
                            />
                          </div>
                          <span className="font-mono text-[10px] sm:text-xs font-medium tracking-[0.04em] sm:tracking-[0.06em] uppercase text-[var(--text-muted)] truncate">
                            {stat.label}
                          </span>
                        </a>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Column: 3D Tilt Inverted Frame + Aperture Reveal & Parallax Portrait */}
          <Reveal
            immediate
            ready={heroReady}
            direction="scale"
            delay={0.14}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px]">
              <TiltCard maxDeg={4.5} showSheen={false} surface="dark">
                <div className="arcade-frame w-full">
                  <span aria-hidden="true" className="arcade-corner-tl" />
                  <span aria-hidden="true" className="arcade-corner-tr" />

                  <div className="relative aspect-[4/4.1] w-full overflow-hidden flex items-end justify-center bg-[var(--surface)]">
                    {/* Outer slowly rotating dashed ring */}
                    <div
                      aria-hidden="true"
                      className="arcade-hero-ring-spin pointer-events-none absolute bottom-[8%] w-[82%] aspect-square rounded-full border-2 border-dashed border-[var(--border-strong)]/30"
                    />

                    {/* Solid neon lime circle behind subject */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[12%] w-[70%] aspect-square rounded-full bg-[var(--accent)] border-2 border-[var(--bg)]"
                    />

                    {portraitSrc ? (
                      <ImageAperture
                        immediate
                        ready={heroReady}
                        delay={0.16}
                        parallaxRange={28}
                        className="relative z-10 w-full h-full"
                      >
                        <picture className="block w-full h-full">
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
                      </ImageAperture>
                    ) : (
                      <div className="relative z-10 text-center p-6 font-mono text-sm text-[var(--text-muted)]">
                        Portrait image unavailable.
                      </div>
                    )}
                  </div>

                  {/* Black monospace caption bar at bottom */}
                  <div className="bg-[var(--bg)] text-[var(--text)] border-t-2 border-[var(--border)] px-4 py-3 flex items-center justify-between gap-3 font-mono text-xs tracking-wider uppercase">
                    <span className="font-bold truncate">
                      {PROFILE.name} &middot; {PROFILE.brand}
                    </span>
                    <span className="text-[var(--accent)] shrink-0">
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
