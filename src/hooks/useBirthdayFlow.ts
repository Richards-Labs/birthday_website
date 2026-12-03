import { useCallback, useState } from 'react';
import { shouldAutostartFromSearch } from '../utils/birthdayLogic';

export type BirthdayStage =
  | 'login'
  | 'chopper'
  | 'welcome'
  | 'gallery'
  | 'messages'
  | 'finale';

export const STAGE_ORDER: BirthdayStage[] = [
  'login',
  'chopper',
  'welcome',
  'gallery',
  'messages',
  'finale',
];

export const STAGE_LABELS: Record<BirthdayStage, string> = {
  login: 'Secret Entrance',
  chopper: 'Arrival',
  welcome: 'Cover',
  gallery: 'Chapter I · Memories',
  messages: 'Chapter II · Message',
  finale: 'Chapter III · Cheers',
};

export function useBirthdayFlow() {
  const [stage, setStage] = useState<BirthdayStage>(() =>
    typeof window !== 'undefined' && shouldAutostartFromSearch(window.location.search)
      ? 'gallery'
      : 'login'
  );
  const [highestReachedIndex, setHighestReachedIndex] = useState<number>(() =>
    typeof window !== 'undefined' && shouldAutostartFromSearch(window.location.search)
      ? 3
      : 0
  );

  const goToStage = useCallback((nextStage: BirthdayStage) => {
    setStage(nextStage);
    const idx = STAGE_ORDER.indexOf(nextStage);
    setHighestReachedIndex((prev) => Math.max(prev, idx));
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const restartExperience = useCallback(() => {
    setStage('login');
    setHighestReachedIndex(0);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return {
    stage,
    stageIndex: STAGE_ORDER.indexOf(stage),
    highestReachedIndex,
    goToStage,
    restartExperience,
  };
}
