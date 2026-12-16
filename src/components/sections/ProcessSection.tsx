import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  MessageCircle,
  Rocket,
} from 'lucide-react';
import {PROCESS_STEPS, WHATSAPP_URL} from '../../data/portfolio';
import {Button3D} from '../ui/Button3D';
import {Reveal, SectionDivider} from '../ui/Reveal';

const STEP_ICONS = {
  '01': MessageCircle,
  '02': Compass,
  '03': Code2,
  '04': CheckCircle2,
  '05': Rocket,
} as const;

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="arcade-section-light scroll-mt-20 pb-16 md:pb-24"
    >
      <SectionDivider text="05 HOW I WORK · DISCUSSION · PLANNING & DESIGN · BUILDING · REVIEW · LAUNCH" />

      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column: Section Intro + Primary WhatsApp CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <Reveal className="space-y-3">
              <p className="arcade-eyebrow tabular-nums">05 / How I Work</p>
              <h2 id="process-heading" className="arcade-section-title">
                A clear path from{' '}
                <span className="bg-[var(--bg)] text-[var(--accent)] px-2 inline-block">
                  idea
                </span>{' '}
                to launch.
              </h2>
              <p className="text-base sm:text-lg text-[var(--light-text-muted)] max-w-[46ch] leading-[1.6]">
                Five straightforward steps so you always know what comes next, from our first WhatsApp message to going live.
              </p>
            </Reveal>

            <Reveal staggerIndex={1}>
              <Button3D
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Start on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button3D>
            </Reveal>
          </div>

          {/* Right Column: Connected 01 -> 05 Retro Arcade Stepper */}
          <ol className="lg:col-span-7">
            {PROCESS_STEPS.map((step, index) => {
              const Icon =
                STEP_ICONS[step.number as keyof typeof STEP_ICONS] ?? Compass;
              const isLast = index === PROCESS_STEPS.length - 1;

              return (
                <li
                  key={step.number}
                  className={`group relative ${isLast ? 'pb-0' : 'pb-5 sm:pb-6'}`}
                >
                  {/* Vertical connector between sequential steps */}
                  {!isLast ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-[1.3125rem] top-11 bottom-0 w-[2px] bg-[var(--bg)]"
                    />
                  ) : null}

                  <Reveal staggerIndex={index} className="relative pl-14 sm:pl-16">
                    {/* Sharp Square Numbered Step Node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 w-11 h-11 border-2 border-[var(--bg)] bg-[var(--bg)] flex items-center justify-center font-mono text-sm font-bold text-[var(--accent)] tabular-nums shadow-[4px_4px_0_var(--accent)] transition-all duration-150 group-hover:bg-[var(--accent)] group-hover:text-[var(--ink-on-accent)] group-hover:border-[var(--bg)]"
                    >
                      {step.number}
                    </span>

                    <article className="arcade-card p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--light-text)]">
                          <span className="sr-only">Step {step.number}: </span>
                          {step.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="w-8 h-8 border-2 border-[var(--bg)] bg-[var(--bg)] text-[var(--accent)] flex items-center justify-center shrink-0"
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                      </div>

                      <p className="mt-2.5 text-base text-[var(--light-text-muted)] leading-[1.6]">
                        {step.description}
                      </p>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
