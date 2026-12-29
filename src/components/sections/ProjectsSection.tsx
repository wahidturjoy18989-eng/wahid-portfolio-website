import {useState} from 'react';
import {ArrowUpRight, Globe, MessageCircle} from 'lucide-react';
import {
  EMAIL_ADDRESS,
  EMAIL_MAILTO,
  PROFILE,
  PROJECTS,
  WHATSAPP_URL,
} from '../../data/portfolio';
import {Button3D} from '../ui/Button3D';
import {Reveal, SectionDivider} from '../ui/Reveal';
import {EmailBrandIcon} from '../ui/SocialIconDock';
import {
  HorizontalShowcase,
  MagneticWrap,
  SplitChars,
  SplitWords,
  TiltCard,
} from '../ui/motion';

export function ProjectsSection() {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedIds((prev) => ({...prev, [id]: true}));
  };

  const panelLabels = [
    ...PROJECTS.map((project) => project.title),
    'Start your project',
  ];

  const headerContent = (
    <div className="space-y-2.5 max-w-2xl">
      <Reveal direction="left" distance={16}>
        <p className="arcade-eyebrow tabular-nums">03 / Projects</p>
      </Reveal>
      <h2 id="projects-heading" className="arcade-section-title">
        <SplitWords text="Selected" />{' '}
        <SplitChars
          text="live"
          delay={0.24}
          className="text-[var(--accent)]"
        />{' '}
        <SplitChars
          text="work"
          delay={0.42}
          className="text-[var(--accent)]"
        />
        .
      </h2>
      <Reveal delay={0.48}>
        <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-[54ch] leading-[1.55]">
          Websites I built myself and launched live, captured directly from their published pages.
        </p>
      </Reveal>
    </div>
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-x-clip scroll-mt-20"
    >
      <SectionDivider text="03 PROJECTS · FLYING DRAGON FC · DHAKA FUTSAL SUPERCUP · LIVE BUILDS" />

      <HorizontalShowcase
        header={headerContent}
        ariaLabel="Selected live websites showcase"
        panelLabels={panelLabels}
      >
        {PROJECTS.map((project) => {
          const hasFailed = Boolean(failedIds[project.id]);

          return (
            <TiltCard
              key={project.id}
              maxDeg={2.2}
              showSheen={false}
              surface="dark"
              className="h-full"
            >
              <article className="group arcade-card h-full overflow-hidden flex flex-col bg-[var(--surface)]">
                {/* Top Dark Monospace Caption Strip */}
                <div className="h-[42px] bg-[var(--bg)] border-b-2 border-[var(--border)] px-5 sm:px-6 flex items-center justify-between gap-2 font-mono text-xs tracking-wider uppercase shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-bold text-[var(--accent)] tabular-nums shrink-0">
                      {project.number}
                    </span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      /
                    </span>
                    <span className="text-[var(--text)] truncate">
                      {project.category}
                    </span>
                  </div>
                  <span className="text-[var(--text-muted)] shrink-0 hidden sm:inline">
                    LIVE
                  </span>
                </div>

                {/* Balanced Horizontal Split Layout (stacked cleanly on mobile & portrait tablet) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 flex-1">
                  {/* Dark Screenshot Frame with Corner Brackets & Horizontal Parallax */}
                  <div className="relative lg:col-span-7 bg-[var(--bg)] p-2.5 sm:p-3.5 border-b-2 lg:border-b-0 lg:border-r-2 border-[var(--border)] flex items-center">
                    <span aria-hidden="true" className="arcade-corner-tl" />
                    <span aria-hidden="true" className="arcade-corner-tr" />

                    <div className="relative aspect-video w-full overflow-hidden border-2 border-[var(--border)] bg-[var(--surface)]">
                      {!hasFailed ? (
                        <div
                          data-showcase-parallax
                          className="w-full h-full will-change-transform scale-[1.12]"
                        >
                          <img
                            src={project.screenshotUrl}
                            srcSet={project.screenshotSrcSet}
                            sizes="(max-width: 767px) 86vw, (max-width: 1023px) 72vw, 560px"
                            alt={project.screenshotAlt}
                            width={project.width}
                            height={project.height}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(project.id)}
                            className="w-full h-full object-cover object-top select-none transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] motion-safe:group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-[var(--surface)]">
                          <Globe
                            className="w-6 h-6 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <p className="font-display text-lg font-bold text-[var(--text)]">
                            {project.title}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Copy & Action Column */}
                  <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-6 bg-[var(--surface)]">
                    <div className="space-y-3">
                      <h3 className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-[var(--text)] leading-[1.1]">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[var(--text-muted)] leading-[1.6]">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--border)] flex flex-col gap-3.5 items-start">
                      <span className="arcade-mono-caption text-[11px] sm:text-xs whitespace-nowrap overflow-hidden text-ellipsis max-w-full">
                        {project.displayDomain}
                      </span>

                      <MagneticWrap strength={5} className="w-full sm:w-auto shrink-0">
                        <Button3D
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          size="sm"
                          aria-label={`Visit ${project.title} live website in a new tab`}
                          className="w-full sm:w-auto shrink-0"
                        >
                          <span>Visit Live Site</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </Button3D>
                      </MagneticWrap>
                    </div>
                  </div>
                </div>
              </article>
            </TiltCard>
          );
        })}

        {/* Closing Showcase Panel (Uses only factual existing contact details) */}
        <article className="group arcade-card h-full overflow-hidden flex flex-col bg-[var(--surface)]">
          <div className="h-[42px] bg-[var(--bg)] border-b-2 border-[var(--border)] px-5 sm:px-6 flex items-center justify-between gap-2 font-mono text-xs tracking-wider uppercase shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-bold text-[var(--accent)] tabular-nums shrink-0">
                03
              </span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">
                /
              </span>
              <span className="text-[var(--text)] truncate">Next Build</span>
            </div>
            <span className="text-[var(--accent)] shrink-0 hidden sm:inline">
              OPEN
            </span>
          </div>

          <div className="flex-1 p-6 sm:p-10 md:p-12 flex flex-col justify-between gap-8 bg-[var(--surface)]">
            <div className="space-y-4 max-w-xl">
              <p className="arcade-eyebrow">
                {PROFILE.brand} &middot; {PROFILE.location}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text)] leading-[1.08]">
                Have a small business project in mind?
              </h3>
              <p className="text-base text-[var(--text-muted)] leading-[1.6]">
                Reach out directly on WhatsApp or by email to discuss what you need for your next website.
              </p>
            </div>

            <div className="pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
              <MagneticWrap strength={6} className="w-full sm:w-auto shrink-0">
                <Button3D
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Button3D>
              </MagneticWrap>

              <MagneticWrap strength={5} className="w-full sm:w-auto shrink-0">
                <Button3D
                  href={EMAIL_MAILTO}
                  variant="secondary"
                  size="sm"
                  aria-label={`Send an email to ${EMAIL_ADDRESS}`}
                  className="w-full sm:w-auto"
                >
                  <EmailBrandIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{EMAIL_ADDRESS}</span>
                </Button3D>
              </MagneticWrap>
            </div>
          </div>
        </article>
      </HorizontalShowcase>
    </section>
  );
}
