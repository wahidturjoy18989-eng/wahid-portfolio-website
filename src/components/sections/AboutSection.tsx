import {ABOUT_CONTENT} from '../../data/portfolio';
import {Reveal, SectionDivider} from '../ui/Reveal';
import {AlternatingReveal, SplitChars, SplitWords} from '../ui/motion';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 pb-16 md:pb-24 overflow-x-clip"
    >
      <SectionDivider text="01 ABOUT · WEBCRAFT AFRICA · BANGLADESH · SMALL BUSINESS WEBSITES" />

      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Neon Lime Eyebrow, Word+Char Heading & Alternating Fact Grid */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <Reveal direction="left" distance={16}>
                <p className="arcade-eyebrow tabular-nums">
                  {ABOUT_CONTENT.index} / {ABOUT_CONTENT.kicker}
                </p>
              </Reveal>
              <h2 id="about-heading" className="arcade-section-title">
                <SplitWords text="Independent web craft built for" stagger={0.045} />{' '}
                <SplitChars
                  text="small"
                  delay={0.18}
                  stagger={0.028}
                  className="text-[var(--accent)]"
                />{' '}
                <SplitChars
                  text="businesses"
                  delay={0.26}
                  stagger={0.022}
                  className="text-[var(--accent)]"
                />
                .
              </h2>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 border-2 border-[var(--border-strong)] bg-[var(--border)] gap-px shadow-[6px_6px_0_var(--border)] overflow-hidden">
              {ABOUT_CONTENT.facts.map((fact, index) => (
                <AlternatingReveal
                  key={fact.label}
                  index={index}
                  distance={24}
                  scaleFrom={0.96}
                  stepSec={0.075}
                  className="bg-[var(--surface)] p-5 flex flex-col-reverse justify-between gap-2 transition-colors duration-150 hover:bg-[#19191E]"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider font-semibold text-[var(--accent)]">
                    {fact.label}
                  </dt>
                  <dd className="m-0 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text)] leading-tight">
                    {fact.value}
                  </dd>
                </AlternatingReveal>
              ))}
            </dl>
          </div>

          {/* Right Column: Alternating Editorial Copy & Highlighted Quote Panel */}
          <div className="lg:col-span-7 space-y-6 lg:pt-6">
            <AlternatingReveal index={1} distance={24} stepSec={0.08}>
              <p className="text-lg sm:text-2xl font-semibold tracking-tight leading-snug text-[var(--text)] max-w-[54ch]">
                {ABOUT_CONTENT.lead}
              </p>
            </AlternatingReveal>

            <AlternatingReveal index={2} distance={28} scaleFrom={0.97} stepSec={0.08}>
              <blockquote className="arcade-card p-6 sm:p-8 bg-[var(--surface)]">
                <p className="font-display text-xl sm:text-[1.65rem] font-bold leading-[1.25] tracking-tight text-[var(--text)]">
                  &ldquo;{ABOUT_CONTENT.requiredSentence}&rdquo;
                </p>
              </blockquote>
            </AlternatingReveal>

            <AlternatingReveal index={3} distance={24} stepSec={0.08}>
              <p className="text-base sm:text-lg text-[var(--text-muted)] leading-[1.6] max-w-[60ch]">
                {ABOUT_CONTENT.closing}
              </p>
            </AlternatingReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
