import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';
import { ResilientImage } from './ResilientImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const current = items[activeIndex];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!current) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing memory: ${current.alt}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#09172B]/94 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      data-testid="gallery-lightbox"
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (delta > 50) onPrev();
        else if (delta < -50) onNext();
      }}
    >
      <button
        type="button"
        aria-label="Close lightbox backdrop"
        onClick={onClose}
        className="absolute inset-0 w-full h-full cursor-default"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="relative z-10 w-full max-w-4xl bg-[#0F2340] border border-[#C9A227]/55 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo lightbox"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg bg-[#09172B]/90 hover:bg-[#C9A227] text-[#F5F0E8] hover:text-[#0F2340] border border-[#C9A227]/60 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5F0E8]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-[#09172B] flex items-center justify-center max-h-[76vh] overflow-hidden p-3 sm:p-5">
          <ResilientImage
            src={current.src}
            alt={current.alt}
            fallbackTitle={current.caption}
            className="w-full h-full max-h-[70vh] object-contain"
          />
        </div>

        <div className="px-5 py-4 bg-[#0F2340] border-t border-[#C9A227]/25 flex items-center justify-between gap-4">
          <span className="text-xs text-[#C9A227] tabular-nums font-semibold tracking-[0.2em]">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous photo"
              className="px-3.5 py-2 rounded-lg bg-[#163259] hover:bg-[#C9A227] text-[#F5F0E8] hover:text-[#0F2340] border border-[#C9A227]/40 transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next photo"
              className="px-3.5 py-2 rounded-lg bg-[#163259] hover:bg-[#C9A227] text-[#F5F0E8] hover:text-[#0F2340] border border-[#C9A227]/40 transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
