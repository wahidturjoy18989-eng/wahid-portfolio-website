import {PROFILE} from '../../data/portfolio';
import {BrandLogo} from '../ui/BrandLogo';
import {Reveal} from '../ui/Reveal';
import {SocialIconDock} from '../ui/SocialIconDock';

const FOOTER_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Projects', href: '#projects'},
  {label: 'Skills', href: '#skills'},
  {label: 'How I Work', href: '#process'},
  {label: 'Contact', href: '#contact'},
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-[3px] border-[var(--border-strong)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 py-12 md:py-14 space-y-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Identity & Brand */}
          <div className="space-y-1.5">
            <a
              href="#top"
              aria-label="Wahid, back to top"
              className="group inline-flex items-center min-h-[44px] font-display text-2xl font-extrabold tracking-[-0.03em] text-[var(--text)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4"
            >
              <BrandLogo />
            </a>
            <p className="font-mono text-xs tracking-wider uppercase text-[var(--accent)]">
              {PROFILE.brand}
            </p>
          </div>

          {/* Section Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="arcade-nav-link min-h-[44px] inline-flex items-center whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Retro Arcade Social Icon Keys */}
          <div className="shrink-0">
            <SocialIconDock label="Footer social links" />
          </div>
        </Reveal>

        {/* Bottom Copyright Row */}
        <Reveal
          staggerIndex={1}
          className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs tracking-wide text-[var(--text-muted)]"
        >
          <p className="tabular-nums">
            &copy; {currentYear} {PROFILE.name} &middot; {PROFILE.brand}. All rights reserved.
          </p>
          <p className="text-[var(--accent)]">
            {PROFILE.role} &middot; {PROFILE.location}
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
