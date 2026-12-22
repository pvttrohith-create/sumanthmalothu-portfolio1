import { useEffect, useState } from 'react';

interface CinemaIntroProps {
  phase: 'playing' | 'exiting' | 'done';
}

function formatIntroCounter(tick: number): string {
  const frames = tick % 24;
  const secs = Math.floor(tick / 24);
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `00:00:${pad(secs)}:${pad(frames)}`;
}

export function CinemaIntro({ phase }: CinemaIntroProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (phase === 'done') return;
    let rafId = 0;
    const start = performance.now();
    const update = (now: number) => {
      const elapsed = now - start;
      // Smooth cinema 24fps counter running during the intro card
      setTick(Math.min(48, Math.floor((elapsed / 1000) * 28)));
      if (elapsed < 1850) {
        rafId = requestAnimationFrame(update);
      }
    };
    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  if (phase === 'done') return null;

  const exiting = phase === 'exiting';

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Top Split Cinema Shutter */}
      <div
        className={`absolute top-0 inset-x-0 h-[50.5%] bg-[#0B0205] will-change-transform ${
          exiting ? 'shutter-exit-top' : ''
        }`}
      />

      {/* Bottom Split Cinema Shutter */}
      <div
        className={`absolute bottom-0 inset-x-0 h-[50.5%] bg-[#0B0205] will-change-transform ${
          exiting ? 'shutter-exit-bottom' : ''
        }`}
      />

      {/* Center Content Layer (fades out cleanly right as shutters part) */}
      <div
        className={`absolute inset-0 flex items-center justify-center px-6 ${
          exiting ? 'shutter-content-exit' : ''
        }`}
      >
        {/* Soft Burgundy Backlight Bloom */}
        <div
          className="shutter-bloom absolute top-1/2 left-1/2 w-[56vw] max-w-[540px] aspect-square rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(168, 36, 72, 0.38) 0%, rgba(78, 14, 34, 0.16) 46%, transparent 74%)',
            filter: 'blur(68px)',
          }}
        />

        {/* Minimal Viewfinder Corner Hairlines */}
        <div className="shutter-frame relative w-full max-w-[680px] py-14 sm:py-16 px-6 sm:px-12 flex flex-col items-center text-center">
          <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[#E87998]/55" />
          <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-[#E87998]/55" />
          <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-[#E87998]/55" />
          <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#E87998]/55" />

          {/* Top Line: SUMANTH rising from the center seam */}
          <div className="overflow-hidden pb-1">
            <span
              className="shutter-first font-bold uppercase tracking-[0.06em] leading-[0.94] text-[clamp(2.2rem,6.8vw,4.8rem)] text-[#FAF2F4] select-none"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Sumanth
            </span>
          </div>

          {/* Center Hairline Seam */}
          <div
            className="shutter-seam w-full max-w-[420px] h-px my-2.5 sm:my-3"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(232, 121, 152, 0.5) 20%, #FAF2F4 50%, rgba(232, 121, 152, 0.5) 80%, transparent 100%)',
            }}
          />

          {/* Bottom Line: MALOTHU dropping smoothly from the center seam */}
          <div className="overflow-hidden pt-1">
            <span
              className="shutter-last font-semibold uppercase tracking-[0.34em] pl-[0.34em] leading-none text-[clamp(0.95rem,2.2vw,1.45rem)] text-[#E87998] select-none"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Malothu
            </span>
          </div>

          {/* Subtle Editor Timecode + Role */}
          <div className="shutter-meta mt-7 flex items-center gap-3 font-mono-tc text-[10px] tracking-[0.22em] text-[#BFA0AA] uppercase">
            <span>{formatIntroCounter(tick)}</span>
            <span aria-hidden="true" className="text-[#7A2B43]">
              /
            </span>
            <span>Video Editor</span>
          </div>
        </div>
      </div>
    </div>
  );
}
