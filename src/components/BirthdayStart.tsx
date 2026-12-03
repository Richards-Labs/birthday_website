import { motion } from 'motion/react';
import { ResilientImage } from './ResilientImage';

interface BirthdayStartProps {
  onStart: () => void;
}

const COVER_PORTRAIT_SRC = '/src/assets/images/real/goodluck_09_cover_seated.jpg';

export function BirthdayStart({ onStart }: BirthdayStartProps) {
  return (
    <main
      className="relative z-10 min-h-[calc(100vh-4rem)] w-full text-[#F5F0E8] flex flex-col items-center justify-center px-6 py-8 text-center overflow-hidden"
      data-testid="start-screen"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl mx-auto flex flex-col items-center"
      >
        <p className="text-[11px] sm:text-xs tracking-[0.28em] text-[#C9A227] font-semibold mb-2">
          CELEBRATING LESSONS AND GROWTH
        </p>

        {/* Glowing Editorial Title (matches ref-site-5.png) */}
        <h1
          className="font-display font-bold text-[#F5F0E8] tracking-tight leading-[1.06] mb-2 text-balance drop-shadow-[0_0_24px_rgba(201,162,39,0.28)]"
          style={{ fontSize: 'clamp(2.35rem, 5.5vw, 4.5rem)' }}
        >
          HAPPY BIRTHDAY
        </h1>

        <p
          className="font-display font-semibold text-[#C9A227] tracking-wide mb-3.5"
          style={{ fontSize: 'clamp(1.3rem, 2.8vw, 2.15rem)' }}
        >
          MR GOODLUCK AZEMOBOR
        </p>

        {/* Thin Decorative Gold Divider Line */}
        <div
          aria-hidden="true"
          className="w-36 h-[1px] bg-gradient-to-r from-transparent via-[#C9A227]/80 to-transparent mb-6"
        />

        {/* Seated Cross-Legged Cover Portrait inside Luminous Gold Double Halo */}
        <div className="relative mb-6 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.4rem] border border-[#C9A227]/20 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-[2.1rem] border border-[#C9A227]/40 shadow-[0_0_38px_rgba(201,162,39,0.28)] pointer-events-none"
          />
          <div className="relative w-44 sm:w-52 aspect-[3/4] rounded-[1.85rem] p-1 bg-[#0F2340] border border-[#C9A227]/75 overflow-hidden shadow-2xl">
            <ResilientImage
              src={COVER_PORTRAIT_SRC}
              alt="Mr. Goodluck Azemobor seated in a leather armchair"
              fallbackTitle="Mr. Goodluck Azemobor"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full rounded-[1.6rem] object-cover object-center"
            />
          </div>
        </div>

        <p className="text-xs sm:text-sm font-semibold tracking-[0.26em] text-[#C9A227] mb-2">
          DECEMBER 3RD
        </p>

        <p className="font-quote italic text-lg sm:text-xl text-[#F5F0E8]/80 max-w-md mb-6">
          A day to celebrate an extraordinary person.
        </p>

        {/* Glass Capsule START Button */}
        <motion.button
          type="button"
          onClick={onStart}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="px-11 py-3.5 rounded-full bg-[#C9A227] hover:bg-[#DDB83C] text-[#0F2340] text-sm sm:text-base font-bold tracking-[0.22em] shadow-[0_0_30px_rgba(201,162,39,0.4)] border border-[#F5F0E8]/30 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F0E8] whitespace-nowrap cursor-pointer"
        >
          START
        </motion.button>
      </motion.div>
    </main>
  );
}
