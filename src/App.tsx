/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useState, type CSSProperties} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {MotionConfig, motion, useScroll, useSpring} from 'motion/react';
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
import {MagneticWrap, SectionPulseCurtain} from './components/ui/motion';
import {WHATSAPP_URL} from './data/portfolio';
import {MotionProfileProvider} from './hooks/useMotionProfile';
import {
  MOTION_EASE,
  MOTION_SPRING,
  resolveActiveSectionId,
} from './utils/motionTokens';
import {prefersReducedMotion} from './utils/preloader';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  {id: 'about', label: 'About', href: '#about'},
  {id: 'services', label: 'Services', href: '#services'},
  {id: 'projects', label: 'Projects', href: '#projects'},
  {id: 'skills', label: 'Skills', href: '#skills'},
  {id: 'process', label: 'Process', href: '#process'},
  {id: 'contact', label: 'Contact', href: '#contact'},
] as const;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shouldPreload] = useState(() => !prefersReducedMotion());
  const [preloaderMounted, setPreloaderMounted] = useState(shouldPreload);
  const [heroReady, setHeroReady] = useState(!shouldPreload);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  const {scrollYProgress} = useScroll();
  const smoothProgress = useSpring(scrollYProgress, MOTION_SPRING.progress);

  const handlePreloaderRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderMounted(false);
    // Sync ScrollTrigger pin positions once the shutter exits & layout settles
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const triggerSectionPulse = useCallback(() => {
    setPulseKey((prev) => prev + 1);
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

  // Lightweight scroll-spy tracking the currently visible section and scrolled header elevation
  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrolledNow = window.scrollY > 32;
      setIsScrolled((prev) => (prev === scrolledNow ? prev : scrolledNow));

      const metrics: Array<{id: string; top: number; bottom: number}> = [];
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        metrics.push({id: item.id, top: rect.top, bottom: rect.bottom});
      }

      const anchorY = Math.min(260, Math.round(window.innerHeight * 0.34));
      const next = resolveActiveSectionId(metrics, anchorY);
      setActiveSection((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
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
    <MotionConfig reducedMotion="user">
      <MotionProfileProvider>
      <div className="relative min-h-screen overflow-x-clip arcade-grid-bg text-[var(--text-muted)]">
        {preloaderMounted ? (
          <Preloader
            onRevealStart={handlePreloaderRevealStart}
            onComplete={handlePreloaderComplete}
          />
        ) : null}

        <SectionPulseCurtain pulseKey={pulseKey} />

        {/* Keyboard Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:px-4 focus:py-2.5 focus:bg-[var(--accent)] focus:text-[var(--ink-on-accent)] focus:font-display focus:font-bold focus:border-2 focus:border-[var(--border-strong)] focus:shadow-[4px_4px_0_var(--border-strong)]"
        >
          Skip to main content
        </a>

        {/* Sticky Retro Arcade Header with Spring Scroll Progress & Scroll-Spy Nav */}
        <motion.header
          data-scrolled={isScrolled ? 'true' : 'false'}
          initial={shouldPreload ? {y: -16, opacity: 0} : false}
          animate={heroReady ? {y: 0, opacity: 1} : {y: -16, opacity: 0}}
          transition={{duration: 0.92, ease: MOTION_EASE.editorial}}
          className="arcade-header sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-xs border-b-2 border-[var(--border-strong)]"
        >
          <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4 sm:gap-8">
            <MagneticWrap strength={5}>
              <a
                href="#top"
                aria-label="Wahid, back to top"
                onClick={() => {
                  setMenuOpen(false);
                  triggerSectionPulse();
                }}
                className="group inline-flex items-center min-h-[44px] font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[var(--text)] whitespace-nowrap shrink-0 hover:text-[var(--accent)] transition-colors duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4"
              >
                <BrandLogo />
              </a>
            </MagneticWrap>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-5 xl:gap-6"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    data-active={isActive ? 'true' : 'false'}
                    onClick={triggerSectionPulse}
                    className="arcade-nav-link py-1 whitespace-nowrap shrink-0"
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="active-nav-indicator"
                        transition={MOTION_SPRING.navPill}
                        aria-hidden="true"
                        className="arcade-nav-link-indicator"
                      />
                    ) : null}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden lg:inline-flex">
                <MagneticWrap strength={6}>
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
                </MagneticWrap>
              </div>

              <button
                type="button"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMenuOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] border-2 border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-[4px_4px_0_var(--border)] transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:translate-0 active:shadow-none focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4 cursor-pointer"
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

          {/* Mobile & Tablet Drawer Navigation (always mounted for smooth open/close transitions) */}
          <div
            className="lg:hidden arcade-mobile-drawer-wrap"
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
                      data-active={activeSection === item.id ? 'true' : 'false'}
                      onClick={() => {
                        setMenuOpen(false);
                        triggerSectionPulse();
                      }}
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

          {/* Spring-Damped Neon Lime Scroll Progress Indicator */}
          <div aria-hidden="true" className="h-[3px] w-full bg-[var(--border)]">
            <motion.div
              className="h-full w-full bg-[var(--accent)] origin-left will-change-transform"
              style={{scaleX: smoothProgress}}
            />
          </div>
        </motion.header>

        <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
          <HeroSection heroReady={heroReady} onNavigate={triggerSectionPulse} />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          <SkillsSection />
          <ProcessSection />
          <ContactSection />
        </main>

        <Footer onNavigate={triggerSectionPulse} />
      </div>
      </MotionProfileProvider>
    </MotionConfig>
  );
}
