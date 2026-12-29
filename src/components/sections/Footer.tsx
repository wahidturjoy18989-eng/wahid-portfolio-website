import {motion} from 'motion/react';
import {PROFILE} from '../../data/portfolio';
import {MOTION_DURATION, MOTION_EASE, VIEWPORT_CONFIG} from '../../utils/motionTokens';
import {BrandLogo} from '../ui/BrandLogo';
import {Reveal} from '../ui/Reveal';
import {SocialIconDock} from '../ui/SocialIconDock';
import {AlternatingReveal, MagneticWrap} from '../ui/motion';

const FOOTER_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Projects', href: '#projects'},
  {label: 'Skills', href: '#skills'},
  {label: 'How I Work', href: '#process'},
  {label: 'Contact', href: '#contact'},
] as const;

interface FooterProps {
  onNavigate?: () => void;
}

export function Footer({onNavigate}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--surface)] border-t-2 border-[var(--border-strong)] overflow-x-clip">
      {/* Crisp solid top rule sweeping horizontally into view */}
      <motion.span
        aria-hidden="true"
        initial={{scaleX: 0, opacity: 0.4}}
        whileInView={{scaleX: 1, opacity: 1}}
        viewport={VIEWPORT_CONFIG}
        transition={{
          duration: MOTION_DURATION.lineDraw + 0.15,
          ease: MOTION_EASE.editorial,
        }}
        className="pointer-events-none absolute inset-x-0 -top-[2px] h-[2px] bg-[var(--accent)] origin-center"
      />

      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 py-12 md:py-14 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Identity & Brand */}
          <AlternatingReveal index={0} distance={20} className="space-y-1.5">
            <MagneticWrap strength={5}>
              <a
                href="#top"
                aria-label="Wahid, back to top"
                onClick={onNavigate}
                className="group inline-flex items-center min-h-[44px] font-display text-2xl font-extrabold tracking-[-0.03em] text-[var(--text)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4"
              >
                <BrandLogo />
              </a>
            </MagneticWrap>
            <p className="font-mono text-xs tracking-wider uppercase text-[var(--accent)]">
              {PROFILE.brand}
            </p>
          </AlternatingReveal>

          {/* Section Navigation */}
          <Reveal staggerIndex={1} direction="up" distance={16}>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={onNavigate}
                  className="arcade-nav-link min-h-[44px] inline-flex items-center whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </Reveal>

          {/* Retro Arcade Social Icon Keys */}
          <AlternatingReveal index={1} distance={20} className="shrink-0">
            <SocialIconDock label="Footer social links" />
          </AlternatingReveal>
        </div>

        {/* Bottom Copyright Row */}
        <motion.span
          aria-hidden="true"
          initial={{scaleX: 0}}
          whileInView={{scaleX: 1}}
          viewport={VIEWPORT_CONFIG}
          transition={{
            duration: MOTION_DURATION.lineDraw,
            delay: 0.14,
            ease: MOTION_EASE.editorial,
          }}
          className="block h-px w-full bg-[var(--border)] origin-left"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs tracking-wide text-[var(--text-muted)]">
          <AlternatingReveal index={0} distance={14} stepSec={0.05}>
            <p className="tabular-nums">
              &copy; {currentYear} {PROFILE.name} &middot; {PROFILE.brand}. All rights reserved.
            </p>
          </AlternatingReveal>
          <AlternatingReveal index={1} distance={14} stepSec={0.05}>
            <p className="text-[var(--accent)]">
              {PROFILE.role} &middot; {PROFILE.location}
            </p>
          </AlternatingReveal>
        </div>
      </div>
    </footer>
  );
}
