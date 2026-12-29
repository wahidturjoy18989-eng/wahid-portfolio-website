import {
  ArrowUpRight,
  BotMessageSquare,
  Globe,
  LayoutTemplate,
  Megaphone,
  MessageCircle,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import {
  SERVICES,
  WHATSAPP_URL,
  buildWhatsAppServiceUrl,
} from '../../data/portfolio';
import {Button3D} from '../ui/Button3D';
import {Reveal, SectionDivider} from '../ui/Reveal';
import {
  AmbientAtmosphere,
  MagneticWrap,
  SplitChars,
  SplitWords,
  StickyCardStack,
  StickyStackCard,
} from '../ui/motion';

const SERVICE_ICONS = {
  '01': Globe,
  '02': LayoutTemplate,
  '03': SlidersHorizontal,
  '04': BotMessageSquare,
  '05': ShoppingBag,
  '06': Megaphone,
} as const;

const SERVICES_DESKTOP_OFFSETS = {
  baseTopPx: 98,
  stepPx: 44,
  maxStackOffsetPx: 220,
};

const SERVICES_MOBILE_OFFSETS = {
  baseTopPx: 86,
  stepPx: 14,
  maxStackOffsetPx: 70,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-x-clip scroll-mt-20 pb-16 md:pb-24"
    >
      <SectionDivider text="02 SERVICES · BUSINESS WEBSITES · LANDING PAGES · ADMIN PANELS · WHATSAPP AGENTS" />

      <div className="relative">
        <AmbientAtmosphere variant="services" />

        <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 space-y-10 md:space-y-12">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <Reveal direction="left" distance={16}>
                <p className="arcade-eyebrow tabular-nums">02 / Services</p>
              </Reveal>
              <h2 id="services-heading" className="arcade-section-title">
                <SplitWords text="What I build for" stagger={0.045} />{' '}
                <SplitChars
                  text="small"
                  delay={0.14}
                  stagger={0.03}
                  className="text-[var(--accent)]"
                />{' '}
                <SplitChars
                  text="businesses"
                  delay={0.22}
                  stagger={0.024}
                  className="text-[var(--accent)]"
                />
                .
              </h2>
              <Reveal delay={0.16} distance={16}>
                <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-[56ch] leading-[1.6]">
                  Practical digital solutions tailored to help your business look credible, serve customers faster, and grow online.
                </p>
              </Reveal>
            </div>

            <Reveal direction="right" delay={0.12} className="w-full sm:w-auto shrink-0">
              <MagneticWrap strength={7} className="w-full sm:w-auto">
                <Button3D
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button3D>
              </MagneticWrap>
            </Reveal>
          </div>

          {/* 6-Service Progressive Sticky Scroll Stack */}
          <StickyCardStack
            total={SERVICES.length}
            tone="dark"
            desktopOffsets={SERVICES_DESKTOP_OFFSETS}
            mobileOffsets={SERVICES_MOBILE_OFFSETS}
            className="max-w-[960px] mx-auto"
          >
            {SERVICES.map((service, index) => {
              const Icon =
                SERVICE_ICONS[service.number as keyof typeof SERVICE_ICONS] ?? Globe;
              const totalLabel = String(SERVICES.length).padStart(2, '0');

              return (
                <StickyStackCard
                  key={service.number}
                  index={index}
                  spacerClassName="h-12 sm:h-20 md:h-24"
                >
                  <article className="group arcade-card overflow-hidden flex flex-col bg-[var(--surface)]">
                    {/* Slim Indexed Header Rail (stays readable when fanned beneath later cards) */}
                    <div className="h-[42px] px-5 sm:px-7 bg-[var(--bg)] border-b-2 border-[var(--border)] flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-bold text-[var(--accent)] tabular-nums shrink-0">
                          {service.number}
                        </span>
                        <span aria-hidden="true" className="text-[var(--text-muted)]">
                          /
                        </span>
                        <span className="text-[var(--text)] font-semibold truncate">
                          {service.title}
                        </span>
                      </div>
                      <span className="text-[var(--text-muted)] tabular-nums shrink-0 hidden sm:inline">
                        {service.number} / {totalLabel}
                      </span>
                    </div>

                    {/* Wide Editorial Body */}
                    <div className="p-6 sm:p-8 lg:p-9 md:min-h-[212px] flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8">
                      <div className="space-y-4 max-w-xl">
                        <div className="flex items-center gap-4">
                          <span className="w-11 h-11 shrink-0 border-2 border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--accent)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:-rotate-6 group-hover:scale-105">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text)] leading-[1.1]">
                            {service.title}
                          </h3>
                        </div>

                        <p className="text-base sm:text-[1.0625rem] text-[var(--text-muted)] leading-[1.6]">
                          {service.description}
                        </p>
                      </div>

                      <div className="pt-5 md:pt-0 border-t md:border-t-0 md:border-l border-[var(--border)] md:pl-8 flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-4 shrink-0 md:min-w-[228px]">
                        <span className="arcade-mono-caption uppercase text-[var(--accent)] md:text-right">
                          {service.outcome}
                        </span>

                        <MagneticWrap strength={5} className="w-full sm:w-auto shrink-0">
                          <Button3D
                            href={buildWhatsAppServiceUrl(service.title)}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="secondary"
                            size="sm"
                            aria-label={`Ask about ${service.title} on WhatsApp`}
                            className="w-full sm:w-auto shrink-0"
                          >
                            <span>Inquire</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </Button3D>
                        </MagneticWrap>
                      </div>
                    </div>
                  </article>
                </StickyStackCard>
              );
            })}
          </StickyCardStack>
        </div>
      </div>
    </section>
  );
}
