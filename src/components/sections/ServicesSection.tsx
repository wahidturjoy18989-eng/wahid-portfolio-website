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

const SERVICE_ICONS = {
  '01': Globe,
  '02': LayoutTemplate,
  '03': SlidersHorizontal,
  '04': BotMessageSquare,
  '05': ShoppingBag,
  '06': Megaphone,
} as const;

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 pb-16 md:pb-24"
    >
      <SectionDivider text="02 SERVICES · BUSINESS WEBSITES · LANDING PAGES · ADMIN PANELS · WHATSAPP AGENTS" />

      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 space-y-10 md:space-y-12">
        {/* Section Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="arcade-eyebrow tabular-nums">02 / Services</p>
            <h2 id="services-heading" className="arcade-section-title">
              What I build for{' '}
              <span className="text-[var(--accent)]">small businesses</span>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-[56ch] leading-[1.6]">
              Practical digital solutions tailored to help your business look credible, serve customers faster, and grow online.
            </p>
          </div>

          <div className="w-full sm:w-auto shrink-0">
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
          </div>
        </Reveal>

        {/* 6-Service Retro Arcade Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon =
              SERVICE_ICONS[service.number as keyof typeof SERVICE_ICONS] ?? Globe;

            return (
              <Reveal key={service.number} staggerIndex={index} className="h-full">
                <article className="group arcade-card h-full p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-3xl font-extrabold text-[var(--accent)] tabular-nums leading-none">
                        {service.number}
                      </span>
                      <span className="w-9 h-9 border-2 border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--text)] transition-colors duration-150 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text)]">
                      {service.title}
                    </h3>

                    <p className="text-base text-[var(--text-muted)] leading-[1.6]">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="arcade-mono-caption uppercase text-[var(--accent)]">
                      {service.outcome}
                    </span>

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
