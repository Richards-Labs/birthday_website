import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { clampProgress, getChopperLoadingMessage } from '../utils/birthdayLogic';

interface ChopperIntroProps {
  onComplete: () => void;
  onStartAudio?: () => void;
  onStopAudio?: () => void;
}

export function ChopperIntro({
  onComplete,
  onStartAudio,
  onStopAudio,
}: ChopperIntroProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const callbacksRef = useRef({ onComplete, onStartAudio, onStopAudio });
  callbacksRef.current = { onComplete, onStartAudio, onStopAudio };

  useEffect(() => {
    callbacksRef.current.onStartAudio?.();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const durationMs = prefersReducedMotion ? 1200 : 4400;
    const startTime = performance.now();
    let rafId = 0;
    let exitTimer: number | undefined;
    let lastRenderedProgress = -1;
    let lastRenderTime = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.floor(clampProgress((elapsed / durationMs) * 100));

      if (
        pct !== lastRenderedProgress &&
        (pct === 100 || now - lastRenderTime >= 80)
      ) {
        lastRenderedProgress = pct;
        lastRenderTime = now;
        setProgress(pct);
      }

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setIsExiting(true);
        exitTimer = window.setTimeout(() => {
          callbacksRef.current.onStopAudio?.();
          callbacksRef.current.onComplete();
        }, prefersReducedMotion ? 300 : 900);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimer !== undefined) {
        window.clearTimeout(exitTimer);
      }
      callbacksRef.current.onStopAudio?.();
    };
  }, []);

  const statusMessage = getChopperLoadingMessage(progress);
  const leftPercent = isExiting ? 118 : -18 + (progress / 100) * 76;

  return (
    <main
      className="relative z-10 min-h-screen w-full text-[#F5F0E8] flex flex-col items-center justify-center overflow-hidden"
      data-testid="chopper-intro"
    >
      {/* Full-Viewport Flight Corridor */}
      <div className="relative w-full h-60 sm:h-72 flex items-center overflow-hidden mb-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-[#C9A227]/20"
        />

        <motion.div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 will-change-transform"
          animate={{
            left: `${leftPercent}%`,
            y: isExiting ? -12 : [0, -5, 0, 4, 0],
          }}
          transition={{
            left: { duration: isExiting ? 0.85 : 0.16, ease: 'easeOut' },
            y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center">
              <div className="px-3 py-1 bg-[#C9A227] text-[#0F2340] text-[11px] font-bold tracking-[0.18em] whitespace-nowrap shadow-[0_0_16px_rgba(201,162,39,0.45)]">
                DEC 3RD
              </div>
              <div className="w-7 h-[1.5px] bg-[#C9A227]/80" />
            </div>

            <svg
              viewBox="0 0 300 130"
              className="w-56 sm:w-72 h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]"
              aria-label="Helicopter flying across the screen"
            >
              <defs>
                <linearGradient id="hullGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5F0E8" />
                  <stop offset="65%" stopColor="#E5DEC9" />
                  <stop offset="100%" stopColor="#B8AF9B" />
                </linearGradient>
                <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#264C82" />
                  <stop offset="55%" stopColor="#0F2340" />
                  <stop offset="100%" stopColor="#060D1A" />
                </linearGradient>
              </defs>

              <rect x="160" y="20" width="8" height="16" rx="2" fill="#C9A227" />
              <ellipse cx="164" cy="20" rx="10" ry="3" fill="#060D1A" stroke="#C9A227" strokeWidth="1.5" />

              <g className="animate-rotor-spin" style={{ transformOrigin: '164px 18px' }}>
                <rect x="34" y="15" width="260" height="4.5" rx="2.2" fill="#F5F0E8" fillOpacity="0.92" />
                <rect x="34" y="15" width="32" height="4.5" rx="2" fill="#C9A227" />
                <rect x="262" y="15" width="32" height="4.5" rx="2" fill="#C9A227" />
              </g>

              <path d="M120 58 L26 52 L14 32 L28 32 L38 47 L124 47 Z" fill="url(#hullGrad)" />
              <path d="M24 62 L44 62 L40 67 L22 67 Z" fill="#C9A227" />

              <circle cx="21" cy="41" r="13" fill="none" stroke="#C9A227" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="21" cy="41" r="3" fill="#C9A227" />
              <line x1="21" y1="27" x2="21" y2="55" stroke="#F5F0E8" strokeWidth="2.5" strokeLinecap="round" />

              <path d="M126 37 C136 30, 186 30, 198 40 L198 48 L122 48 Z" fill="#163259" stroke="#C9A227" strokeWidth="1.2" />
              <path d="M122 40 L114 42 L114 47 L122 47 Z" fill="#C9A227" />

              <path d="M114 46 C122 39, 192 38, 218 50 C244 62, 254 78, 240 89 C226 100, 144 100, 118 89 C106 83, 106 54, 114 46 Z" fill="url(#hullGrad)" />
              <path d="M111 73 Q175 79 244 74 L242 82 Q175 87 114 81 Z" fill="#0F2340" />
              <path d="M112 72 Q175 78 245 73" fill="none" stroke="#C9A227" strokeWidth="2.5" />

              <path d="M178 46 C204 47, 228 57, 238 71 L178 71 Z" fill="url(#glassGrad)" stroke="#C9A227" strokeWidth="1.5" />
              <path d="M188 50 C203 52, 214 57, 222 65" fill="none" stroke="#F5F0E8" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
              <rect x="132" y="50" width="36" height="19" rx="4" fill="url(#glassGrad)" stroke="#C9A227" strokeWidth="1.2" />

              <line x1="142" y1="95" x2="133" y2="112" stroke="#C9A227" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="208" y1="95" x2="217" y2="112" stroke="#C9A227" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M114 112 L236 112 Q248 112 254 104" fill="none" stroke="#F5F0E8" strokeWidth="4.5" strokeLinecap="round" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Loading Label, Rotating Text & Gold Progress Bar */}
      <div className="w-full max-w-md px-6 flex flex-col items-center text-center">
        <p className="text-xs font-semibold tracking-[0.26em] text-[#C9A227] mb-2">
          LOADING BIRTHDAY...
        </p>
        <p className="font-quote italic text-lg text-[#F5F0E8]/90 mb-4 min-h-6" aria-live="polite">
          {statusMessage}
        </p>

        <div className="w-full flex items-center gap-3">
          <div
            className="flex-1 h-2 bg-[#F5F0E8]/15 border border-[#C9A227]/35 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Loading Birthday"
          >
            <div
              className="h-full bg-[#C9A227] transition-[width] duration-75 ease-linear shadow-[0_0_12px_rgba(201,162,39,0.65)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span
            className="text-sm font-bold text-[#C9A227] tabular-nums w-11 text-right"
            data-testid="chopper-progress"
          >
            {progress}%
          </span>
        </div>
      </div>
    </main>
  );
}
