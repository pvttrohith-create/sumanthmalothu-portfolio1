import React, { useEffect, useRef, useState } from 'react';
import {
  CONTACT_PLACEHOLDERS,
  FAQ_ITEMS,
  INSTAGRAM_URL,
  MARQUEE_THEMES,
  REELS,
  SERVICES,
  WORKFLOW_STEPS,
  type ReelCategory,
  type ReelItem,
  type ViewRoute,
} from '../data/portfolio';
import { BriefBuilder } from './BriefBuilder';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  InstagramIcon,
  PlayIcon,
} from './Icons';
import { EditingTimelinePanel, ReelPoster } from './ReelPoster';

/* =========================================================
   HOME VIEW (AMBER CINEMA SPLIT HERO + BENTO + SERVICES)
   ========================================================= */
interface HomeViewProps {
  siteReady: boolean;
  reducedMotion: boolean;
  onNavigate: (route: ViewRoute) => void;
  onOpenProject: (id: string) => void;
  onOpenBooking: () => void;
}

export function HomeView({
  siteReady,
  reducedMotion,
  onNavigate,
  onOpenProject,
  onOpenBooking,
}: HomeViewProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !bgRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    bgRef.current.style.transform = `translate3d(${(dx * -8).toFixed(1)}px, ${(dy * -6).toFixed(1)}px, 0) scale(1.02)`;
  };

  const handleHeroLeave = () => {
    if (!bgRef.current) return;
    bgRef.current.style.transform = 'translate3d(0, 0, 0) scale(1.01)';
  };

  return (
    <div className={siteReady ? 'site-ready' : ''}>
      {/* Full-Bleed Cinema Hero — photo anchored strictly on the right on tablet/desktop, stacked cleanly on mobile */}
      <section
        onMouseMove={handleHeroMove}
        onMouseLeave={handleHeroLeave}
        className="relative w-full md:min-h-[calc(100svh-4rem)] lg:max-h-[880px] flex flex-col md:flex-row md:items-center overflow-hidden bg-[#140408]"
      >
        {/* Mobile: Clean unobstructed photo banner above the copy (zero text on face) */}
        <div
          className="relative md:hidden w-full h-[46svh] min-h-[300px] max-h-[420px] overflow-hidden bg-[#140408]"
        >
          <img
            src="/assets/aistudio/IMG_4224_4aef4581.JPG"
            alt="Sumanth Malothu, video editor"
            width={1066}
            height={1600}
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[50%_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140408] via-transparent to-[#140408]/30" />
        </div>

        {/* Tablet & Desktop: Background photo positioned strictly on the right side */}
        <div
          ref={bgRef}
          className="hidden md:block absolute inset-y-0 right-0 w-[50%] lg:w-[48%] xl:w-[46%] pointer-events-none transition-transform duration-500 ease-out will-change-transform overflow-hidden"
          style={{ transform: 'scale(1.01)' }}
        >
          <img
            src="/assets/aistudio/IMG_4224_4aef4581.JPG"
            alt="Sumanth Malothu, video editor"
            width={1066}
            height={1600}
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[48%_42%]"
          />
          {/* Feather only the left seam, top edge, and bottom edge into #140408 */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #140408 0%, rgba(20, 4, 8, 0.72) 14%, rgba(20, 4, 8, 0.18) 34%, transparent 56%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140408] via-transparent to-[#140408]/35" />
        </div>

        {/* Foreground Hero Copy — constrained strictly to left obsidian zone */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 pt-6 pb-14 md:py-20">
          <div className="md:max-w-[46%] lg:max-w-[490px] xl:max-w-[540px]">
            <p
              className="hero-stagger text-sm text-[#E6CFD6] mb-5"
              style={{ animationDelay: '0.04s' }}
            >
              Video editor · Instagram reels &amp; short films
            </p>

            <h1
              className="hero-stagger font-bold tracking-[-0.035em] leading-[1.03] text-[clamp(2.25rem,4.1vw,3.95rem)] text-[#FAF2F4] text-balance mb-6"
              style={{ animationDelay: '0.1s', fontFamily: "'Syne', sans-serif" }}
            >
              Raw footage shaped into reels worth replaying.
            </h1>

            <p
              className="hero-stagger text-base sm:text-[17px] leading-[1.68] text-[#E6CFD6] max-w-[44ch] mb-9"
              style={{ animationDelay: '0.18s' }}
            >
              I cut, time, and color-grade vertical stories for creators,
              riders, and brands — clean pacing, sharp typography, zero
              visual clutter.
            </p>

            <div
              className="hero-stagger flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '0.24s' }}
            >
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="btn-amber inline-flex items-center gap-2 px-7 py-3.5 text-sm min-h-[46px] whitespace-nowrap cursor-pointer"
              >
                <span>View selected work</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenBooking}
                className="btn-outline inline-flex items-center gap-2 px-6 py-3.5 text-sm min-h-[46px] whitespace-nowrap cursor-pointer bg-[#140408]/40"
              >
                <span>Book a cut</span>
              </button>
            </div>

            <div
              className="hero-stagger pt-9 mt-10 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#E6CFD6]"
              style={{ animationDelay: '0.32s' }}
            >
              <span>{CONTACT_PLACEHOLDERS.location}</span>
              <span aria-hidden="true">·</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FAF2F4] hover:text-[#E87998] transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>@_sumanth____roxx</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="border-y border-[#421523] bg-[#19050B] py-4 overflow-hidden"
      >
        <div className="amber-marquee-track items-center gap-10">
          {[...MARQUEE_THEMES, ...MARQUEE_THEMES, ...MARQUEE_THEMES, ...MARQUEE_THEMES].map(
            (theme, i) => (
              <span
                key={`${theme}-${i}`}
                className="inline-flex items-center gap-10 shrink-0 text-sm text-[#BFA0AA] whitespace-nowrap"
              >
                <span>{theme}</span>
                <span className="text-[#7A2B43]">·</span>
              </span>
            ),
          )}
        </div>
      </div>

      {/* Selected Works Bento Showcase (Amber Archive Aesthetic) */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm text-[#BFA0AA] mb-2">Selected work</p>
            <h2 className="font-display font-semibold tracking-[-0.025em] leading-[1.08] text-[clamp(1.85rem,3.6vw,2.85rem)] text-[#FAF2F4] text-balance">
              Recent edits &amp; visual studies
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#FAF2F4] hover:text-[#E87998] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <span>Explore full archive</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {REELS.map((reel) => {
            const isWide = reel.featuredSpan === 'wide';
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => onOpenProject(reel.id)}
                className={`group text-left cursor-pointer rounded-2xl overflow-hidden flex flex-col focus-visible:outline-none ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                <div className="relative rounded-2xl overflow-hidden border border-[#421523]">
                  <ReelPoster
                    reel={reel}
                    className={isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                  />

                  {/* Clean bottom caption inside media scrim */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono-tc text-[11px] text-[#E6CFD6]/85 mb-1">
                        {reel.category} · {reel.year} · {reel.duration}
                      </p>
                      <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#FAF2F4]">
                        {reel.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-[#140408]/68 border border-white/20 flex items-center justify-center text-[#FAF2F4] transition-colors group-hover:bg-[#9E2244] group-hover:text-[#FAF2F4] group-hover:border-[#9E2244] shrink-0"
                    >
                      <ArrowUpRightIcon className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Capabilities (Clean Editorial Hairline Rows) */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 sm:py-28 border-t border-[#421523]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm text-[#BFA0AA] mb-2">Capabilities</p>
            <h2 className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[clamp(1.75rem,3vw,2.4rem)] text-[#FAF2F4] text-balance">
              Everything between raw clips and final export.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#421523] border-y border-[#421523]">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="font-mono-tc text-xs text-[#BFA0AA] sm:col-span-2">
                  {service.number}
                </span>
                <h3 className="font-display font-semibold text-xl text-[#FAF2F4] sm:col-span-4">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[#BFA0AA] sm:col-span-6">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Cinema Closing CTA */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-24 sm:pb-32">
        <div className="rounded-2xl bg-[#210810] border border-[#421523] px-6 sm:px-12 py-14 sm:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[56ch]">
            <p className="text-sm text-[#BFA0AA] mb-3">Start a project</p>
            <h2 className="font-display font-semibold tracking-[-0.025em] leading-[1.06] text-[clamp(2rem,4vw,3.1rem)] text-[#FAF2F4] text-balance">
              Clips sitting in your gallery? Let&apos;s cut something clean.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-amber px-7 py-3.5 text-sm min-h-[46px] whitespace-nowrap cursor-pointer"
            >
              Book a cut
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="btn-outline px-6 py-3.5 text-sm min-h-[46px] whitespace-nowrap cursor-pointer"
            >
              Contact details
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   WORK ARCHIVE VIEW (FILTERABLE FILM GRID)
   ========================================================= */
const CATEGORIES: ReelCategory[] = ['All', 'Story', 'Typography', 'Cinematic'];

interface WorkViewProps {
  onOpenProject: (id: string) => void;
}

export function WorkView({ onOpenProject }: WorkViewProps) {
  const [filter, setFilter] = useState<ReelCategory>('All');
  const visible =
    filter === 'All' ? REELS : REELS.filter((r) => r.category === filter);

  return (
    <div className="view-enter max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-24 sm:pt-16 sm:pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#421523] mb-12">
        <div>
          <p className="text-sm text-[#BFA0AA] mb-2">Work archive</p>
          <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.04] text-[clamp(2.2rem,4.5vw,3.5rem)] text-[#FAF2F4]">
            Selected films &amp; reels
          </h1>
        </div>

        {/* Interactive filter control (segmented buttons) */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#210810] border border-[#421523] w-fit"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer min-h-[36px] ${
                  active
                    ? 'bg-[#9E2244] text-[#FAF2F4]'
                    : 'text-[#BFA0AA] hover:text-[#FAF2F4]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {visible.map((reel) => (
          <article key={reel.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => onOpenProject(reel.id)}
              className="text-left cursor-pointer focus-visible:outline-none"
            >
              <div className="rounded-2xl overflow-hidden border border-[#421523] mb-4">
                <ReelPoster
                  reel={reel}
                  className="aspect-[16/10]"
                  hideCaption
                />
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-tc text-xs text-[#BFA0AA] mb-1.5">
                    {reel.category} · {reel.year} · {reel.duration} · {reel.specs}
                  </p>
                  <h2 className="font-display font-semibold text-2xl tracking-tight text-[#FAF2F4] group-hover:text-[#E87998] transition-colors mb-1.5">
                    {reel.title}
                  </h2>
                  <p className="text-sm text-[#BFA0AA] leading-relaxed max-w-[48ch]">
                    {reel.subtitle}
                  </p>
                </div>

                <ArrowUpRightIcon className="w-5 h-5 text-[#BFA0AA] group-hover:text-[#E87998] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
              </div>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   PROJECT DETAIL SCREENING VIEW
   ========================================================= */
interface ProjectDetailViewProps {
  project: ReelItem;
  onBack: () => void;
  onOpenProject: (id: string) => void;
  onOpenLightbox: (project: ReelItem) => void;
  onOpenBooking: () => void;
}

export function ProjectDetailView({
  project,
  onBack,
  onOpenProject,
  onOpenLightbox,
  onOpenBooking,
}: ProjectDetailViewProps) {
  const currentIdx = REELS.findIndex((r) => r.id === project.id);
  const nextProject = REELS[(currentIdx + 1) % REELS.length];

  return (
    <div className="view-enter max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-24 sm:pt-14 sm:pb-32">
      {/* Back navigation */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-[#BFA0AA] hover:text-[#FAF2F4] transition-colors mb-10 cursor-pointer"
      >
        <ArrowLeftIcon className="w-4 h-4" />
        <span>Back to work</span>
      </button>

      {/* Project Title & Unboxed Metadata */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
        <div className="lg:col-span-8">
          <p className="font-mono-tc text-xs text-[#BFA0AA] mb-3">
            {project.category} · {project.year} · {project.duration} · {project.specs}
          </p>
          <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.03] text-[clamp(2.3rem,5vw,4rem)] text-[#FAF2F4]">
            {project.title}
          </h1>
        </div>

        <div className="lg:col-span-4 lg:text-right">
          <a
            href={project.videoUrl || INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-amber inline-flex items-center gap-2 px-6 py-3 text-sm min-h-[46px] whitespace-nowrap"
          >
            <PlayIcon className="w-4 h-4" />
            <span>Watch on Instagram</span>
          </a>
        </div>
      </header>

      {/* Full-Width Screening Frame (Click to Open Lightbox) */}
      <button
        type="button"
        onClick={() => onOpenLightbox(project)}
        aria-label={`Open full preview of ${project.title}`}
        className="group block w-full rounded-2xl overflow-hidden border border-[#421523] mb-14 cursor-pointer focus-visible:outline-none"
      >
        <ReelPoster
          reel={project}
          className="aspect-[16/9]"
          hideCaption
        />
      </button>

      {/* Overview, Breakdown & Deliverables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#421523]">
        <div className="lg:col-span-7 space-y-10">
          <div>
            <p className="text-xs font-medium text-[#BFA0AA] mb-3">Overview</p>
            <p className="text-lg sm:text-xl leading-[1.6] text-[#FAF2F4] max-w-[58ch]">
              {project.description}
            </p>
          </div>

          <dl className="divide-y divide-[#421523] border-y border-[#421523]">
            <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="text-xs font-medium text-[#BFA0AA] sm:col-span-3">
                Hook
              </dt>
              <dd className="text-sm sm:text-[15px] leading-relaxed text-[#E6CFD6] sm:col-span-9">
                {project.breakdown.hook}
              </dd>
            </div>
            <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="text-xs font-medium text-[#BFA0AA] sm:col-span-3">
                Pacing
              </dt>
              <dd className="text-sm sm:text-[15px] leading-relaxed text-[#E6CFD6] sm:col-span-9">
                {project.breakdown.pacing}
              </dd>
            </div>
            <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="text-xs font-medium text-[#BFA0AA] sm:col-span-3">
                Color grade
              </dt>
              <dd className="text-sm sm:text-[15px] leading-relaxed text-[#E6CFD6] sm:col-span-9">
                {project.breakdown.grade}
              </dd>
            </div>
          </dl>
        </div>

        <aside className="lg:col-span-5 space-y-8">
          <div className="rounded-2xl bg-[#210810] border border-[#421523] p-6 sm:p-8">
            <p className="text-xs font-medium text-[#BFA0AA] mb-5">
              Project credits &amp; output
            </p>

            <dl className="space-y-4 text-sm pb-6 border-b border-[#421523]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#BFA0AA]">Series</dt>
                <dd className="text-[#FAF2F4] text-right">{project.client}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#BFA0AA]">Format</dt>
                <dd className="font-mono-tc text-[#FAF2F4]">{project.specs}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#BFA0AA]">Duration</dt>
                <dd className="font-mono-tc text-[#FAF2F4]">{project.duration}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#BFA0AA]">Year</dt>
                <dd className="font-mono-tc text-[#FAF2F4]">{project.year}</dd>
              </div>
            </dl>

            <div className="pt-6 mb-7">
              <p className="text-xs font-medium text-[#BFA0AA] mb-3">
                Deliverables
              </p>
              <ul className="space-y-2 text-sm text-[#E6CFD6]">
                {project.deliverables.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-outline w-full py-3 text-sm min-h-[44px] cursor-pointer"
            >
              Request a similar cut
            </button>
          </div>
        </aside>
      </div>

      {/* Next Project Link */}
      <div className="pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-xs text-[#BFA0AA] mb-1">Next project</p>
          <button
            type="button"
            onClick={() => onOpenProject(nextProject.id)}
            className="group inline-flex items-center gap-3 font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[#FAF2F4] hover:text-[#E87998] transition-colors cursor-pointer"
          >
            <span>{nextProject.title}</span>
            <ArrowRightIcon className="w-6 h-6 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenProject(nextProject.id)}
          className="rounded-xl overflow-hidden border border-[#421523] w-full sm:w-52 shrink-0 cursor-pointer group"
        >
          <ReelPoster
            reel={nextProject}
            className="aspect-[16/10]"
            hideCaption
          />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   ABOUT VIEW (EDITORIAL BIO, WORKFLOW & FAQ)
   ========================================================= */
interface AboutViewProps {
  onOpenBooking: () => void;
}

export function AboutView({ onOpenBooking }: AboutViewProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="view-enter max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-24 sm:pt-16 sm:pb-32">
      {/* Intro Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-20 border-b border-[#421523]">
        <div className="lg:col-span-6">
          <p className="text-sm text-[#BFA0AA] mb-3">About</p>
          <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.05] text-[clamp(2.2rem,4.4vw,3.5rem)] text-[#FAF2F4] text-balance mb-7">
            Started cutting my own clips. Never stopped.
          </h1>
          <p className="text-base leading-[1.72] text-[#E6CFD6] max-w-[54ch] mb-4">
            I&apos;m Sumanth Malothu, an independent video editor focused on
            vertical films and Instagram reels. What started with editing
            college days, bike rides, and road trips turned into a disciplined
            craft built around rhythm, restraint, and clean color.
          </p>
          <p className="text-base leading-[1.72] text-[#BFA0AA] max-w-[54ch] mb-8">
            I&apos;m picky about pacing, I dislike cluttered templates, and I
            only deliver edits I would gladly post on my own feed.
          </p>

          <button
            type="button"
            onClick={onOpenBooking}
            className="btn-amber px-7 py-3.5 text-sm min-h-[46px] cursor-pointer"
          >
            Start an edit
          </button>
        </div>

        <div className="lg:col-span-6">
          <EditingTimelinePanel className="min-h-[360px]" />
        </div>
      </div>

      {/* 4-Step Workflow */}
      <section className="py-20 border-b border-[#421523]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-sm text-[#BFA0AA] mb-2">Process</p>
            <h2 className="font-display font-semibold tracking-[-0.025em] text-3xl text-[#FAF2F4]">
              How we work together
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#421523] border-y border-[#421523]">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.number}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="font-mono-tc text-xs text-[#BFA0AA] sm:col-span-2">
                  {step.number}
                </span>
                <h3 className="font-display font-semibold text-lg text-[#FAF2F4] sm:col-span-4">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[#BFA0AA] sm:col-span-6">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <p className="text-sm text-[#BFA0AA] mb-2">FAQ</p>
          <h2 className="font-display font-semibold tracking-[-0.025em] text-3xl text-[#FAF2F4]">
            Common questions
          </h2>
        </div>

        <div className="lg:col-span-8 divide-y divide-[#421523] border-y border-[#421523]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display font-medium text-base sm:text-lg text-[#FAF2F4]">
                    {item.question}
                  </span>
                  <ChevronDownIcon
                    className={`w-4 h-4 text-[#BFA0AA] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#E87998]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <p className="pb-6 text-sm sm:text-[15px] leading-[1.68] text-[#BFA0AA] max-w-[64ch]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   CONTACT VIEW (DIRECT BRIEF BUILDER)
   ========================================================= */
export function ContactView() {
  return (
    <div className="view-enter max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-24 sm:pt-16 sm:pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <p className="text-sm text-[#BFA0AA] mb-3">Contact</p>
          <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.04] text-[clamp(2.2rem,4.5vw,3.5rem)] text-[#FAF2F4] text-balance mb-6">
            Let&apos;s cut your next reel.
          </h1>
          <p className="text-base leading-[1.7] text-[#BFA0AA] max-w-[44ch] mb-10">
            Build a quick message below, copy it, and drop it straight into an
            Instagram DM with a link to your raw footage.
          </p>

          <dl className="divide-y divide-[#421523] border-y border-[#421523] text-sm">
            <div className="py-4 flex justify-between gap-4">
              <dt className="text-[#BFA0AA]">Instagram</dt>
              <dd>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF2F4] hover:text-[#E87998] transition-colors"
                >
                  @_sumanth____roxx
                </a>
              </dd>
            </div>
            <div className="py-4 flex justify-between gap-4">
              <dt className="text-[#BFA0AA]">Email</dt>
              <dd className="font-mono-tc">
                <a
                  href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                  className="text-[#E6CFD6] hover:text-[#E87998] transition-colors"
                >
                  {CONTACT_PLACEHOLDERS.email}
                </a>
              </dd>
            </div>
            <div className="py-4 flex justify-between gap-4">
              <dt className="text-[#BFA0AA]">WhatsApp</dt>
              <dd className="font-mono-tc">
                <a
                  href={`https://wa.me/91${CONTACT_PLACEHOLDERS.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E6CFD6] hover:text-[#E87998] transition-colors"
                >
                  {CONTACT_PLACEHOLDERS.whatsapp}
                </a>
              </dd>
            </div>
            <div className="py-4 flex justify-between gap-4">
              <dt className="text-[#BFA0AA]">Location</dt>
              <dd className="text-[#E6CFD6]">{CONTACT_PLACEHOLDERS.location}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-[#210810] border border-[#421523] p-6 sm:p-9">
            <BriefBuilder initialPackage="Signature Reel" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FULLSCREEN LIGHTBOX MODAL
   ========================================================= */
interface LightboxModalProps {
  project: ReelItem | null;
  onClose: () => void;
}

export function LightboxModal({ project, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} preview`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0B0205]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#210810] border border-[#421523] flex items-center justify-center text-[#FAF2F4] hover:border-[#C83E63] transition-colors cursor-pointer"
      >
        <CloseIcon className="w-5 h-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-animate w-full max-w-[1120px] flex flex-col gap-4"
      >
        <div className="rounded-2xl overflow-hidden border border-[#421523]">
          <ReelPoster
            reel={project}
            className="aspect-[16/9]"
            hideCaption
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 px-1">
          <div>
            <p className="font-display font-semibold text-lg text-[#FAF2F4]">
              {project.title}
            </p>
            <p className="font-mono-tc text-xs text-[#BFA0AA]">
              {project.category} · {project.year} · {project.duration} · {project.specs}
            </p>
          </div>
          <a
            href={project.videoUrl || INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-amber inline-flex items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap"
          >
            <PlayIcon className="w-3.5 h-3.5" />
            <span>Watch on Instagram</span>
          </a>
        </div>
      </div>
    </div>
  );
}
