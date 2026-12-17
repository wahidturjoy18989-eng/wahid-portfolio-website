import {ABOUT_CONTENT} from '../../data/portfolio';
import {Reveal, SectionDivider} from '../ui/Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="arcade-section-light scroll-mt-20 pb-16 md:pb-24"
    >
      <SectionDivider text="01 ABOUT · WEBCRAFT AFRICA · BANGLADESH · SMALL BUSINESS WEBSITES" />

      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Black-Badged Eyebrow, Huge Black Heading & Divided Stat Block Grid */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal className="space-y-3">
              <p className="arcade-eyebrow tabular-nums">
                {ABOUT_CONTENT.index} / {ABOUT_CONTENT.kicker}
              </p>
              <h2 id="about-heading" className="arcade-section-title">
                {ABOUT_CONTENT.heading}
              </h2>
            </Reveal>

            <Reveal staggerIndex={1}>
              <dl className="grid grid-cols-1 sm:grid-cols-2 border-2 border-[var(--bg)] bg-[var(--bg)] gap-px shadow-[6px_6px_0_var(--bg)]">
                {ABOUT_CONTENT.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="bg-[var(--inverted-bg)] p-5 flex flex-col-reverse justify-between gap-2 transition-colors duration-150 hover:bg-[var(--inverted-bg)]"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider font-semibold text-[var(--light-text-muted)]">
                      {fact.label}
                    </dt>
                    <dd className="m-0 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--light-text)] leading-tight">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Right Column: Editorial Copy & Highlighted WebCraft Africa Arcade Panel */}
          <div className="lg:col-span-7 space-y-6 lg:pt-6">
            <Reveal staggerIndex={1}>
              <p className="text-lg sm:text-2xl font-semibold tracking-tight leading-snug text-[var(--light-text)] max-w-[54ch]">
                {ABOUT_CONTENT.lead}
              </p>
            </Reveal>

            <Reveal staggerIndex={2}>
              <blockquote className="arcade-card p-6 sm:p-8">
                <p className="font-display text-xl sm:text-[1.65rem] font-bold leading-[1.25] tracking-tight text-[var(--light-text)]">
                  &ldquo;{ABOUT_CONTENT.requiredSentence}&rdquo;
                </p>
              </blockquote>
            </Reveal>

            <Reveal staggerIndex={3}>
              <p className="text-base sm:text-lg text-[var(--light-text-muted)] leading-[1.6] max-w-[60ch]">
                {ABOUT_CONTENT.closing}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
