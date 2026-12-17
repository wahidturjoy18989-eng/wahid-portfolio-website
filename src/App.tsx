/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useRef, useState, type CSSProperties} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {AboutSection} from './components/sections/AboutSection';
import {ContactSection} from './components/sections/ContactSection';
import {Footer} from './components/sections/Footer';
import {HeroSection} from './components/sections/HeroSection';
import {ProcessSection} from './components/sections/ProcessSection';
import {ProjectsSection} from './components/sections/ProjectsSection';
import {ServicesSection} from './components/sections/ServicesSection';
import {SkillsSection} from './components/sections/SkillsSection';
import {BrandLogo} from './components/ui/BrandLogo';
import {Button3D} from './components/ui/Button3D';
import {Preloader} from './components/ui/Preloader';
import {WhatsAppBrandIcon} from './components/ui/SocialIconDock';
import {WHATSAPP_URL} from './data/portfolio';
import {prefersReducedMotion} from './utils/preloader';

const NAV_ITEMS = [
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Projects', href: '#projects'},
  {label: 'Skills', href: '#skills'},
  {label: 'Process', href: '#process'},
  {label: 'Contact', href: '#contact'},
] as const;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shouldPreload] = useState(() => !prefersReducedMotion());
  const [preloaderMounted, setPreloaderMounted] = useState(shouldPreload);
  const [heroReady, setHeroReady] = useState(!shouldPreload);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const handlePreloaderRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderMounted(false);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    let rafId = 0;
    const syncProgress = () => {
      rafId = 0;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(syncProgress);
      }
    };

    syncProgress();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen arcade-grid-bg text-[var(--text-muted)]">
      {preloaderMounted ? (
        <Preloader
          onRevealStart={handlePreloaderRevealStart}
          onComplete={handlePreloaderComplete}
        />
      ) : null}

      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:px-4 focus:py-2.5 focus:bg-[var(--accent)] focus:text-[var(--ink-on-accent)] focus:font-display focus:font-bold focus:border-2 focus:border-[var(--border-strong)] focus:shadow-[4px_4px_0_var(--border-strong)]"
      >
        Skip to main content
      </a>

      {/* Sticky Retro Arcade Header with Scroll Progress Bar */}
      <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-xs border-b-2 border-[var(--border-strong)]">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            aria-label="Wahid, back to top"
            onClick={() => setMenuOpen(false)}
            className="group inline-flex items-center min-h-[44px] font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[var(--text)] whitespace-nowrap shrink-0 hover:text-[var(--accent)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4"
          >
            <BrandLogo />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="arcade-nav-link py-1 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:inline-flex">
              <Button3D
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                aria-label="Get in touch with Wahid on WhatsApp"
              >
                <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                <span>Get in touch</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Button3D>
            </div>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] border-2 border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-[4px_4px_0_var(--border)] transition-all duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] active:translate-0 active:shadow-none focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="relative inline-flex items-center justify-center w-5 h-5"
              >
                <Menu
                  className={`arcade-menu-icon absolute inset-0 w-5 h-5 ${
                    menuOpen
                      ? 'opacity-0 scale-75 rotate-90'
                      : 'opacity-100 scale-100 rotate-0'
                  }`}
                />
                <X
                  className={`arcade-menu-icon absolute inset-0 w-5 h-5 ${
                    menuOpen
                      ? 'opacity-100 scale-100 rotate-0'
                      : 'opacity-0 scale-75 -rotate-90'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation (always mounted for smooth open/close transitions) */}
        <div
          className="md:hidden arcade-mobile-drawer-wrap"
          data-open={menuOpen ? 'true' : 'false'}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <div className="arcade-mobile-drawer-inner">
            <nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              className="arcade-mobile-drawer-panel border-t-2 border-[var(--border)] bg-[var(--surface)] px-4 py-4 space-y-2"
            >
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    style={{'--item-index': index} as CSSProperties}
                    className="arcade-mobile-drawer-item arcade-nav-link min-h-[44px] px-3 flex items-center border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div
                style={{'--item-index': NAV_ITEMS.length} as CSSProperties}
                className="arcade-mobile-drawer-item pt-2"
              >
                <Button3D
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  aria-label="Get in touch with Wahid on WhatsApp"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                  <span>Get in touch</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button3D>
              </div>
            </nav>
          </div>
        </div>

        {/* Thin Neon Lime Scroll Progress Indicator */}
        <div aria-hidden="true" className="h-[3px] w-full bg-[var(--border)]">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[var(--accent)] origin-left will-change-transform"
            style={{transform: 'scaleX(0)'}}
          />
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <HeroSection heroReady={heroReady} />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <SkillsSection />
        <ProcessSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
