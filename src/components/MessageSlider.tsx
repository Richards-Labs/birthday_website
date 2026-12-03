import { useRef, useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MailOpen,
  Quote,
  RotateCw,
} from 'lucide-react';
import { MESSAGE_CONTRIBUTORS } from '../data/messages';
import { getNextIndex, getPrevIndex } from '../utils/birthdayLogic';

interface MessageSliderProps {
  onNextChapter: () => void;
  onSwipeSound?: () => void;
  onUnsealSound?: () => void;
}

export function MessageSlider({
  onNextChapter,
  onSwipeSound,
  onUnsealSound,
}: MessageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUnsealed, setIsUnsealed] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const isDraggingRef = useRef(false);

  const total = MESSAGE_CONTRIBUTORS.length;
  const current = MESSAGE_CONTRIBUTORS[activeIndex];

  const handleToggleSeal = () => {
    onUnsealSound?.();
    setIsUnsealed((prev) => !prev);
  };

  const handleNext = () => {
    onSwipeSound?.();
    setDirection(1);
    setIsUnsealed(false);
    setActiveIndex((prev) => getNextIndex(prev, total));
  };

  const handlePrev = () => {
    onSwipeSound?.();
    setDirection(-1);
    setIsUnsealed(false);
    setActiveIndex((prev) => getPrevIndex(prev, total));
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      handlePrev();
    }
    window.setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-14"
      data-testid="messages-section"
    >
      {/* Centered Heading (matches ref-site-8.png) */}
      <div className="text-center flex flex-col items-center mb-8">
        <p className="text-[11px] tracking-[0.26em] text-[#C9A227] font-semibold mb-2">
          CHAPTER TWO
        </p>
        <h2
          className="font-display font-semibold text-[#F5F0E8] tracking-tight mb-2 text-balance drop-shadow-[0_0_18px_rgba(201,162,39,0.2)]"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.15rem)' }}
        >
          Birthday Message
        </h2>
        <p className="font-quote italic text-base sm:text-lg text-[#F5F0E8]/75">
          Tap the seal to unseal...
        </p>
      </div>

      {/* Swipeable Sealed Envelope -> Cream Letter Card */}
      <div className="flex flex-col items-center">
        <div className="relative w-full max-w-xl overflow-hidden py-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              drag={total > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.28}
              onDragStart={() => {
                isDraggingRef.current = true;
              }}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0, x: direction * 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -48 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className={`perspective-1200 ${
                total > 1 ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  if (isDraggingRef.current) return;
                  handleToggleSeal();
                }}
                aria-pressed={isUnsealed}
                aria-label={
                  isUnsealed
                    ? 'Birthday letter opened. Tap to seal again.'
                    : 'Sealed birthday letter. Tap to open.'
                }
                data-testid="flip-card-button"
                className="relative w-full h-[435px] sm:h-[405px] text-left rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227] cursor-pointer"
              >
                <div
                  className={`relative w-full h-full preserve-3d transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isUnsealed ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT: Dark Glass Sealed Envelope (matches ref-site-8.png) */}
                  <div className="absolute inset-0 backface-hidden rounded-2xl bg-[#091426]/90 border border-[#C9A227]/45 shadow-[0_0_40px_rgba(201,162,39,0.16)] p-6 sm:p-8 flex flex-col items-center justify-center text-center overflow-hidden">
                    {/* Subtle Envelope Flap Lines */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 400 220"
                      className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0 0 L200 120 L400 0"
                        fill="none"
                        stroke="#C9A227"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M0 220 L150 115 M400 220 L250 115"
                        fill="none"
                        stroke="#C9A227"
                        strokeWidth="1"
                      />
                    </svg>

                    {/* Centered Glowing Seal Trigger */}
                    <div className="relative z-10 flex flex-col items-center my-4">
                      <div className="w-16 h-16 rounded-full glass-seal-ring flex items-center justify-center mb-4">
                        <MailOpen className="w-6 h-6 text-[#C9A227]" />
                      </div>
                      <p className="text-xs font-semibold tracking-[0.28em] text-[#F5F0E8]">
                        TAP TO OPEN
                      </p>
                    </div>
                  </div>

                  {/* BACK: Cream Book-Page Letter */}
                  <div
                    className="absolute inset-0 backface-hidden rotate-y-180 paper-surface text-[#0F2340] rounded-2xl border-2 border-[#C9A227] p-6 sm:p-8 shadow-2xl flex flex-col justify-between overflow-y-auto"
                    data-testid="flip-card-back"
                  >
                    <div className="flex items-center justify-end gap-4 border-b border-[#0F2340]/15 pb-3">
                      <Quote className="w-5 h-5 text-[#C9A227] shrink-0" />
                    </div>

                    <blockquote className="my-3 font-quote italic text-base sm:text-[1.2rem] text-[#0F2340] leading-relaxed">
                      &ldquo;{current.message}&rdquo;
                    </blockquote>

                    <div className="border-t border-[#0F2340]/15 pt-3 flex items-center justify-end gap-4">
                      <span className="text-xs text-[#0F2340]/60">December 3rd</span>
                    </div>
                  </div>
                </div>
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation & Unseal Button */}
        <div
          className={`w-full max-w-xl flex flex-wrap items-center gap-4 mt-5 ${
            total > 1 ? 'justify-between' : 'justify-center'
          }`}
        >
          {total > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous message"
              className="px-4 py-2.5 rounded-full glass-dial-btn text-[#F5F0E8] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
          )}

          <button
            type="button"
            onClick={handleToggleSeal}
            className="px-5 py-2.5 rounded-full bg-[#C9A227] hover:bg-[#DDB83C] text-[#0F2340] text-xs font-bold tracking-wider inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <RotateCw className="w-3.5 h-3.5" />
            {isUnsealed ? 'Seal Letter' : 'Reveal Message'}
          </button>

          {total > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next message"
              className="px-4 py-2.5 rounded-full glass-dial-btn text-[#F5F0E8] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Progress Dots */}
        {total > 1 && (
          <div
            className="flex flex-wrap items-center justify-center gap-2 mt-6"
            role="tablist"
            aria-label="Jump to contributor message"
          >
            {MESSAGE_CONTRIBUTORS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Message ${idx + 1}: ${item.name}`}
                  onClick={() => {
                    onSwipeSound?.();
                    setDirection(idx > activeIndex ? 1 : -1);
                    setIsUnsealed(false);
                    setActiveIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    active
                      ? 'w-7 bg-[#C9A227]'
                      : 'w-2 bg-[#F5F0E8]/25 hover:bg-[#F5F0E8]/55'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Continue to Grand Finale */}
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={onNextChapter}
          className="px-9 py-3.5 rounded-full bg-[#C9A227] hover:bg-[#DDB83C] text-[#0F2340] text-sm font-bold tracking-[0.16em] shadow-[0_0_26px_rgba(201,162,39,0.3)] transition-all inline-flex items-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F0E8]"
        >
          <span>CONTINUE</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.section>
  );
}
