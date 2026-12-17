import {useState} from 'react';
import {ArrowUpRight, Globe} from 'lucide-react';
import {PROJECTS} from '../../data/portfolio';
import {Button3D} from '../ui/Button3D';
import {Reveal, SectionDivider} from '../ui/Reveal';

export function ProjectsSection() {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedIds((prev) => ({...prev, [id]: true}));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="arcade-section-light scroll-mt-20 pb-16 md:pb-24"
    >
      <SectionDivider text="03 PROJECTS · FLYING DRAGON FC · DHAKA FUTSAL SUPERCUP · LIVE BUILDS" />

      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 space-y-10 md:space-y-12">
        {/* Section Header */}
        <Reveal className="space-y-3 max-w-2xl">
          <p className="arcade-eyebrow tabular-nums">03 / Projects</p>
          <h2 id="projects-heading" className="arcade-section-title">
            Selected{' '}
            <span className="bg-[var(--bg)] text-[var(--accent)] px-2 inline-block">
              live work
            </span>
            .
          </h2>
          <p className="text-base sm:text-lg text-[var(--light-text-muted)] max-w-[56ch] leading-[1.6]">
            Websites I built myself and launched live, captured directly from their published pages.
          </p>
        </Reveal>

        {/* Balanced 2-Column Retro Arcade Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project, index) => {
            const hasFailed = Boolean(failedIds[project.id]);

            return (
              <Reveal key={project.id} staggerIndex={index} className="h-full">
                <article className="group arcade-card h-full overflow-hidden flex flex-col">
                  {/* Inverted White Screenshot Frame with Corner Brackets + Black Monospace Bar */}
                  <div className="relative bg-[var(--inverted-bg)] p-2.5 sm:p-3 border-b-2 border-[var(--bg)]">
                    <span aria-hidden="true" className="arcade-corner-tl" />
                    <span aria-hidden="true" className="arcade-corner-tr" />

                    <div className="relative aspect-video w-full overflow-hidden border-2 border-[var(--ink-on-accent)] bg-[var(--surface)]">
                      {!hasFailed ? (
                        <img
                          src={project.screenshotUrl}
                          srcSet={project.screenshotSrcSet}
                          sizes="(max-width: 1024px) 100vw, 520px"
                          alt={project.screenshotAlt}
                          width={project.width}
                          height={project.height}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(project.id)}
                          className="w-full h-full object-cover object-top transition-transform duration-150 ease-out motion-safe:group-hover:scale-[1.02]"
                        />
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

                  {/* Black Monospace Caption Strip */}
                  <div className="bg-[var(--bg)] border-b-2 border-[var(--bg)] px-5 py-2.5 flex items-center justify-between gap-2 font-mono text-xs tracking-wider uppercase">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-bold text-[var(--accent)] tabular-nums shrink-0">
                        {project.number}
                      </span>
                      <span aria-hidden="true" className="text-[var(--text-muted)]">
                        /
                      </span>
                      <span className="text-[var(--text-muted)] truncate">
                        {project.category}
                      </span>
                    </div>
                    <span className="text-[var(--text)] shrink-0 hidden sm:inline">
                      LIVE
                    </span>
                  </div>

                  {/* Card Copy & Action Footer */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--light-text)]">
                        {project.title}
                      </h3>

                      <p className="text-base text-[var(--light-text-muted)] leading-[1.6]">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-5 border-t-2 border-[var(--bg)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <span className="arcade-mono-caption break-all sm:break-normal">
                        {project.displayDomain}
                      </span>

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
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
