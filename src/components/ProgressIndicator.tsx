import { BirthdayStage, STAGE_LABELS } from '../hooks/useBirthdayFlow';

interface ProgressIndicatorProps {
  currentStage: BirthdayStage;
  highestReachedIndex: number;
  onNavigate: (stage: BirthdayStage) => void;
}

const CHAPTER_STAGES: { id: BirthdayStage; shortLabel: string; index: number }[] = [
  { id: 'welcome', shortLabel: 'Cover', index: 2 },
  { id: 'gallery', shortLabel: 'Gallery', index: 3 },
  { id: 'messages', shortLabel: 'Message', index: 4 },
  { id: 'finale', shortLabel: 'Cheers', index: 5 },
];

export function ProgressIndicator({
  currentStage,
  highestReachedIndex,
  onNavigate,
}: ProgressIndicatorProps) {
  return (
    <nav
      aria-label="Birthday story chapters"
      className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium"
    >
      {CHAPTER_STAGES.map((chapter) => {
        const isActive = currentStage === chapter.id;
        const isUnlocked = highestReachedIndex >= chapter.index || isActive;

        return (
          <button
            key={chapter.id}
            type="button"
            disabled={!isUnlocked}
            onClick={() => onNavigate(chapter.id)}
            aria-current={isActive ? 'step' : undefined}
            title={STAGE_LABELS[chapter.id]}
            className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] ${
              isActive
                ? 'text-[#C9A227] font-semibold'
                : isUnlocked
                ? 'text-[#F5F0E8]/80 hover:text-[#F5F0E8] cursor-pointer'
                : 'text-[#F5F0E8]/30 cursor-not-allowed'
            }`}
          >
            {chapter.shortLabel}
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C9A227]"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
