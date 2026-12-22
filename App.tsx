/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BookingDrawer } from './components/BookingDrawer';
import { CinemaIntro } from './components/CinemaIntro';
import { ArrowUpIcon, CloseIcon, MenuIcon, RotateCcwIcon } from './components/Icons';
import {
  AboutView,
  ContactView,
  HomeView,
  LightboxModal,
  ProjectDetailView,
  WorkView,
} from './components/Views';
import {
  NAV_LINKS,
  REELS,
  type ReelItem,
  type ViewRoute,
} from './data/portfolio';

type ActiveState =
  | { view: 'home' | 'work' | 'about' | 'contact'; projectId?: undefined }
  | { view: 'project'; projectId: string };

function parseHash(hash: string): ActiveState {
  const cleaned = hash.replace(/^#/, '').trim();
  if (cleaned.startsWith('project/')) {
    const id = cleaned.slice('project/'.length);
    if (REELS.some((r) => r.id === id)) {
      return { view: 'project', projectId: id };
    }
  }
  if (cleaned === 'work' || cleaned === 'about' || cleaned === 'contact') {
    return { view: cleaned };
  }
  return { view: 'home' };
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [routeState, setRouteState] = useState<ActiveState>(() =>
    typeof window === 'undefined' ? { view: 'home' } : parseHash(window.location.hash),
  );
  const [introRunId, setIntroRunId] = useState(0);
  const [introPhase, setIntroPhase] = useState<'playing' | 'exiting' | 'done'>(
    reducedMotion ? 'done' : 'playing',
  );
  const [siteReady, setSiteReady] = useState(reducedMotion);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [lightboxProject, setLightboxProject] = useState<ReelItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Sync browser back/forward with hash state
  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseHash(window.location.hash));
      setMobileMenuOpen(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Quiet ~1s cinema fade intro
  useEffect(() => {
    if (reducedMotion) {
      setIntroPhase('done');
      setSiteReady(true);
      return;
    }

    setIntroPhase('playing');
    setSiteReady(false);

    const exitTimer = window.setTimeout(() => {
      setIntroPhase('exiting');
      setSiteReady(true);
    }, 1800);

    const doneTimer = window.setTimeout(() => {
      setIntroPhase('done');
    }, 2550);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [reducedMotion, introRunId]);

  // Subtle 1px amber scroll progress indicator
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [routeState]);

  const navigate = useCallback((route: ViewRoute) => {
    const nextHash = route === 'home' ? '#home' : `#${route}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRouteState({ view: route });
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openProject = useCallback((id: string) => {
    const nextHash = `#project/${id}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRouteState({ view: 'project', projectId: id });
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const replayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroRunId((n) => n + 1);
  };

  const activeProject =
    routeState.view === 'project'
      ? REELS.find((r) => r.id === routeState.projectId) ?? REELS[0]
      : null;

  const isNavActive = (route: ViewRoute) => {
    if (route === 'work' && routeState.view === 'project') return true;
    return routeState.view === route;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#140408] text-[#FAF2F4] overflow-x-clip">
      {/* Minimal Amber Cinema Fade Intro */}
      <CinemaIntro key={introRunId} phase={introPhase} />

      {/* Top 1px Amber Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[1.5px] z-50 bg-transparent pointer-events-none"
      >
        <div
          className="h-full origin-left bg-[#C83E63]"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />
      </div>

      {/* Clean 3-Zone Sticky Header (Amber Top Bar Contract) */}
      <header className="sticky top-0 z-40 h-16 bg-[#140408]/88 backdrop-blur-md border-b border-[#421523]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display font-semibold text-base sm:text-[17px] tracking-tight text-[#FAF2F4] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sumanth Malothu
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.route);
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => navigate(link.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#FAF2F4] font-medium'
                      : 'text-[#BFA0AA] hover:text-[#FAF2F4]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C83E63]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (+ mobile menu toggle on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="btn-amber px-4 sm:px-5 py-2 text-xs sm:text-[13px] min-h-[38px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a cut
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-full border border-[#421523] flex items-center justify-center text-[#FAF2F4] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="w-4 h-4" />
              ) : (
                <MenuIcon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-[#140408] border-b border-[#421523] px-5 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.route);
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => navigate(link.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-left py-3 px-2 text-sm border-b border-[#421523]/60 last:border-b-0 cursor-pointer ${
                    active ? 'text-[#E87998] font-medium' : 'text-[#E6CFD6]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Multi-View Router Content */}
      <main className="flex-1">
        {routeState.view === 'home' && (
          <HomeView
            siteReady={siteReady}
            reducedMotion={reducedMotion}
            onNavigate={navigate}
            onOpenProject={openProject}
            onOpenBooking={() => setBookingOpen(true)}
          />
        )}

        {routeState.view === 'work' && (
          <WorkView onOpenProject={openProject} />
        )}

        {routeState.view === 'project' && activeProject && (
          <ProjectDetailView
            project={activeProject}
            onBack={() => navigate('work')}
            onOpenProject={openProject}
            onOpenLightbox={setLightboxProject}
            onOpenBooking={() => setBookingOpen(true)}
          />
        )}

        {routeState.view === 'about' && (
          <AboutView onOpenBooking={() => setBookingOpen(true)} />
        )}

        {routeState.view === 'contact' && <ContactView />}
      </main>

      {/* Minimal Amber Footer */}
      <footer className="border-t border-[#421523]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#BFA0AA]">
          <p>© 2026 Sumanth Malothu</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link.route}
                type="button"
                onClick={() => navigate(link.route)}
                className="hover:text-[#FAF2F4] transition-colors whitespace-nowrap cursor-pointer"
              >
                {link.label}
              </button>
            ))}

            {!reducedMotion && (
              <button
                type="button"
                onClick={replayIntro}
                className="inline-flex items-center gap-1.5 text-[#E6CFD6] hover:text-[#E87998] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcwIcon className="w-3.5 h-3.5" />
                <span>Replay intro</span>
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: reducedMotion ? 'auto' : 'smooth',
                })
              }
              className="inline-flex items-center gap-1.5 text-[#FAF2F4] hover:text-[#E87998] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Top</span>
              <ArrowUpIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Slide-in Direct Booking Drawer */}
      <BookingDrawer
        open={bookingOpen}
        initialPackage="Signature Reel"
        onClose={() => setBookingOpen(false)}
      />

      {/* Fullscreen Screening Room Lightbox */}
      <LightboxModal
        project={lightboxProject}
        onClose={() => setLightboxProject(null)}
      />
    </div>
  );
}
