/**
 * Royal Mughal Ambient Music Engine (Web Audio API)
 * -------------------------------------------------
 * Generates a warm, serene, regal oriental-inspired instrumental soundscape
 * (soft santoor/harp plucks + lush harmonic drone pad + subtle wax-seal chime)
 * with zero external file dependencies.
 */
class RoyalMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.schedulerTimer = null;
    this.droneNodes = [];
    this.stepIndex = 0;

    // Serene Raag Yaman / Royal Lydian-inspired scale (in Hz, D major / warm royal feel)
    // Notes: D4, E4, F#4, A4, B4, C#5, D5, E5, F#5, A5
    this.melodyPattern = [
      293.66, 369.99, 440.0, 554.37, 587.33, 440.0, 369.99, 329.63,
      293.66, 440.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0,
      369.99, 440.0, 587.33, 739.99, 659.25, 587.33, 440.0, 369.99,
      329.63, 369.99, 440.0, 493.88, 440.0, 369.99, 329.63, 293.66
    ];
  }

  init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();

    // Master gain with gentle volume
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    // Subtle warm lowpass filter to keep everything silky and royal
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.setValueAtTime(2200, this.ctx.currentTime);
    this.filter.Q.setValueAtTime(0.7, this.ctx.currentTime);

    // Simple lush delay feedback network (simulates grand palace hall reverb)
    this.delay = this.ctx.createDelay(1.0);
    this.delay.delayTime.setValueAtTime(0.42, this.ctx.currentTime);
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.setValueAtTime(0.32, this.ctx.currentTime);
    this.delayWet = this.ctx.createGain();
    this.delayWet.gain.setValueAtTime(0.28, this.ctx.currentTime);

    this.filter.connect(this.masterGain);
    this.filter.connect(this.delay);
    this.delay.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delay);
    this.delay.connect(this.delayWet);
    this.delayWet.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
  }

  playSealChime() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const chimeNotes = [587.33, 739.99, 880.0, 1174.66]; // D5, F#5, A5, D6
    chimeNotes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.085);

      gain.gain.setValueAtTime(0.0001, now + i * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.085 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 2.2);

      osc.connect(gain);
      gain.connect(this.filter);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 2.3);
    });
  }

  startDrone() {
    if (!this.ctx || this.droneNodes.length > 0) return;
    const now = this.ctx.currentTime;
    // Soft Tanpura-like warm harmonic pad (D2, A2, D3)
    const freqs = [73.42, 110.0, 146.83];

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      // Gentle detune for rich warmth
      osc.detune.setValueAtTime((idx - 1) * 4, now);

      const level = idx === 0 ? 0.055 : idx === 1 ? 0.028 : 0.02;
      gain.gain.setValueAtTime(level, now);

      osc.connect(gain);
      gain.connect(this.filter);
      osc.start(now);
      this.droneNodes.push({ osc, gain });
    });
  }

  stopDrone() {
    this.droneNodes.forEach(({ osc }) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (_) {}
    });
    this.droneNodes = [];
  }

  playPluck(freq, duration = 2.6, volume = 0.065) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = "triangle";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now); // soft octave shimmer

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(volume * 0.35, now + 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(gain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(gain);
    gain.connect(this.filter);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.1);
    osc2.stop(now + duration + 0.1);
  }

  start() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.isMuted = false;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.55, now + 1.8);

    this.startDrone();

    const playNextNote = () => {
      if (!this.isPlaying) return;
      const freq = this.melodyPattern[this.stepIndex % this.melodyPattern.length];
      this.playPluck(freq, 2.8, 0.062);

      // Occasional gentle harmony note every 4th beat
      if (this.stepIndex % 4 === 0) {
        this.playPluck(freq * 0.5, 3.4, 0.032);
      }

      this.stepIndex++;
      // Slight organic rubato timing for natural feel
      const delayMs = this.stepIndex % 8 === 0 ? 1550 : 980;
      this.schedulerTimer = setTimeout(playNextNote, delayMs);
    };

    // Start melody gently after the wax seal chime
    this.schedulerTimer = setTimeout(playNextNote, 650);
  }

  toggleMute() {
    if (!this.ctx) {
      this.start();
      return true;
    }

    const now = this.ctx.currentTime;
    if (this.isMuted || !this.isPlaying) {
      if (this.ctx.state === "suspended") this.ctx.resume();
      this.isMuted = false;
      if (!this.isPlaying) {
        this.start();
      } else {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.55, now + 0.6);
      }
      return true; // now playing
    } else {
      this.isMuted = true;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      return false; // now muted
    }
  }
}

window.royalMusic = new RoyalMusicEngine();
