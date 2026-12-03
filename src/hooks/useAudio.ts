import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BIRTHDAY_MELODY_NOTES,
  getMelodyLoopDurationMs,
} from '../utils/birthdayLogic';

export type SoundEffectName =
  | 'tap'
  | 'unlock'
  | 'transition'
  | 'helicopter'
  | 'swipe'
  | 'unseal'
  | 'cork-pop'
  | 'celebration'
  | 'error';

const TEMPO_BPM = 104;
const BEAT_SEC = 60 / TEMPO_BPM;
const MASTER_VOLUME = 0.68;

/**
 * Web Audio API synthesizer for warm birthday music and tactile UI sound effects.
 * Zero external MP3 dependencies (no 404s), auto-arms on first user gesture,
 * and supports instant mute/unmute with clean oscillator/node teardown.
 */
export function useAudio() {
  const [isMuted, setIsMuted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const bgTimerRef = useRef<number | null>(null);
  const chopperStopRef = useRef<(() => void) | null>(null);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    isMutedRef.current = isMuted;
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        isMuted ? 0 : MASTER_VOLUME,
        ctxRef.current.currentTime,
        0.06
      );
    }
  }, [isMuted]);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = isMutedRef.current ? 0 : MASTER_VOLUME;
      master.connect(ctx.destination);
      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playBellNote = useCallback(
    (
      freq: number,
      startOffset: number,
      duration: number,
      volume = 0.14,
      withHarmonic = true
    ) => {
      const ctx = ensureContext();
      const master = masterGainRef.current;
      if (!ctx || !master || isMutedRef.current) return;

      const t0 = ctx.currentTime + startOffset;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(volume, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      osc.connect(gain);
      gain.connect(master);
      osc.start(t0);
      osc.stop(t0 + duration + 0.05);

      if (withHarmonic) {
        const shimmer = ctx.createOscillator();
        const shimmerGain = ctx.createGain();
        shimmer.type = 'sine';
        shimmer.frequency.setValueAtTime(freq * 2, t0);
        shimmerGain.gain.setValueAtTime(0.0001, t0);
        shimmerGain.gain.linearRampToValueAtTime(volume * 0.25, t0 + 0.015);
        shimmerGain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration * 0.6);
        shimmer.connect(shimmerGain);
        shimmerGain.connect(master);
        shimmer.start(t0);
        shimmer.stop(t0 + duration + 0.04);
      }
    },
    [ensureContext]
  );

  const playNoiseBurst = useCallback(
    (
      duration: number,
      filterType: BiquadFilterType,
      filterFreq: number,
      volume: number,
      startOffset = 0
    ) => {
      const ctx = ensureContext();
      const master = masterGainRef.current;
      if (!ctx || !master || isMutedRef.current) return;

      const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = filterFreq;

      const gain = ctx.createGain();
      const t0 = ctx.currentTime + startOffset;
      gain.gain.setValueAtTime(volume, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      source.start(t0);
      source.stop(t0 + duration + 0.02);
    },
    [ensureContext]
  );

  const startBackgroundMusic = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx || bgTimerRef.current !== null) return;

    setIsMusicPlaying(true);

    const scheduleLoop = () => {
      if (isMutedRef.current) return;

      BIRTHDAY_MELODY_NOTES.forEach((note) => {
        const startOffset = note.beatOffset * BEAT_SEC;
        const duration = Math.max(0.25, note.durationBeats * BEAT_SEC * 1.15);
        playBellNote(note.freq, startOffset, duration, 0.14, true);

        if (note.bassFreq) {
          playBellNote(note.bassFreq, startOffset, duration * 1.5, 0.09, false);
        }
      });
    };

    scheduleLoop();
    const loopMs = getMelodyLoopDurationMs(TEMPO_BPM, 2.5);
    bgTimerRef.current = window.setInterval(scheduleLoop, loopMs);
  }, [ensureContext, playBellNote]);

  const stopHelicopter = useCallback(() => {
    if (chopperStopRef.current) {
      chopperStopRef.current();
      chopperStopRef.current = null;
    }
  }, []);

  const playEffect = useCallback(
    (effect: SoundEffectName) => {
      const ctx = ensureContext();
      const master = masterGainRef.current;
      if (!ctx || !master || isMutedRef.current) return;

      if (effect === 'tap') {
        playBellNote(880, 0, 0.08, 0.09, false);
      } else if (effect === 'unlock') {
        [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((freq, idx) => {
          playBellNote(freq, idx * 0.075, 0.65, 0.14, true);
        });
      } else if (effect === 'transition') {
        playBellNote(392.0, 0, 0.42, 0.1, true);
        playBellNote(523.25, 0.08, 0.55, 0.11, true);
      } else if (effect === 'swipe') {
        playNoiseBurst(0.11, 'bandpass', 1100, 0.09, 0);
      } else if (effect === 'unseal') {
        [659.25, 830.61, 987.77].forEach((freq, idx) => {
          playBellNote(freq, idx * 0.055, 0.48, 0.11, true);
        });
      } else if (effect === 'error') {
        playBellNote(196.0, 0, 0.16, 0.15, false);
        playBellNote(164.81, 0.12, 0.22, 0.15, false);
      } else if (effect === 'cork-pop') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.45, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
        osc.connect(gain);
        gain.connect(master);
        osc.start();
        osc.stop(ctx.currentTime + 0.16);

        // Champagne effervescent fizz tail
        playNoiseBurst(0.55, 'highpass', 2600, 0.22, 0.05);
      } else if (effect === 'celebration') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          playBellNote(freq, idx * 0.08, 1.0, 0.15, true);
        });
        [392.0, 392.0, 783.99, 659.25, 523.25].forEach((freq, idx) => {
          playBellNote(freq, 0.48 + idx * 0.18, 0.55, 0.13, true);
        });
      } else if (effect === 'helicopter') {
        stopHelicopter();
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const baseGain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.value = 68;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 240;

        lfo.frequency.value = 11.5;
        lfoGain.gain.value = 0.09;
        baseGain.gain.value = 0.12;

        lfo.connect(lfoGain);
        lfoGain.connect(baseGain.gain);

        osc.connect(filter);
        filter.connect(baseGain);
        baseGain.connect(master);

        // Add subtle rotor wind noise layer
        const bufferLen = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferLen, ctx.sampleRate);
        const channel = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferLen; i += 1) {
          channel[i] = Math.random() * 2 - 1;
        }
        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = noiseBuffer;
        noiseSrc.loop = true;

        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.value = 420;
        const noiseGain = ctx.createGain();
        noiseGain.gain.value = 0.055;

        noiseSrc.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(master);

        osc.start();
        lfo.start();
        noiseSrc.start();

        chopperStopRef.current = () => {
          try {
            baseGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
            noiseGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
            window.setTimeout(() => {
              osc.stop();
              lfo.stop();
              noiseSrc.stop();
            }, 260);
          } catch {
            // ignore already stopped
          }
        };
      }
    },
    [ensureContext, playBellNote, playNoiseBurst, stopHelicopter]
  );

  const toggleMute = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const ctx = ensureContext();
    if (masterGainRef.current && ctx) {
      masterGainRef.current.gain.setTargetAtTime(
        nextMuted ? 0 : MASTER_VOLUME,
        ctx.currentTime,
        0.04
      );
    }

    if (!nextMuted) {
      startBackgroundMusic();
      playBellNote(659.25, 0, 0.25, 0.1, true);
    }
  }, [ensureContext, playBellNote, startBackgroundMusic]);

  // Arm background audio on the visitor's very first interaction anywhere in the app
  useEffect(() => {
    const handleFirstGesture = () => {
      if (!isMutedRef.current) {
        startBackgroundMusic();
      }
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [startBackgroundMusic]);

  useEffect(() => {
    return () => {
      if (bgTimerRef.current !== null) {
        window.clearInterval(bgTimerRef.current);
      }
      stopHelicopter();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, [stopHelicopter]);

  return {
    isMuted,
    isMusicPlaying,
    toggleMute,
    startBackgroundMusic,
    playEffect,
    stopHelicopter,
  };
}
