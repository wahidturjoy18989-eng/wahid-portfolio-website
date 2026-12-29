import {BotMessageSquare, Code2, Wrench} from 'lucide-react';
import {motion} from 'motion/react';
import {SKILL_GROUPS} from '../../data/portfolio';
import {MOTION_DURATION, MOTION_EASE, VIEWPORT_CONFIG} from '../../utils/motionTokens';
import {Reveal, SectionDivider} from '../ui/Reveal';
import {AlternatingReveal, SplitChars, SplitWords} from '../ui/motion';

const GROUP_ICONS = {
  frontend: Code2,
  tools: Wrench,
  automation: BotMessageSquare,
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 pb-16 md:pb-24 overflow-x-clip"
    >
      <SectionDivider text="04 SKILLS & TOOLS · FRONTEND · TOOLS & DEPLOYMENT · AI & AUTOMATION" />

      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 space-y-10 md:space-y-12">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <Reveal direction="left" distance={16}>
            <p className="arcade-eyebrow tabular-nums">04 / Skills &amp; Tools</p>
          </Reveal>
          <h2 id="skills-heading" className="arcade-section-title">
            <SplitWords text="Core stack and" stagger={0.032} />{' '}
            <SplitChars
              text="everyday"
              delay={0.08}
              stagger={0.018}
              duration={0.42}
              className="text-[var(--accent)]"
            />{' '}
            <SplitChars
              text="tools"
              delay={0.16}
              stagger={0.02}
              duration={0.42}
              className="text-[var(--accent)]"
            />
            .
          </h2>
          <Reveal delay={0.16} distance={16}>
            <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-[56ch] leading-[1.6]">
              The technologies, deployment workflow, and automation capabilities I use to build client websites.
            </p>
          </Reveal>
        </div>

        {/* Retro Arcade Divided Ledger with Scroll-Drawn Horizontal Dividers */}
        <div className="relative">
          <motion.span
            aria-hidden="true"
            initial={{scaleX: 0}}
            whileInView={{scaleX: 1}}
            viewport={VIEWPORT_CONFIG}
            transition={{duration: MOTION_DURATION.lineDraw, ease: MOTION_EASE.editorial}}
            className="block h-[2px] w-full bg-[var(--border-strong)] origin-left"
          />

          <div className="divide-y divide-[var(--border)]">
            {SKILL_GROUPS.map((group, groupIndex) => {
              const Icon = GROUP_ICONS[group.id];

              return (
                <div
                  key={group.id}
                  className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                >
                  {/* Category Heading Column */}
                  <AlternatingReveal
                    index={groupIndex}
                    distance={22}
                    scaleFrom={0.97}
                    className="lg:col-span-4 space-y-2"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl font-extrabold text-[var(--accent)] tabular-nums leading-none">
                        {group.number}
                      </span>
                      <span className="w-8 h-8 border-2 border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--accent)]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text)]">
                      {group.label}
                    </h3>
                  </AlternatingReveal>

                  {/* Alternating Left/Right Skill Cards */}
                  <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {group.items.map((item, itemIndex) => (
                      <li key={item}>
                        <AlternatingReveal
                          index={itemIndex}
                          distance={24}
                          scaleFrom={0.96}
                          stepSec={0.07}
                        >
                          <div className="group arcade-card min-h-[54px] px-5 py-3.5 flex items-center justify-between gap-3">
                            <span className="text-base font-semibold text-[var(--text)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                              {item}
                            </span>
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 shrink-0 bg-[var(--accent)] transition-transform duration-150 group-hover:scale-150"
                            />
                          </div>
                        </AlternatingReveal>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <motion.span
            aria-hidden="true"
            initial={{scaleX: 0}}
            whileInView={{scaleX: 1}}
            viewport={VIEWPORT_CONFIG}
            transition={{
              duration: MOTION_DURATION.lineDraw,
              delay: 0.12,
              ease: MOTION_EASE.editorial,
            }}
            className="block h-[2px] w-full bg-[var(--border-strong)] origin-left"
          />
        </div>
      </div>
    </section>
  );
}
