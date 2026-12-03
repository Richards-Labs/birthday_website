import { useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  LayoutGrid,
  Layers,
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { getNextIndex, getPrevIndex } from '../utils/birthdayLogic';
import { Lightbox } from './Lightbox';
import { ResilientImage } from './ResilientImage';

interface GalleryProps {
  onNextChapter: () => void;
  onSwipeSound?: () => void;
}

export function Gallery({ onNextChapter, onSwipeSound }: GalleryProps) {
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');
  const [deckIndex, setDeckIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = GALLERY_ITEMS;
  const safeDeckIndex =
    visibleItems.length > 0 ? deckIndex % visibleItems.length : 0;

  const prevDeckIdx = getPrevIndex(safeDeckIndex, visibleItems.length);
  const nextDeckIdx = getNextIndex(safeDeckIndex, visibleItems.length);

  const handleDeckDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (visibleItems.length <= 1) return;
    if (info.offset.x < -50 || info.velocity.x < -280) {
      onSwipeSound?.();
      setDeckIndex((prev) => getNextIndex(prev, visibleItems.length));
    } else if (info.offset.x > 50 || info.velocity.x > 280) {
      onSwipeSound?.();
      setDeckIndex((prev) => getPrevIndex(prev, visibleItems.length));
    }
  };

  const activePhoto = visibleItems[safeDeckIndex];

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-8"
      data-testid="gallery-section"
    >
      {/* Centered Editorial Heading (matches ref-site-7.png) */}
      <div className="text-center flex flex-col items-center mb-5">
        <p className="text-[11px] tracking-[0.26em] text-[#C9A227] font-semibold mb-1.5">
          CHAPTER ONE
        </p>
        <h2
          className="font-display font-semibold text-[#F5F0E8] tracking-tight mb-2 drop-shadow-[0_0_20px_rgba(201,162,39,0.2)]"
          style={{ fontSize: 'clamp(1.85rem, 4vw, 3rem)' }}
        >
          Memories
        </h2>
        <div
          aria-hidden="true"
          className="w-28 h-[1px] bg-gradient-to-r from-transparent via-[#C9A227]/75 to-transparent mb-2"
        />
        <p className="font-quote italic text-base sm:text-lg text-[#F5F0E8]/75">
          {viewMode === 'deck'
            ? 'Swipe for more ✦ · Click photo to enlarge'
            : 'A collection of moments, laughter and memories worth keeping.'}
        </p>
      </div>

      {/* Deck/Grid View Switch */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center gap-1 p-1 rounded-full bg-[#0F2340]/80 border border-[#C9A227]/30">
          <button
            type="button"
            onClick={() => setViewMode('deck')}
            aria-pressed={viewMode === 'deck'}
            className={`px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'deck'
                ? 'bg-[#C9A227] text-[#0F2340] font-semibold'
                : 'text-[#F5F0E8]/75 hover:text-[#F5F0E8]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Deck</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#C9A227] text-[#0F2340] font-semibold'
                : 'text-[#F5F0E8]/75 hover:text-[#F5F0E8]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* View 1: Signature Horizontal Swipeable Stacked Deck (matches ref-site-7.png) */}
      {viewMode === 'deck' && activePhoto && (
        <div className="flex flex-col items-center">
          <div className="relative w-full max-w-4xl h-[340px] sm:h-[380px] flex items-center justify-center overflow-hidden">
            {/* Previous Peek Card */}
            {visibleItems.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  onSwipeSound?.();
                  setDeckIndex(prevDeckIdx);
                }}
                aria-label={`Previous memory: ${visibleItems[prevDeckIdx].caption}`}
                className="hidden sm:block absolute left-4 md:left-14 w-52 md:w-60 h-[280px] rounded-2xl overflow-hidden border border-[#C9A227]/30 bg-[#09172B] opacity-60 scale-90 -rotate-3 transition-all duration-300 hover:opacity-85 cursor-pointer z-10"
              >
                <ResilientImage
                  src={visibleItems[prevDeckIdx].src}
                  alt={visibleItems[prevDeckIdx].alt}
                  className="w-full h-full object-cover"
                />
              </button>
            )}

            {/* Next Peek Card */}
            {visibleItems.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  onSwipeSound?.();
                  setDeckIndex(nextDeckIdx);
                }}
                aria-label={`Next memory: ${visibleItems[nextDeckIdx].caption}`}
                className="hidden sm:block absolute right-4 md:right-14 w-52 md:w-60 h-[280px] rounded-2xl overflow-hidden border border-[#C9A227]/30 bg-[#09172B] opacity-60 scale-90 rotate-3 transition-all duration-300 hover:opacity-85 cursor-pointer z-10"
              >
                <ResilientImage
                  src={visibleItems[nextDeckIdx].src}
                  alt={visibleItems[nextDeckIdx].alt}
                  className="w-full h-full object-cover"
                />
              </button>
            )}

            {/* Center Active Draggable Photo Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.id}
                drag={visibleItems.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={handleDeckDragEnd}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28 }}
                className="relative z-20 w-[280px] sm:w-[320px] h-[330px] sm:h-[365px] cursor-grab active:cursor-grabbing"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(safeDeckIndex)}
                  aria-label={`Open memory: ${activePhoto.caption}`}
                  className="group relative w-full h-full rounded-2xl overflow-hidden bg-[#09172B] border border-[#C9A227]/65 shadow-[0_0_36px_rgba(201,162,39,0.22)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227] cursor-pointer"
                >
                  <ResilientImage
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fallbackTitle={activePhoto.caption}
                    className={`w-full h-full object-cover ${
                      activePhoto.objectPosition || 'object-center'
                    } transition-transform duration-500 group-hover:scale-[1.03]`}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#060D1A]/80 border border-[#C9A227]/50 text-[#C9A227] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-4 h-4" />
                  </div>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Deck Controls */}
          <div className="flex items-center gap-4 mt-4">
            <button
              type="button"
              onClick={() => {
                onSwipeSound?.();
                setDeckIndex(prevDeckIdx);
              }}
              aria-label="Previous memory photo"
              className="w-10 h-10 rounded-full glass-dial-btn text-[#F5F0E8] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-semibold tracking-[0.2em] text-[#C9A227] tabular-nums">
              {String(safeDeckIndex + 1).padStart(2, '0')} /{' '}
              {String(visibleItems.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => {
                onSwipeSound?.();
                setDeckIndex(nextDeckIdx);
              }}
              aria-label="Next memory photo"
              className="w-10 h-10 rounded-full glass-dial-btn text-[#F5F0E8] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* View 2: Responsive Editorial Masonry Grid */}
      {viewMode === 'grid' && (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open memory: ${item.caption}`}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-[#09172B] border border-[#C9A227]/35 hover:border-[#C9A227] p-2 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] cursor-pointer"
            >
              <div className={`relative w-full ${item.aspectClass} overflow-hidden rounded-xl`}>
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.caption}
                  className={`w-full h-full object-cover ${
                    item.objectPosition || 'object-center'
                  } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Centered Chapter Transition Action (matches ref-site-7.png) */}
      <div className="mt-7 flex justify-center">
        <button
          type="button"
          onClick={onNextChapter}
          className="px-9 py-3.5 rounded-full bg-[#C9A227] hover:bg-[#DDB83C] text-[#0F2340] text-sm font-bold tracking-[0.16em] shadow-[0_0_26px_rgba(201,162,39,0.3)] transition-all inline-flex items-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F0E8]"
        >
          <span>CONTINUE TO MESSAGE</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            items={visibleItems}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={() => {
              onSwipeSound?.();
              setLightboxIndex((prev) =>
                prev !== null ? getPrevIndex(prev, visibleItems.length) : 0
              );
            }}
            onNext={() => {
              onSwipeSound?.();
              setLightboxIndex((prev) =>
                prev !== null ? getNextIndex(prev, visibleItems.length) : 0
              );
            }}
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}
