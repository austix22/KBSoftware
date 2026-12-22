/**
 * Studio-grade tactile Web Audio API UI sound engine for KoraBase.
 * Uses filtered acoustic micro-transients, damped body resonances, and
 * warm low-passed harmonics (inspired by macOS / modern hardware haptics).
 */

const STORAGE_KEY = 'korabase_ui_sound';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled: boolean = true;
  private lastHoverAt: number = 0;
  private lastKeystrokeAt: number = 0;
  private unlocked: boolean = false;
  private listeners: Set<(enabled: boolean) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored !== null) {
          this.enabled = stored === 'true';
        }
      } catch {
        // Ignore storage restrictions
      }

      const unlock = () => {
        this.ensureContext();
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        this.unlocked = true;
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
      };

      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Master studio warmth bus: smooth low-pass so nothing ever sounds harsh or staticky
      const warmthFilter = this.ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 3200;
      warmthFilter.Q.value = 0.65;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.82;

      this.masterGain.connect(warmthFilter);
      warmthFilter.connect(this.ctx.destination);

      // Pre-generate 0.15s soft white noise buffer for tactile micro-transients
      const length = Math.floor(this.ctx.sampleRate * 0.15);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getOutput(): AudioNode | null {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return null;
    return this.masterGain;
  }

  /** Plays a short filtered acoustic noise burst (tactile snap/brush) */
  private triggerNoiseBurst(
    now: number,
    duration: number,
    centerFreq: number,
    q: number,
    peakGain: number
  ): void {
    if (!this.ctx || !this.noiseBuffer || !this.masterGain) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq, now);
    filter.Q.setValueAtTime(q, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.0018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    src.start(now);
    src.stop(now + duration + 0.004);
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public isUnlocked(): boolean {
    return this.unlocked;
  }

  public subscribe(listener: (enabled: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    this.unlocked = true;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(this.enabled));
    } catch {
      // Ignore storage errors
    }
    this.listeners.forEach((fn) => fn(this.enabled));
    if (this.enabled) {
      this.playTab();
    }
    return this.enabled;
  }

  /** Whisper-soft matte trackpad brush on hover — felt more than heard */
  public playHover(): void {
    if (!this.enabled || !this.unlocked) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 90) return;
    this.lastHoverAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    this.triggerNoiseBurst(now, 0.011, 2400, 2.4, 0.012);
  }

  /** Precision damped mechanical thock for buttons and primary actions */
  public playClick(): void {
    if (!this.enabled) return;
    this.unlocked = true;
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out) return;

    const now = ctx.currentTime;

    // 1. Crisp micro-transient snap
    this.triggerNoiseBurst(now, 0.009, 1850, 1.6, 0.055);

    // 2. Warm damped low body resonance (precision hardware feel)
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.026);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(540, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);

    osc.start(now);
    osc.stop(now + 0.034);
  }

  /** Clean damped wooden/glass detent for tabs, switches, and language selection */
  public playTab(): void {
    if (!this.enabled) return;
    this.unlocked = true;
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out) return;

    const now = ctx.currentTime;

    // Tiny subtle tactile tick
    this.triggerNoiseBurst(now, 0.007, 2200, 2.0, 0.024);

    // Soft resonant body (marimba-like damped sine)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(588, now + 0.024);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + 0.0035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);

    osc.connect(gain);
    gain.connect(out);

    osc.start(now);
    osc.stop(now + 0.048);
  }

  /** Clean, warm macOS/iOS-style woody tactile key tap (zero static hiss) */
  public playKeystroke(isSpace: boolean = false): void {
    if (!this.enabled || !this.unlocked) return;
    const nowMs = performance.now();
    if (nowMs - this.lastKeystrokeAt < 65) return;
    this.lastKeystrokeAt = nowMs;

    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const v = 0.88 + Math.random() * 0.24;

    // Warm woody resonant tap (clean pitch-drop sine, zero harsh noise)
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    const fStart = isSpace ? 340 : 620 + Math.random() * 110;
    const fEnd = isSpace ? 115 : 175;
    const dur = isSpace ? 0.024 : 0.017;

    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(fEnd, now + dur);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isSpace ? 950 : 1650, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime((isSpace ? 0.055 : 0.044) * v, now + 0.0018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);

    osc.start(now);
    osc.stop(now + dur + 0.004);
  }

  /** Calm frosted-glass harmonic pulse when a pipeline stage completes */
  public playStepCheck(): void {
    if (!this.enabled || !this.unlocked) return;
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    // Soft D5 + subtle fifth A5 blended smoothly rather than a loud arpeggio
    const partials = [
      { freq: 587.33, peak: 0.024, decay: 0.14 },
      { freq: 880.0, peak: 0.012, decay: 0.11 },
    ];

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(800, now + 0.14);
    filter.connect(out);

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(p.peak, now + 0.007);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(gain);
      gain.connect(filter);

      osc.start(now);
      osc.stop(now + p.decay + 0.01);
    });
  }

  /** Warm studio electric-piano maj9 bloom when the full sequence completes */
  public playBuildSuccess(): void {
    if (!this.enabled || !this.unlocked) return;
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    // Dmaj9 voicing (D4, A4, E5, F#5) — warm, modern, understated
    const chord = [
      { freq: 293.66, delay: 0.0, peak: 0.024 },
      { freq: 440.0, delay: 0.028, peak: 0.02 },
      { freq: 659.25, delay: 0.056, peak: 0.016 },
      { freq: 739.99, delay: 0.088, peak: 0.014 },
    ];

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + 0.55);
    filter.connect(out);

    chord.forEach((note) => {
      const start = now + note.delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(note.peak, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);

      osc.connect(gain);
      gain.connect(filter);

      osc.start(start);
      osc.stop(start + 0.52);
    });
  }

  /** Subtle double tactile pulse when copying email or confirming */
  public playCopy(): void {
    if (!this.enabled) return;
    this.unlocked = true;
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out) return;

    const now = ctx.currentTime;
    const tones = [
      { freq: 659.25, delay: 0, peak: 0.026 },
      { freq: 987.77, delay: 0.048, peak: 0.02 },
    ];

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2100, now);
    filter.connect(out);

    tones.forEach((t) => {
      const start = now + t.delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(t.freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(t.peak, start + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.095);

      osc.connect(gain);
      gain.connect(filter);

      osc.start(start);
      osc.stop(start + 0.11);
    });
  }
}

export const soundEngine = new SoundEngine();
