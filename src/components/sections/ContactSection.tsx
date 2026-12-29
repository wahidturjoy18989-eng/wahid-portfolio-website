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
import {
  AlternatingReveal,
  AmbientAtmosphere,
  MagneticWrap,
  SplitChars,
  SplitWords,
} from '../ui/motion';

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip scroll-mt-20 pb-16 md:pb-24"
    >
      <SectionDivider text="06 CONTACT · WHATSAPP · EMAIL · CONNECT DIRECTLY" />

      <div className="relative">
        <AmbientAtmosphere variant="contact" />

        <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
          <Reveal direction="scale" distance={26}>
            <div className="arcade-panel p-6 sm:p-10 md:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Column: Kinetic Headline & Copy */}
                <div className="lg:col-span-6 space-y-4">
                  <Reveal direction="left" distance={16}>
                    <p className="arcade-eyebrow tabular-nums">06 / Contact</p>
                  </Reveal>
                  <h2 id="contact-heading" className="arcade-section-title">
                    <SplitWords text="Let’s talk about your" stagger={0.045} />{' '}
                    <SplitChars
                      text="next"
                      delay={0.14}
                      stagger={0.032}
                      className="text-[var(--accent)]"
                    />{' '}
                    <SplitChars
                      text="website"
                      delay={0.22}
                      stagger={0.026}
                      className="text-[var(--accent)]"
                    />
                    .
                  </h2>
                  <Reveal delay={0.18} distance={16}>
                    <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-[48ch] leading-[1.6]">
                      Have a small business project in mind? Reach out directly on WhatsApp or by email to discuss what you need.
                    </p>
                  </Reveal>
                </div>

                {/* Right Column: Direct Magnetic WhatsApp & Email Actions + Social Keys */}
                <div className="lg:col-span-6 space-y-7 lg:pt-2">
                  <div className="flex flex-col items-stretch sm:items-start gap-4">
                    <AlternatingReveal index={0} distance={24} className="w-full sm:w-auto">
                      <MagneticWrap strength={7} className="w-full sm:w-auto">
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
                      </MagneticWrap>
                    </AlternatingReveal>

                    <AlternatingReveal index={1} distance={24} className="w-full sm:w-auto">
                      <MagneticWrap strength={6} className="w-full sm:w-auto">
                        <Button3D
                          href={EMAIL_MAILTO}
                          variant="secondary"
                          aria-label={`Send an email to ${EMAIL_ADDRESS}`}
                          className="w-full sm:w-auto sm:min-w-[300px]"
                        >
                          <EmailBrandIcon className="w-4 h-4 shrink-0" />
                          <span className="truncate">{EMAIL_ADDRESS}</span>
                        </Button3D>
                      </MagneticWrap>
                    </AlternatingReveal>
                  </div>

                  <AlternatingReveal
                    index={2}
                    distance={20}
                    className="pt-6 border-t border-[var(--border)] space-y-4"
                  >
                    <p className="arcade-mono-caption uppercase text-[var(--accent)]">
                      Connect directly
                    </p>
                    <SocialIconDock label="Contact and social profiles" />
                  </AlternatingReveal>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
