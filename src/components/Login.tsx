import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, Delete, X } from 'lucide-react';
import {
  LOCK_ERROR_HINT,
  appendDigitToPin,
  isValidBirthYearPin,
  removeLastDigit,
} from '../utils/birthdayLogic';
import { ResilientImage } from './ResilientImage';

interface LoginProps {
  onUnlock: () => void;
  onUserInteract: () => void;
  onTapSound?: () => void;
  onUnlockSound?: () => void;
  onErrorSound: () => void;
}

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

const HERO_PORTRAIT_SRC = '/src/assets/images/real/goodluck_09_cover_seated.jpg';

export function Login({
  onUnlock,
  onUserInteract,
  onTapSound,
  onUnlockSound,
  onErrorSound,
}: LoginProps) {
  const [isKeypadRevealed, setIsKeypadRevealed] = useState(false);
  const [showHintModal, setShowHintModal] = useState(false);
  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [isDoorOpening, setIsDoorOpening] = useState(false);

  const evaluatePin = (candidate: string) => {
    if (candidate.length < 4 || isDoorOpening) return;

    if (isValidBirthYearPin(candidate)) {
      setErrorMsg(null);
      onUnlockSound?.();
      setIsDoorOpening(true);
      window.setTimeout(() => {
        onUnlock();
      }, 1050);
    } else {
      onErrorSound();
      setErrorMsg(LOCK_ERROR_HINT);
      setIsShaking(true);
      window.setTimeout(() => {
        setIsShaking(false);
        setPin('');
      }, 450);
    }
  };

  const handleDigit = (digit: string) => {
    if (isDoorOpening) return;
    onUserInteract();
    onTapSound?.();
    if (errorMsg) setErrorMsg(null);
    const next = appendDigitToPin(pin, digit, 4);
    setPin(next);
    if (next.length === 4) {
      evaluatePin(next);
    }
  };

  const handleBackspace = () => {
    if (isDoorOpening) return;
    onUserInteract();
    onTapSound?.();
    if (errorMsg) setErrorMsg(null);
    setPin((prev) => removeLastDigit(prev));
  };

  const handleClear = () => {
    if (isDoorOpening) return;
    onUserInteract();
    onTapSound?.();
    setErrorMsg(null);
    setPin('');
  };

  const handleSealClick = () => {
    if (isDoorOpening) return;
    onUserInteract();
    onTapSound?.();
    if (!isKeypadRevealed) {
      setIsKeypadRevealed(true);
    } else {
      setShowHintModal(true);
    }
  };

  const keyHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyHandlerRef.current = (e: KeyboardEvent) => {
    if (isDoorOpening) return;
    if (showHintModal && e.key === 'Escape') {
      setShowHintModal(false);
      return;
    }
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      if (!isKeypadRevealed) setIsKeypadRevealed(true);
      handleDigit(e.key);
    } else if (e.key === 'Backspace' && isKeypadRevealed) {
      e.preventDefault();
      handleBackspace();
    } else if (e.key === 'Escape' && isKeypadRevealed) {
      e.preventDefault();
      handleClear();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => keyHandlerRef.current(e);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <main
      className="relative min-h-screen w-full text-[#F5F0E8] flex flex-col items-center justify-center px-4 py-8 overflow-hidden select-none"
      data-testid="lock-screen"
    >
      {/* Door Opening Curtain Transition */}
      {isDoorOpening && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 pointer-events-none flex"
        >
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '-100%' }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="w-1/2 h-full bg-[#060D1A] border-r-2 border-[#C9A227] shadow-[0_0_40px_rgba(201,162,39,0.5)]"
          />
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="w-1/2 h-full bg-[#060D1A] border-l-2 border-[#C9A227] shadow-[0_0_40px_rgba(201,162,39,0.5)]"
          />
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: isDoorOpening ? 0 : 1,
          scale: isDoorOpening ? 1.04 : 1,
          y: 0,
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-sm flex flex-col items-center text-center"
      >
        {/* Circular Glass Lens Seal Trigger (matches birthdayp3.pages.dev) */}
        <button
          type="button"
          onClick={handleSealClick}
          aria-label={
            isKeypadRevealed
              ? 'View enlarged portrait and passkey hint'
              : 'Click picture to reveal passkey entry'
          }
          className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227] rounded-full mb-4"
        >
          <div className="glass-seal-ring w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1.5 transition-transform duration-200 group-hover:scale-105">
            <div className="w-full h-full rounded-full overflow-hidden border border-[#C9A227]/45">
              <ResilientImage
                src={HERO_PORTRAIT_SRC}
                alt="Portrait seal of Mr. Goodluck Azemobor"
                fallbackTitle="Mr. Goodluck"
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <span className="mt-2 inline-flex items-center justify-center text-[#C9A227] opacity-85 group-hover:opacity-100 transition-opacity">
            <BookOpen className="w-3.5 h-3.5" />
          </span>
        </button>

        {/* Initial LOCKED state vs Revealed SECURE SYSTEM ENTRY */}
        <AnimatePresence mode="wait">
          {!isKeypadRevealed ? (
            <motion.div
              key="locked-prompt"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center"
            >
              <button
                type="button"
                onClick={handleSealClick}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A227] rounded-lg px-4 py-2"
              >
                <h1 className="font-quote text-2xl sm:text-3xl font-normal tracking-[0.28em] text-[#F5F0E8] mb-2 drop-shadow-[0_0_12px_rgba(245,240,232,0.2)]">
                  LOCKED
                </h1>
                <p className="text-xs text-[#F5F0E8]/55 tracking-wide">
                  Click on picture above to reveal passkey entry •
                </p>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="passkey-console"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[280px] flex flex-col items-center"
            >
              {/* Thin Gold Line + Label */}
              <div className="w-full flex items-center gap-2.5 mb-2.5">
                <span className="h-[1px] flex-1 bg-[#C9A227]/30" />
                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#C9A227]/90 whitespace-nowrap">
                  SECURE SYSTEM ENTRY
                </span>
                <span className="h-[1px] flex-1 bg-[#C9A227]/30" />
              </div>

              {/* Recessed Glass LCD Display */}
              <div
                className={`relative w-full h-12 rounded-xl glass-lcd-screen flex items-center justify-center overflow-hidden mb-2 ${
                  isShaking ? 'animate-keypad-shake' : ''
                }`}
                aria-live="polite"
                data-testid="pin-display"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F5F0E8]/5 via-transparent to-transparent"
                />
                <span className="font-mono text-xl tracking-[0.65em] pl-[0.65em] text-[#F5F0E8] drop-shadow-[0_0_8px_rgba(201,162,39,0.75)] tabular-nums">
                  {[0, 1, 2, 3].map((i) => pin[i] ?? '•').join('')}
                </span>
              </div>

              {/* Error or Guidance Line */}
              <div className="min-h-5 flex items-center justify-center mb-2.5">
                {errorMsg ? (
                  <p role="alert" className="text-xs font-medium text-[#C9A227]">
                    {errorMsg}
                  </p>
                ) : (
                  <p className="text-[11px] text-[#F5F0E8]/55">
                    Mr. Goodluck Azemobor · Dec 3rd
                  </p>
                )}
              </div>

              {/* 3x4 Glass Dial Keypad */}
              <div
                className={`w-full grid grid-cols-3 gap-2.5 ${
                  isShaking ? 'animate-keypad-shake' : ''
                }`}
                role="group"
                aria-label="Passcode number pad"
              >
                {KEYPAD_ROWS.flat().map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleDigit(digit)}
                    disabled={isDoorOpening}
                    aria-label={`Digit ${digit}`}
                    className="glass-dial-btn h-12 rounded-xl text-[#F5F0E8] text-base font-medium tabular-nums active:scale-95 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C9A227] disabled:opacity-50 cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={handleBackspace}
                  disabled={isDoorOpening}
                  aria-label="Backspace"
                  className="glass-dial-btn h-12 rounded-xl text-[#F5F0E8]/85 flex items-center justify-center active:scale-95 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C9A227] disabled:opacity-50 cursor-pointer"
                >
                  <Delete className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDigit('0')}
                  disabled={isDoorOpening}
                  aria-label="Digit 0"
                  className="glass-dial-btn h-12 rounded-xl text-[#F5F0E8] text-base font-medium tabular-nums active:scale-95 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C9A227] disabled:opacity-50 cursor-pointer"
                >
                  0
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isDoorOpening}
                  aria-label="Clear passcode"
                  className="glass-dial-btn h-12 rounded-xl text-[#C9A227] text-[11px] font-semibold tracking-wider uppercase active:scale-95 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C9A227] disabled:opacity-50 cursor-pointer"
                >
                  Clear
                </button>
              </div>

              <p className="mt-4 text-[10px] tracking-[0.14em] text-[#F5F0E8]/45 uppercase">
                Hint: Birth Year
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Enlarged Portrait Hint Modal (matches ref-site-3.png) */}
      <AnimatePresence>
        {showHintModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged portrait and passkey hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#060D1A]/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              aria-label="Close hint modal backdrop"
              onClick={() => setShowHintModal(false)}
              className="absolute inset-0 w-full h-full cursor-default"
            />
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative z-10 w-full max-w-sm rounded-2xl overflow-hidden bg-[#0F2340] border border-[#C9A227]/55 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setShowHintModal(false)}
                aria-label="Close passkey hint"
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-[#060D1A]/85 text-[#F5F0E8] hover:bg-[#C9A227] hover:text-[#0F2340] border border-[#C9A227]/50 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="aspect-[4/4.3] w-full overflow-hidden">
                <ResilientImage
                  src={HERO_PORTRAIT_SRC}
                  alt="Enlarged portrait of Mr. Goodluck Azemobor"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-4 bg-[#060D1A] border-t border-[#C9A227]/30 text-center">
                <p className="text-xs font-semibold tracking-[0.28em] text-[#F5F0E8]">
                  PASSKEY = BIRTH YEAR (2000 – 2004)
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
