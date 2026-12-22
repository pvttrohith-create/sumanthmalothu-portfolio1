import type { ReelItem } from '../data/portfolio';

interface ReelPosterProps {
  reel: ReelItem;
  className?: string;
  hideCaption?: boolean;
}

/**
 * Pure typographic & geometric cinema poster frames (zero AI imagery).
 * If a real `reel.imageUrl` is added later, it automatically renders seamlessly.
 */
export function ReelPoster({
  reel,
  className = '',
  hideCaption = false,
}: ReelPosterProps) {
  if (reel.imageUrl) {
    return (
      <div className={`relative overflow-hidden bg-[#19050B] ${className}`}>
        <img
          src={reel.imageUrl}
          alt={reel.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover project-media-zoom"
        />
        {!hideCaption && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#140408]/88 via-[#140408]/28 to-transparent"
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#16050A] select-none ${className}`}
    >
      <div className="project-media-zoom absolute inset-0">
        {reel.id === 'ride-cinematic' && <RideGraphic />}
        {reel.id === 'glow-text-edit' && <GlowTextGraphic />}
        {reel.id === 'trip-recap' && <TripGraphic />}
        {reel.id === 'college-life' && <CollegeGraphic />}
      </div>

      {/* Subtle film viewfinder corner ticks */}
      <div className="absolute inset-4 pointer-events-none opacity-45" aria-hidden="true">
        <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#E87998]/70" />
        <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#E87998]/70" />
        <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#E87998]/70" />
        <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#E87998]/70" />
      </div>

      {/* Subtle bottom scrim when overlay caption is displayed on top */}
      {!hideCaption && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#140408]/88 via-[#140408]/18 to-transparent"
        />
      )}
    </div>
  );
}

function RideGraphic() {
  return (
    <div
      className="w-full h-full relative"
      style={{
        background:
          'radial-gradient(85% 75% at 72% 38%, rgba(168, 36, 72, 0.42) 0%, rgba(56, 12, 26, 0.36) 44%, #120408 100%)',
      }}
    >
      <svg
        viewBox="0 0 800 500"
        fill="none"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="rgba(232, 121, 152, 0.22)" strokeWidth="1.2">
          <path d="M-40 420 Q 320 260 840 160" />
          <path d="M-40 455 Q 340 285 840 210" />
          <path d="M-40 490 Q 360 320 840 265" />
          <path d="M120 520 Q 420 360 840 330" />
        </g>
        <g stroke="rgba(250, 242, 244, 0.16)" strokeWidth="1">
          <circle cx="560" cy="210" r="110" />
          <circle cx="560" cy="210" r="175" strokeDasharray="6 10" />
          <circle cx="560" cy="210" r="245" strokeOpacity="0.45" />
        </g>
        <line
          x1="0"
          y1="210"
          x2="800"
          y2="210"
          stroke="rgba(232, 121, 152, 0.14)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

function GlowTextGraphic() {
  return (
    <div
      className="w-full h-full relative flex items-center justify-center"
      style={{
        background:
          'radial-gradient(62% 62% at 50% 48%, rgba(200, 62, 99, 0.34) 0%, rgba(46, 10, 22, 0.5) 52%, #110307 100%)',
      }}
    >
      <div className="absolute inset-x-10 top-1/2 -translate-y-1/2 h-px bg-[#E87998]/18" />
      <div className="relative text-center px-6">
        <span
          className="block font-bold tracking-[-0.03em] text-[clamp(2.2rem,5vw,4rem)] text-[#FAF2F4] leading-none"
          style={{
            fontFamily: "'Syne', sans-serif",
            textShadow: '0 0 36px rgba(232, 121, 152, 0.42)',
          }}
        >
          On beat.
        </span>
      </div>
    </div>
  );
}

function TripGraphic() {
  return (
    <div
      className="w-full h-full relative"
      style={{
        background:
          'radial-gradient(90% 70% at 32% 72%, rgba(158, 34, 68, 0.42) 0%, rgba(42, 10, 20, 0.46) 48%, #120408 100%)',
      }}
    >
      <svg
        viewBox="0 0 640 480"
        fill="none"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="rgba(232, 121, 152, 0.25)" strokeWidth="1.2">
          <path d="M-20 340 C 120 260, 240 310, 360 220 C 470 140, 560 185, 660 130" />
          <path d="M-20 380 C 140 300, 260 345, 380 260 C 490 185, 570 225, 660 175" strokeOpacity="0.72" />
          <path d="M-20 420 C 160 340, 280 385, 400 305 C 510 230, 580 270, 660 225" strokeOpacity="0.46" />
        </g>
        <circle cx="485" cy="145" r="28" fill="rgba(232, 121, 152, 0.14)" stroke="rgba(250, 242, 244, 0.22)" />
        <line x1="360" y1="220" x2="360" y2="480" stroke="rgba(250, 242, 244, 0.1)" strokeDasharray="4 8" />
      </svg>
    </div>
  );
}

function CollegeGraphic() {
  return (
    <div
      className="w-full h-full relative"
      style={{
        background:
          'radial-gradient(85% 78% at 24% 26%, rgba(168, 36, 72, 0.36) 0%, rgba(44, 10, 21, 0.5) 48%, #120408 100%)',
      }}
    >
      {/* Minimal contact-sheet film strip grid */}
      <div className="absolute inset-8 sm:inset-12 grid grid-cols-3 gap-3 sm:gap-4 opacity-80">
        {['01', '02', '03', '04', '05', '06'].map((frame, idx) => (
          <div
            key={frame}
            className={`rounded-lg border border-[#E87998]/18 flex items-end justify-between p-2.5 sm:p-3 ${
              idx === 1 || idx === 4
                ? 'bg-[#C83E63]/16'
                : 'bg-[#FAF2F4]/[0.025]'
            }`}
          >
            <span className="font-mono-tc text-[10px] text-[#BFA0AA]/80">
              {frame}
            </span>
            <span className="w-4 h-px bg-[#E87998]/45" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Clean minimalist NLE timeline graphic for the About view (replaces AI editing desk image).
 */
export function EditingTimelinePanel({ className = '' }: { className?: string }) {
  const rulerMarks = ['00:00', '00:10', '00:20', '00:30', '00:40'];

  return (
    <div
      className={`relative rounded-2xl border border-[#421523] bg-[#19050B] overflow-hidden p-6 sm:p-8 flex flex-col justify-between ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(80% 70% at 80% 15%, rgba(168, 36, 72, 0.28) 0%, transparent 65%)',
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#421523]">
        <div>
          <p className="font-mono-tc text-[11px] text-[#BFA0AA]">
            Timeline · 1080 × 1920 · 60 fps
          </p>
          <p className="font-display font-semibold text-lg text-[#FAF2F4] mt-1">
            Cut, grade &amp; sound sequence
          </p>
        </div>
        <span className="font-mono-tc text-xs text-[#E87998] tabular-nums">
          00:00:34:18
        </span>
      </div>

      {/* Ruler */}
      <div className="my-6">
        <div className="grid grid-cols-5 font-mono-tc text-[10px] text-[#9E7884] mb-3">
          {rulerMarks.map((mark, i) => (
            <span key={mark} className={i === rulerMarks.length - 1 ? 'text-right' : ''}>
              {mark}
            </span>
          ))}
        </div>

        {/* Tracks */}
        <div className="space-y-2.5">
          {/* Titles track */}
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-3 col-start-2 h-8 rounded-md bg-[#E87998]/18 border border-[#E87998]/40 px-2.5 flex items-center">
              <span className="font-mono-tc text-[10px] text-[#FAF2F4] truncate">
                Title 01
              </span>
            </div>
            <div className="col-span-4 col-start-7 h-8 rounded-md bg-[#E87998]/18 border border-[#E87998]/40 px-2.5 flex items-center">
              <span className="font-mono-tc text-[10px] text-[#FAF2F4] truncate">
                Lyric sync
              </span>
            </div>
          </div>

          {/* Video track */}
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-4 h-12 rounded-md bg-[#9E2244]/55 border border-[#C83E63]/55 px-3 flex items-center">
              <span className="text-xs font-medium text-[#FAF2F4] truncate">
                Hook cut
              </span>
            </div>
            <div className="col-span-5 h-12 rounded-md bg-[#2A0B15] border border-[#5E2034] px-3 flex items-center">
              <span className="text-xs font-medium text-[#E6CFD6] truncate">
                Speed ramp sequence
              </span>
            </div>
            <div className="col-span-3 h-12 rounded-md bg-[#9E2244]/40 border border-[#C83E63]/45 px-3 flex items-center">
              <span className="text-xs font-medium text-[#FAF2F4] truncate">
                Outro
              </span>
            </div>
          </div>

          {/* Color Grade adjustment layer */}
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-12 h-7 rounded-md bg-[#330D19] border border-[#421523] px-3 flex items-center justify-between">
              <span className="font-mono-tc text-[10px] text-[#BFA0AA]">
                Color grade LUT
              </span>
              <span className="font-mono-tc text-[10px] text-[#9E7884]">
                Rec.709
              </span>
            </div>
          </div>

          {/* Audio waveform track */}
          <div className="h-11 rounded-md bg-[#140408] border border-[#421523] px-3 flex items-center justify-between gap-[3px] overflow-hidden">
            {[28, 48, 34, 72, 92, 56, 40, 84, 62, 46, 95, 78, 52, 68, 38, 86, 60, 44, 76, 88, 48, 66, 36, 82, 58, 42, 74, 52, 32, 44].map(
              (h, idx) => (
                <span
                  key={idx}
                  className="flex-1 max-w-[4px] rounded-full bg-[#E87998]/45"
                  style={{ height: `${h}%` }}
                />
              ),
            )}
          </div>
        </div>
      </div>

      {/* Bottom specs line */}
      <div className="pt-4 border-t border-[#421523] flex flex-wrap items-center justify-between gap-2 font-mono-tc text-[11px] text-[#BFA0AA]">
        <span>Beats locked</span>
        <span>H.264 High Profile · Ready for Instagram</span>
      </div>
    </div>
  );
}
