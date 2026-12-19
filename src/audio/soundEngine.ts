class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private ambientTimers: number[] = [];
  private ambientNodes: AudioNode[] = [];
  private masterGain: GainNode | null = null;
  private enabled = true;
  private currentSceneId = 0;

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.8;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;
    const len = ctx.sampleRate * 2.5;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
    return buf;
  }

  public setEnabled(on: boolean) {
    this.enabled = on;
    if (!on) {
      this.stopAmbient();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } else if (this.currentSceneId > 0) {
      this.startAmbient(this.currentSceneId);
    }
  }

  public unlock() {
    this.ensureContext();
  }

  public meow(pitch = 440, delay = 0, duration = 0.6) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();

    o.type = 'sawtooth';
    o.frequency.setValueAtTime(pitch * 0.8, t);
    o.frequency.linearRampToValueAtTime(pitch * 1.36, t + 0.16);
    o.frequency.exponentialRampToValueAtTime(pitch * 0.72, t + duration);

    f.type = 'bandpass';
    f.Q.value = 3.2;
    f.frequency.setValueAtTime(880, t);
    f.frequency.linearRampToValueAtTime(1820, t + 0.18);
    f.frequency.linearRampToValueAtTime(860, t + duration);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.24, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration + 0.06);

    o.connect(f);
    f.connect(g);
    g.connect(this.masterGain);
    o.start(t);
    o.stop(t + duration + 0.08);
  }

  public meowChoir() {
    this.meow(520, 0, 0.58);
    this.meow(330, 0.1, 0.64);
    this.meow(440, 0.18, 0.62);
  }

  public playJump() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(210, t);
    o.frequency.exponentialRampToValueAtTime(640, t + 0.28);
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.2, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    o.connect(g);
    g.connect(this.masterGain);
    o.start(t);
    o.stop(t + 0.36);
  }

  public playLandBounce() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const t = ctx.currentTime;

    // Cozy felt thud
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(165, t);
    o.frequency.exponentialRampToValueAtTime(58, t + 0.22);
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.32, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    o.connect(g);
    g.connect(this.masterGain);
    o.start(t);
    o.stop(t + 0.26);

    // Secondary soft felt boing
    const b = ctx.createOscillator();
    const bg = ctx.createGain();
    b.type = 'triangle';
    b.frequency.setValueAtTime(190, t + 0.14);
    b.frequency.exponentialRampToValueAtTime(320, t + 0.24);
    b.frequency.exponentialRampToValueAtTime(220, t + 0.38);
    bg.gain.setValueAtTime(0.001, t + 0.14);
    bg.gain.exponentialRampToValueAtTime(0.11, t + 0.18);
    bg.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    b.connect(bg);
    bg.connect(this.masterGain);
    b.start(t + 0.14);
    b.stop(t + 0.42);
  }

  public playItemChime() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.065;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      o.connect(g);
      g.connect(this.masterGain!);
      o.start(t);
      o.stop(t + 0.4);
    });
  }

  public speakAria(text: string, voiceEnabled: boolean) {
    if (!voiceEnabled || !this.enabled) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'pt-BR';
      utter.rate = 0.96;
      utter.pitch = 1.18;
      const voices = window.speechSynthesis.getVoices();
      const ptVoice = voices.find((v) => v.lang.toLowerCase().startsWith('pt-br')) || voices.find((v) => v.lang.toLowerCase().startsWith('pt'));
      if (ptVoice) utter.voice = ptVoice;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech synthesis errors on restricted browsers
    }
  }

  public stopAmbient() {
    this.ambientTimers.forEach((id) => window.clearInterval(id));
    this.ambientTimers = [];
    this.ambientNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Already stopped
      }
    });
    this.ambientNodes = [];
  }

  private schedule(fn: () => void, intervalMs: number, runNow = true) {
    if (runNow) fn();
    const id = window.setInterval(fn, intervalMs);
    this.ambientTimers.push(id);
  }

  private tone(freq: number, dur: number, vol: number, type: OscillatorType = 'sine', endFreq?: number, delay = 0) {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.enabled) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (endFreq !== undefined) {
      o.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.03, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.masterGain);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  private startFilteredNoise(type: BiquadFilterType, freq: number, q: number, vol: number, lfoHz?: number, lfoDepth?: number) {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.enabled) return;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;

    const gain = ctx.createGain();
    gain.gain.value = vol;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();

    this.ambientNodes.push(src, filter, gain);

    if (lfoHz && lfoDepth) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = lfoHz;
      lfoGain.gain.value = lfoDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      lfo.start();
      this.ambientNodes.push(lfo, lfoGain);
    }
  }

  public startAmbient(sceneId: number) {
    this.currentSceneId = sceneId;
    this.stopAmbient();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    switch (sceneId) {
      case 1: {
        // Relógio tic-tac suave
        let tick = true;
        this.schedule(() => {
          this.tone(tick ? 980 : 760, 0.045, 0.035, 'triangle', tick ? 540 : 420);
          tick = !tick;
        }, 1000, false);
        break;
      }
      case 2:
      case 16: {
        // Passarinhos (chirps senoidais)
        this.schedule(() => {
          const base = 1750 + Math.random() * 650;
          this.tone(base, 0.09, 0.055, 'sine', base * 1.45);
          this.tone(base * 1.12, 0.085, 0.045, 'sine', base * 1.6, 0.13);
          if (Math.random() > 0.5) {
            this.tone(base * 1.25, 0.11, 0.04, 'sine', base * 1.05, 0.27);
          }
        }, 2300, true);
        break;
      }
      case 3: {
        // Ondas (ruído filtrado lento)
        this.startFilteredNoise('lowpass', 380, 0.8, 0.08, 0.18, 0.055);
        break;
      }
      case 4: {
        // Vento suave + sininho
        this.startFilteredNoise('bandpass', 520, 1.8, 0.05, 0.24, 0.025);
        this.schedule(() => {
          this.tone(1568, 0.55, 0.045, 'sine');
          this.tone(2093, 0.45, 0.03, 'sine', undefined, 0.16);
        }, 3200, true);
        break;
      }
      case 5: {
        // Fazenda: cocoricó procedural + sininho de vaca
        this.schedule(() => {
          if (Math.random() > 0.45) {
            this.tone(620, 0.14, 0.05, 'triangle', 740, 0);
            this.tone(720, 0.12, 0.05, 'triangle', 840, 0.16);
            this.tone(860, 0.34, 0.055, 'sawtooth', 590, 0.3);
          } else {
            // Sininho de vaca
            this.tone(540, 0.22, 0.045, 'square');
            this.tone(810, 0.18, 0.02, 'triangle', undefined, 0.26);
          }
        }, 3600, true);
        break;
      }
      case 6: {
        // Floresta: grilos + coruja longe
        this.schedule(() => {
          this.tone(3600, 0.05, 0.015, 'sine', undefined, 0);
          this.tone(3620, 0.05, 0.015, 'sine', undefined, 0.08);
          this.tone(3580, 0.05, 0.014, 'sine', undefined, 0.16);
        }, 1600, true);
        this.schedule(() => {
          this.tone(392, 0.36, 0.05, 'sine', 340, 0);
          this.tone(330, 0.48, 0.045, 'sine', 290, 0.48);
        }, 5600, false);
        break;
      }
      case 7: {
        // Fundo do mar: bolhas + água abafada
        this.startFilteredNoise('lowpass', 240, 1.2, 0.055);
        this.schedule(() => {
          const f = 280 + Math.random() * 240;
          this.tone(f, 0.16, 0.05, 'sine', f * 2.4, 0);
          if (Math.random() > 0.4) {
            this.tone(f * 1.2, 0.12, 0.04, 'sine', f * 2.7, 0.18);
          }
        }, 1500, true);
        break;
      }
      case 8: {
        // Espaço: blips eletrônicos suaves
        const notes = [523, 659, 784, 987, 1175];
        this.schedule(() => {
          const n = notes[Math.floor(Math.random() * notes.length)];
          this.tone(n, 0.24, 0.04, 'sine', n * 1.04, 0);
          this.tone(n * 1.5, 0.18, 0.025, 'triangle', undefined, 0.26);
        }, 2100, true);
        break;
      }
      case 9: {
        // Circo: caixa de música circense
        const mel = [523, 659, 784, 659, 698, 880, 784, 659];
        let step = 0;
        this.schedule(() => {
          this.tone(mel[step % mel.length], 0.22, 0.045, 'triangle');
          step++;
        }, 360, true);
        break;
      }
      case 10: {
        // Cozinha: panela borbulhando + timer
        this.schedule(() => {
          const f = 180 + Math.random() * 140;
          this.tone(f, 0.08, 0.04, 'sine', f * 1.8);
        }, 620, true);
        this.schedule(() => {
          this.tone(2400, 0.4, 0.035, 'sine');
        }, 6400, false);
        break;
      }
      case 11: {
        // Chuva (ruído) + trovão longe e fofo
        this.startFilteredNoise('bandpass', 1400, 0.5, 0.055);
        this.schedule(() => {
          this.tone(82, 1.3, 0.06, 'sine', 42);
        }, 7200, false);
        break;
      }
      case 12: {
        // Folhas farfalhando
        this.schedule(() => {
          if (!this.ctx || !this.masterGain) return;
          const t = this.ctx.currentTime;
          const src = this.ctx.createBufferSource();
          src.buffer = this.getNoiseBuffer(this.ctx);
          const f = this.ctx.createBiquadFilter();
          f.type = 'bandpass';
          f.frequency.value = 1800 + Math.random() * 900;
          f.Q.value = 1.4;
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.05, t + 0.14);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.52);
          src.connect(f);
          f.connect(g);
          g.connect(this.masterGain);
          src.start(t);
          src.stop(t + 0.56);
        }, 2100, true);
        break;
      }
      case 13: {
        // Castelo: trombeta curta e fofa
        this.schedule(() => {
          this.tone(392, 0.16, 0.045, 'triangle', undefined, 0);
          this.tone(523, 0.16, 0.045, 'triangle', undefined, 0.18);
          this.tone(659, 0.44, 0.055, 'triangle', undefined, 0.36);
        }, 4200, true);
        break;
      }
      case 14: {
        // Festa junina: sanfona procedural simples
        const chords = [
          [261.6, 329.6, 392.0],
          [293.6, 349.2, 440.0],
          [329.6, 392.0, 493.8],
          [261.6, 329.6, 392.0],
        ];
        let idx = 0;
        this.schedule(() => {
          const ch = chords[idx % chords.length];
          ch.forEach((f) => this.tone(f, 0.32, 0.025, 'sawtooth'));
          idx++;
        }, 480, true);
        break;
      }
      case 15: {
        // Natal: sininhos + caixa de música
        const mel = [659, 659, 659, 659, 659, 659, 659, 784, 523, 587, 659];
        let idx = 0;
        this.schedule(() => {
          const f = mel[idx % mel.length];
          this.tone(f, 0.3, 0.04, 'sine');
          this.tone(f * 2, 0.22, 0.016, 'triangle');
          idx++;
        }, 460, true);
        break;
      }
      case 17: {
        // Escola: sino da escola
        this.schedule(() => {
          for (let i = 0; i < 6; i++) {
            this.tone(1320, 0.06, 0.04, 'triangle', undefined, i * 0.075);
          }
        }, 4400, true);
        break;
      }
      case 18: {
        // Parque: musiquinha de carrossel
        const mel = [523, 659, 784, 1046, 880, 784, 659, 587];
        let idx = 0;
        this.schedule(() => {
          this.tone(mel[idx % mel.length], 0.26, 0.042, 'sine');
          this.tone(mel[idx % mel.length] / 2, 0.22, 0.02, 'triangle');
          idx++;
        }, 420, true);
        break;
      }
      case 19: {
        // Deserto: vento + chocalho suave
        this.startFilteredNoise('bandpass', 420, 1.5, 0.045, 0.22, 0.02);
        this.schedule(() => {
          this.tone(2400, 0.04, 0.022, 'square', 1800, 0);
          this.tone(2100, 0.04, 0.018, 'square', 1600, 0.14);
          this.tone(2400, 0.04, 0.018, 'square', 1800, 0.28);
        }, 2800, true);
        break;
      }
      case 20: {
        // Volta pra casa: relógio suave + ronrono quentinho!
        this.startFilteredNoise('lowpass', 140, 2.2, 0.085, 0.72, 0.045);
        let tick = true;
        this.schedule(() => {
          this.tone(tick ? 720 : 580, 0.04, 0.02, 'triangle', 380);
          tick = !tick;
        }, 1400, false);
        break;
      }
      default:
        break;
    }
  }
}

export const soundEngine = new ProceduralSoundEngine();
