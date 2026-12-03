import type { GalleryCategory, GalleryItem } from '../data/gallery';

export const VALID_BIRTH_YEARS = ['2000', '2001', '2002', '2003', '2004'] as const;

export const LOCK_ERROR_HINT = 'Try again, hint: Birth Year';

export function isValidBirthYearPin(pin: string): boolean {
  const normalized = pin.trim();
  return /^(200[0-4])$/.test(normalized);
}

export function appendDigitToPin(current: string, digit: string, maxLength = 4): string {
  if (!/^[0-9]$/.test(digit)) {
    return current;
  }
  if (current.length >= maxLength) {
    return current;
  }
  return current + digit;
}

export function removeLastDigit(current: string): string {
  if (current.length === 0) {
    return '';
  }
  return current.slice(0, -1);
}

export function getNextIndex(current: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (current + 1) % total;
}

export function getPrevIndex(current: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (current - 1 + total) % total;
}

export function clampProgress(value: number): number {
  if (Number.isNaN(value)) {
    return 0;
  }
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function shouldAutostartFromSearch(search: string): boolean {
  const params = new URLSearchParams(search);
  const value = params.get('autostart');
  return value === '1' || value === 'true';
}

export function getChopperLoadingMessage(progress: number): string {
  if (progress >= 100) return 'Birthday loading complete!';
  if (progress >= 78) return 'Almost there...';
  if (progress >= 52) return 'Making this moment unforgettable...';
  if (progress >= 25) return 'Gathering beautiful memories...';
  return 'Preparing something special...';
}

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export interface MelodyNote {
  freq: number;
  beatOffset: number;
  durationBeats: number;
  bassFreq?: number;
}

/**
 * Classic 25-note "Happy Birthday" arrangement in C major (3/4 waltz feel)
 * paired with warm root bass cues for the ambient celesta/piano player.
 */
export const BIRTHDAY_MELODY_NOTES: readonly MelodyNote[] = [
  // "Happy birthday to you"
  { freq: 392.0, beatOffset: 0.0, durationBeats: 0.75, bassFreq: 130.81 },
  { freq: 392.0, beatOffset: 0.75, durationBeats: 0.25 },
  { freq: 440.0, beatOffset: 1.0, durationBeats: 1.0 },
  { freq: 392.0, beatOffset: 2.0, durationBeats: 1.0 },
  { freq: 523.25, beatOffset: 3.0, durationBeats: 1.0, bassFreq: 130.81 },
  { freq: 493.88, beatOffset: 4.0, durationBeats: 2.0, bassFreq: 98.0 },
  // "Happy birthday to you"
  { freq: 392.0, beatOffset: 6.0, durationBeats: 0.75 },
  { freq: 392.0, beatOffset: 6.75, durationBeats: 0.25 },
  { freq: 440.0, beatOffset: 7.0, durationBeats: 1.0, bassFreq: 98.0 },
  { freq: 392.0, beatOffset: 8.0, durationBeats: 1.0 },
  { freq: 587.33, beatOffset: 9.0, durationBeats: 1.0 },
  { freq: 523.25, beatOffset: 10.0, durationBeats: 2.0, bassFreq: 130.81 },
  // "Happy birthday dear Goodluck"
  { freq: 392.0, beatOffset: 12.0, durationBeats: 0.75 },
  { freq: 392.0, beatOffset: 12.75, durationBeats: 0.25 },
  { freq: 783.99, beatOffset: 13.0, durationBeats: 1.0, bassFreq: 130.81 },
  { freq: 659.25, beatOffset: 14.0, durationBeats: 1.0 },
  { freq: 523.25, beatOffset: 15.0, durationBeats: 1.0, bassFreq: 174.61 },
  { freq: 493.88, beatOffset: 16.0, durationBeats: 1.0 },
  { freq: 440.0, beatOffset: 17.0, durationBeats: 1.8 },
  // "Happy birthday to you"
  { freq: 698.46, beatOffset: 19.0, durationBeats: 0.75, bassFreq: 174.61 },
  { freq: 698.46, beatOffset: 19.75, durationBeats: 0.25 },
  { freq: 659.25, beatOffset: 20.0, durationBeats: 1.0, bassFreq: 130.81 },
  { freq: 523.25, beatOffset: 21.0, durationBeats: 1.0 },
  { freq: 587.33, beatOffset: 22.0, durationBeats: 1.0, bassFreq: 98.0 },
  { freq: 523.25, beatOffset: 23.0, durationBeats: 2.5, bassFreq: 130.81 },
];

export function getMelodyLoopDurationMs(tempoBpm = 104, restBeats = 2.5): number {
  if (tempoBpm <= 0) return 16000;
  const beatMs = (60 / tempoBpm) * 1000;
  const last = BIRTHDAY_MELODY_NOTES[BIRTHDAY_MELODY_NOTES.length - 1];
  const totalBeats = last.beatOffset + last.durationBeats + Math.max(0, restBeats);
  return Math.round(totalBeats * beatMs);
}

