import {ArrowUpRight} from 'lucide-react';
import {
  EMAIL_ADDRESS,
  EMAIL_MAILTO,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_URL,
} from '../../data/portfolio';
import {Button3D} from '../ui/Button3D';
import {Reveal, SectionDivider} from '../ui/Reveal';
import {
  EmailBrandIcon,
  SocialIconDock,
  WhatsAppBrandIcon,
} from '../ui/SocialIconDock';

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 pb-16 md:pb-24"
    >
      <SectionDivider text="06 CONTACT · WHATSAPP · EMAIL · CONNECT DIRECTLY" />

      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <Reveal>
          <div className="arcade-panel arcade-card--accent-shadow p-6 sm:p-10 md:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Headline & Copy */}
              <Reveal staggerIndex={1} className="lg:col-span-6 space-y-4">
                <p className="arcade-eyebrow tabular-nums">06 / Contact</p>
                <h2 id="contact-heading" className="arcade-section-title">
                  Let&rsquo;s talk about your{' '}
                  <span className="text-[var(--accent)]">next website</span>.
                </h2>
                <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-[48ch] leading-[1.6]">
                  Have a small business project in mind? Reach out directly on WhatsApp or by email to discuss what you need.
                </p>
              </Reveal>

              {/* Right Column: Direct WhatsApp & Email Actions + Social Keys */}
              <div className="lg:col-span-6 space-y-7 lg:pt-2">
                <div className="flex flex-col items-stretch sm:items-start gap-4">
                  <Reveal staggerIndex={1} className="w-full sm:w-auto">
                    <Button3D
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      className="w-full sm:w-auto sm:min-w-[300px]"
                    >
                      <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                      <span>WhatsApp · {WHATSAPP_DISPLAY_NUMBER}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Button3D>
                  </Reveal>

                  <Reveal staggerIndex={2} className="w-full sm:w-auto">
                    <Button3D
                      href={EMAIL_MAILTO}
                      variant="secondary"
                      aria-label={`Send an email to ${EMAIL_ADDRESS}`}
                      className="w-full sm:w-auto sm:min-w-[300px]"
                    >
                      <EmailBrandIcon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{EMAIL_ADDRESS}</span>
                    </Button3D>
                  </Reveal>
                </div>

                <Reveal
                  staggerIndex={3}
                  className="pt-6 border-t border-[var(--border)] space-y-4"
                >
                  <p className="arcade-mono-caption uppercase text-[var(--accent)]">
                    Connect directly
                  </p>
                  <SocialIconDock label="Contact and social profiles" />
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
