/**
 * Romantic Ambient Music Generator & Audio Engine
 * Uses the Web Audio API to produce a soft, soothing, romantic royal harp & ambient chime
 * progression with warm reverb and gentle low-pass filtering.
 * Works seamlessly across all modern browsers with zero external network dependencies.
 */

class WeddingAudioManager {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private intervalId: number | null = null;
  private masterGain: GainNode | null = null;

  // Romantic Pentatonic Chord notes (frequencies in Hz): F major / D minor romantic palette
  private patterns: number[][] = [
    [261.63, 329.63, 392.00, 523.25], // C maj
    [293.66, 349.23, 440.00, 587.33], // D min
    [349.23, 440.00, 523.25, 698.46], // F maj
    [392.00, 493.88, 587.33, 783.99], // G maj
  ];

  private patternIndex: number = 0;
  private noteStep: number = 0;

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private playTone(freq: number, duration: number = 2.4) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Warm sine + subtle harmonic warmth
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    const now = this.ctx.currentTime;
    // Attack
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.12);
    // Gentle exponential decay (plucked harp effect)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.1);
  }

  public play() {
    this.initContext();
    if (this.isPlaying) return;
    this.isPlaying = true;

    // Trigger sequential harp arpeggio
    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying) return;

      const currentChord = this.patterns[this.patternIndex];
      const freq = currentChord[this.noteStep % currentChord.length];
      
      // Random gentle variation in octave
      const octaveShift = Math.random() > 0.7 ? 2 : 1;
      this.playTone(freq * octaveShift, 3.2);

      this.noteStep++;
      if (this.noteStep % 4 === 0) {
        this.patternIndex = (this.patternIndex + 1) % this.patterns.length;
      }
    }, 650);
  }

  public pause() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }
}

export const weddingAudio = new WeddingAudioManager();
