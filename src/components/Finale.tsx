import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { RotateCcw, Wine } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface FinaleProps {
  onReplay: () => void;
  onCorkPopSound: () => void;
  onCelebrationSound: () => void;
}

const CHAMPAGNE_IMAGE_SRC =
  '/src/assets/images/champagne_toast_finale_1796265890610.jpg';

const BUBBLE_OFFSETS = [
  { x: -26, delay: 0, size: 8 },
  { x: 14, delay: 0.08, size: 6 },
  { x: -10, delay: 0.14, size: 9 },
  { x: 24, delay: 0.2, size: 7 },
  { x: 2, delay: 0.05, size: 7 },
  { x: -18, delay: 0.25, size: 5 },
  { x: 30, delay: 0.12, size: 6 },
];

export function Finale({
  onReplay,
  onCorkPopSound,
  onCelebrationSound,
}: FinaleProps) {
  const [isPopped, setIsPopped] = useState(false);
  const [popKey, setPopKey] = useState(0);
  const rafRef = useRef<number | null>(null);
  const timeoutIdsRef = useRef<number[]>([]);

  const clearConfettiTimers = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    timeoutIdsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutIdsRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearConfettiTimers();
    };
  }, []);

  const launchConfetti = () => {
    clearConfettiTimers();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const colors = ['#C9A227', '#DDB83C', '#E8C85A', '#F5F0E8', '#FFF8E7'];

    confetti({
      particleCount: prefersReducedMotion ? 40 : 90,
      spread: 95,
      startVelocity: 42,
      scalar: 1.15,
      ticks: 220,
      origin: { y: 0.56 },
      colors,
      disableForReducedMotion: true,
    });

    if (prefersReducedMotion) return;

    const sideBurstTimer = window.setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 68,
        startVelocity: 48,
        scalar: 1.1,
        ticks: 260,
        origin: { x: 0.08, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 68,
        startVelocity: 48,
        scalar: 1.1,
        ticks: 260,
        origin: { x: 0.92, y: 0.65 },
        colors,
      });
    }, 200);
    timeoutIdsRef.current.push(sideBurstTimer);

    const endAt = performance.now() + 2200;
    let lastEmit = 0;

    const rainFrame = (now: number) => {
      if (now - lastEmit >= 170) {
        lastEmit = now;
        confetti({
          particleCount: 8,
          angle: 90,
          spread: 75,
          startVelocity: 18,
          gravity: 0.85,
          scalar: 1.05,
          ticks: 300,
          origin: { x: Math.random(), y: -0.05 },
          colors,
        });
      }
      if (now < endAt) {
        rafRef.current = requestAnimationFrame(rainFrame);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(rainFrame);
  };

  const handlePop = () => {
    onCorkPopSound();
    const soundTimer = window.setTimeout(() => {
      onCelebrationSound();
    }, 180);
    timeoutIdsRef.current.push(soundTimer);
    setIsPopped(true);
    setPopKey((k) => k + 1);
    launchConfetti();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 min-h-[calc(100vh-4rem)] w-full max-w-4xl mx-auto px-4 sm:px-8 py-10 flex flex-col items-center justify-center text-center"
      data-testid="finale-section"
    >
      <p className="text-xs tracking-[0.26em] text-[#C9A227] font-semibold mb-4">
        ONE LAST THING...
      </p>

      {/* Luxury Champagne Bottle & Flutes Toast Showcase + Popping Cork & Bubbles */}
      <div className="relative flex items-center justify-center mb-7">
        {isPopped && (
          <div
            key={popKey}
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
          >
            <motion.div
              initial={{ y: 38, rotate: 0, opacity: 1 }}
              animate={{ y: -115, rotate: -32, opacity: 0 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="w-5 h-7 rounded-t-md bg-[#C9A227] border border-[#F5F0E8] shadow-lg"
            />
            {BUBBLE_OFFSETS.map((b, idx) => (
              <motion.span
                key={idx}
                initial={{ x: b.x * 0.3, y: 24, scale: 0.5, opacity: 0.95 }}
                animate={{ x: b.x * 2.2, y: -72, scale: 1.3, opacity: 0 }}
                transition={{ duration: 0.9, delay: b.delay, ease: 'easeOut' }}
                style={{ width: b.size, height: b.size }}
                className="absolute rounded-full bg-[#F5F0E8] border border-[#C9A227]"
              />
            ))}
          </div>
        )}

        <motion.div
          key={`champagne-${popKey}`}
          animate={
            isPopped
              ? { scale: [1, 1.04, 1], rotate: [0, -1.5, 1.5, 0] }
              : { scale: 1, rotate: 0 }
          }
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[2rem] border border-[#C9A227]/30 pointer-events-none"
          />
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border border-[#C9A227]/65 bg-[#060D1A] shadow-[0_0_48px_rgba(201,162,39,0.28)]">
            <ResilientImage
              src={CHAMPAGNE_IMAGE_SRC}
              alt="Chilled champagne bottle and two sparkling golden champagne flutes"
              fallbackTitle="Cheers to You"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1A]/45 via-transparent to-transparent"
            />
          </div>
        </motion.div>
      </div>

      {isPopped ? (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mx-auto mb-8"
          data-testid="cheers-reveal"
        >
          <h2
            className="font-display font-bold text-[#C9A227] tracking-tight mb-3 text-balance drop-shadow-[0_0_24px_rgba(201,162,39,0.3)]"
            style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.25rem)' }}
          >
            CHEERS TO YOU!
          </h2>
          <p className="font-display text-xl sm:text-2xl font-semibold text-[#F5F0E8] mb-3.5">
            HAPPY BIRTHDAY, MANAGER!
          </p>
          <p className="font-quote italic text-xl sm:text-2xl text-[#F5F0E8]/90 leading-relaxed">
            May this new chapter be filled with wisdom, joy, growth, favour and beautiful memories.
          </p>
        </motion.div>
      ) : (
        <div className="max-w-xl mx-auto mb-8">
          <h2
            className="font-display font-semibold text-[#F5F0E8] tracking-tight text-balance"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)' }}
          >
            Raise a Glass of Champagne!
          </h2>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={handlePop}
          className="px-9 py-3.5 rounded-full bg-[#C9A227] hover:bg-[#DDB83C] active:scale-[0.98] text-[#0F2340] text-sm sm:text-base font-bold tracking-[0.16em] shadow-[0_0_30px_rgba(201,162,39,0.35)] transition-all duration-200 inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F0E8] whitespace-nowrap cursor-pointer"
        >
          <Wine className="w-4 h-4" />
          <span>{isPopped ? 'POP AGAIN' : 'POP CHAMPAGNE'}</span>
        </button>

        {isPopped && (
          <button
            type="button"
            onClick={onReplay}
            className="px-6 py-3.5 rounded-full glass-dial-btn text-[#F5F0E8] text-xs sm:text-sm font-semibold tracking-[0.14em] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A227]"
          >
            <RotateCcw className="w-4 h-4 text-[#C9A227]" />
            <span>REPLAY EXPERIENCE</span>
          </button>
        )}
      </div>
    </motion.section>
  );
}
