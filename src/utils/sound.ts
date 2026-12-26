const SOUND_STORAGE_KEY = 'falgir_sound_enabled_v1';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    return raw !== 'false';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // ignore storage errors
  }
}

function playNoiseBurst(durationSec: number, filterFreq: number, q: number, gainPeak: number) {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const sampleCount = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.45));
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = filterFreq;
  filter.Q.value = q;

  const gain = ctx.createGain();
  const now = ctx.currentTime;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(now);
}

function playTone(
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  gainPeak: number,
  type: OscillatorType = 'sine',
) {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  osc.type = type;
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + durationSec);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/** Gentle paper page turn for Hafez / Rumi divan opening */
export function playPageTurn() {
  playNoiseBurst(0.24, 1450, 1.1, 0.07);
  window.setTimeout(() => playTone(320, 240, 0.22, 0.018, 'triangle'), 40);
}

/** Subtle Tarot card shuffle ripple */
export function playCardShuffle() {
  playNoiseBurst(0.11, 2100, 1.6, 0.06);
  window.setTimeout(() => playNoiseBurst(0.12, 1850, 1.4, 0.055), 110);
  window.setTimeout(() => playNoiseBurst(0.14, 2300, 1.5, 0.05), 220);
}

/** Soft chime & crisp snap when flipping a Tarot card */
export function playCardFlip() {
  playNoiseBurst(0.08, 2400, 2.0, 0.045);
  playTone(587.33, 440, 0.32, 0.025, 'sine');
}

/** Warm wooden tasbih bead click for Istikhara */
export function playBeadClick() {
  playTone(620, 210, 0.045, 0.08, 'triangle');
  playNoiseBurst(0.025, 1600, 3.0, 0.04);
}

/** Calm ceramic cup settle for coffee reading */
export function playCupSettle() {
  playTone(260, 190, 0.18, 0.045, 'sine');
  window.setTimeout(() => playTone(520, 410, 0.28, 0.02, 'triangle'), 80);
}
