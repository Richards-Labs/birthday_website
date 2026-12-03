import { BirthdayStage } from '../hooks/useBirthdayFlow';
import { AudioManager } from './AudioManager';
import { ProgressIndicator } from './ProgressIndicator';

interface HeaderProps {
  currentStage: BirthdayStage;
  highestReachedIndex: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onNavigate: (stage: BirthdayStage) => void;
}

export function Header({
  currentStage,
  highestReachedIndex,
  isMuted,
  onToggleMute,
  onNavigate,
}: HeaderProps) {
  const showChapters =
    currentStage === 'welcome' ||
    currentStage === 'gallery' ||
    currentStage === 'messages' ||
    currentStage === 'finale';

  if (!showChapters) {
    return (
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40">
        <AudioManager isMuted={isMuted} onToggleMute={onToggleMute} />
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-30 bg-[#060D1A]/75 backdrop-blur-md border-b border-[#C9A227]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-2.5 sm:py-0 sm:h-16 flex flex-wrap sm:flex-nowrap items-center justify-between gap-y-2 gap-x-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('welcome')}
          className="order-1 font-display text-base sm:text-lg font-semibold text-[#F5F0E8] tracking-tight whitespace-nowrap shrink-0 cursor-pointer hover:text-[#C9A227] transition-colors"
        >
          Mr Goodluck
        </button>

        {/* Zone 2: Minimal Chapter Links (single instance across mobile and desktop) */}
        <div className="order-3 sm:order-2 w-full sm:w-auto flex items-center justify-center border-t border-[#C9A227]/15 sm:border-t-0 pt-1.5 sm:pt-0 overflow-x-auto">
          <ProgressIndicator
            currentStage={currentStage}
            highestReachedIndex={highestReachedIndex}
            onNavigate={onNavigate}
          />
        </div>

        {/* Zone 3: Sound Control */}
        <div className="order-2 sm:order-3 flex items-center shrink-0">
          <AudioManager isMuted={isMuted} onToggleMute={onToggleMute} />
        </div>
      </div>
    </header>
  );
}
