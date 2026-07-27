/**
 * Procedural Web Audio API Sound Synthesizer for 3D Car Racing Game.
 * Generates dynamic, real-time engine revs, crash explosions, obstacle bumps,
 * and retro synthesizer music purely in the browser.
 */

import { ThemeId } from './types';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineOscSub: OscillatorNode | null = null;
  private engineOscHigh: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  
  private musicOsc1: OscillatorNode | null = null;
  private musicOsc2: OscillatorNode | null = null;
  private musicGain: GainNode | null = null;
  private musicInterval: any = null;
  private musicVolume: number = 0.5;
  private customAudio: HTMLAudioElement | null = null;
  private customAudioUrl: string | null = null;

  // Tire screech synthesis nodes
  private screechOsc1: OscillatorNode | null = null;
  private screechOsc2: OscillatorNode | null = null;
  private screechNoise: AudioBufferSourceNode | null = null;
  private screechFilter: BiquadFilterNode | null = null;
  private screechGain: GainNode | null = null;

  // Environmental ambient sound synthesis nodes
  private ambientSource: AudioBufferSourceNode | null = null;
  private ambientFilter1: BiquadFilterNode | null = null;
  private ambientFilter2: BiquadFilterNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientLfo: OscillatorNode | null = null;
  private ambientLfoGain: GainNode | null = null;
  private activeThemeId: ThemeId | null = null;

  private isEngineRunning = false;
  private isMusicPlaying = false;
  private isMuted = false;
  private hasPlayedCrashThisRun = false;

  constructor() {
    // Initialized lazily on user interaction
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private createNoiseBuffer(duration: number = 2.0): AudioBuffer {
    if (!this.ctx) throw new Error("AudioContext not initialized");
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public getRPMAndGear(speedRatio: number) {
    // Satisfying 5-speed sequential manual transmission RPM mapping
    const gearThresholds = [0.15, 0.35, 0.55, 0.78, 1.0];
    let gear = 0;
    let prevThreshold = 0;
    
    for (let i = 0; i < gearThresholds.length; i++) {
      if (speedRatio <= gearThresholds[i]) {
        gear = i;
        break;
      }
      prevThreshold = gearThresholds[i];
      if (i === gearThresholds.length - 1) {
        gear = i;
      }
    }
    
    const currentThreshold = gearThresholds[gear];
    const gearRange = currentThreshold - prevThreshold;
    const gearProgress = gearRange > 0 ? (speedRatio - prevThreshold) / gearRange : 0;
    
    // Low idle starts around 0.22, climbing to max 0.95 inside each gear
    const minRPM = 0.22 + gear * 0.04;
    const maxRPM = 0.95;
    const rpm = minRPM + gearProgress * (maxRPM - minRPM);
    
    return { rpm, gear };
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    const t = this.ctx?.currentTime || 0;
    if (this.isMuted) {
      if (this.engineGain) this.engineGain.gain.setValueAtTime(0, t);
      if (this.musicGain) this.musicGain.gain.setValueAtTime(0, t);
      if (this.screechGain) this.screechGain.gain.setValueAtTime(0, t);
      if (this.ambientGain) this.ambientGain.gain.setValueAtTime(0, t);
    } else {
      if (this.engineGain) this.engineGain.gain.setValueAtTime(0.12, t);
      if (this.musicGain) this.musicGain.gain.setValueAtTime(this.musicVolume * 0.08, t);
      if (this.activeThemeId) {
        this.applyAmbientSettings(this.activeThemeId);
      }
    }
    if (this.customAudio) {
      this.customAudio.volume = this.isMuted ? 0 : this.musicVolume;
    }
    return this.isMuted;
  }

  public getMutedState(): boolean {
    return this.isMuted;
  }

  public startEngine() {
    this.initContext();
    this.hasPlayedCrashThisRun = false;
    if (!this.ctx || this.isEngineRunning || this.isMuted) {
      if (this.isMuted) this.isEngineRunning = true;
      return;
    }

    try {
      // 1. Primary cylinder explosions (sharp sawtooth)
      this.engineOsc = this.ctx.createOscillator();
      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.setValueAtTime(45, this.ctx.currentTime);

      // 2. Heavy sub-bass rumble (triangle)
      this.engineOscSub = this.ctx.createOscillator();
      this.engineOscSub.type = 'triangle';
      this.engineOscSub.frequency.setValueAtTime(22.5, this.ctx.currentTime);

      // 3. High-performance supercharger / intake turbine whining (sine)
      this.engineOscHigh = this.ctx.createOscillator();
      this.engineOscHigh.type = 'sine';
      this.engineOscHigh.frequency.setValueAtTime(90, this.ctx.currentTime);

      // Main performance lowpass filter
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.setValueAtTime(140, this.ctx.currentTime);
      this.engineFilter.Q.setValueAtTime(6, this.ctx.currentTime);

      // Main gain control
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.setValueAtTime(0.12, this.ctx.currentTime);

      // Create auxiliary mixers for correct blending
      const subGain = this.ctx.createGain();
      subGain.gain.setValueAtTime(0.75, this.ctx.currentTime);

      const highGain = this.ctx.createGain();
      highGain.gain.setValueAtTime(0.15, this.ctx.currentTime);

      // Connect nodes
      this.engineOsc.connect(this.engineFilter);
      
      this.engineOscSub.connect(subGain);
      subGain.connect(this.engineFilter);

      this.engineOscHigh.connect(highGain);
      highGain.connect(this.engineFilter);

      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);

      // Boot all oscillators
      this.engineOsc.start();
      this.engineOscSub.start();
      this.engineOscHigh.start();
      this.isEngineRunning = true;

      // Start the specialized screech and ambient environmental loops
      this.startScreech();
      this.startAmbient();
    } catch (e) {
      console.warn('Failed to start audio engine:', e);
    }
  }

  public setEngineSpeed(speedRatio: number, gasPressed: boolean = false, steerInput: number = 0) {
    if (!this.ctx || !this.isEngineRunning || this.isMuted) return;

    const t = this.ctx.currentTime;
    
    // Add dynamic throttle-load factor. Under acceleration, RPM is slightly higher and throatier
    const throttleBonus = gasPressed ? 0.06 : 0.0;
    const adjustedRatio = Math.max(0, Math.min(1.0, speedRatio + throttleBonus));

    // Satisfying gear-based RPM & Transmission logic
    const { rpm, gear } = this.getRPMAndGear(adjustedRatio);

    // Map computed RPM to frequencies: 40Hz idle up to 340Hz scream under full load
    const loadFactor = gasPressed ? 1.15 : 0.9;
    const baseFreq = (40 + rpm * 260) * loadFactor;
    
    // Dynamic cylinder ignition jitter is rougher under heavy load
    const jitterSpeed = gasPressed ? 44 : 32;
    const jitterAmp = gasPressed ? 3.0 : 1.5;
    const jitter = Math.sin(t * jitterSpeed) * jitterAmp * (0.35 + rpm * 0.65);
    
    if (this.engineOsc) {
      this.engineOsc.frequency.setTargetAtTime(baseFreq + jitter, t, 0.04);
    }

    if (this.engineOscSub) {
      this.engineOscSub.frequency.setTargetAtTime((baseFreq * 0.5) + jitter * 0.5, t, 0.04);
    }

    if (this.engineOscHigh) {
      // Intensely whine on high throttle
      const whineFactor = gasPressed ? 2.5 : 2.0;
      const highFreq = baseFreq * whineFactor + (speedRatio * 200);
      this.engineOscHigh.frequency.setTargetAtTime(highFreq, t, 0.05);
    }

    if (this.engineFilter) {
      // Open up lowpass filter on acceleration & high RPM for a brighter exhaust note
      const filterFreq = (gasPressed ? 160 : 110) + rpm * 650 + (speedRatio * 250);
      this.engineFilter.frequency.setTargetAtTime(filterFreq, t, 0.06);
    }

    if (this.engineGain && !this.isMuted) {
      // Throttle increases absolute exhaust volume
      const loadVolume = gasPressed ? 1.25 : 0.8;
      const vol = (0.095 + rpm * 0.075) * loadVolume;
      this.engineGain.gain.setTargetAtTime(vol, t, 0.06);
    }

    // --- Dynamic Tire Screech Trigger ---
    const steerAbs = Math.abs(steerInput);
    if (steerAbs > 0.35 && speedRatio > 0.15) {
      // Sliding intensity scales with sharp turn and speed
      const intensity = Math.min(1.0, (steerAbs - 0.35) * 1.8 * Math.min(1.0, speedRatio * 1.5));
      this.setScreechIntensity(intensity);
    } else {
      this.setScreechIntensity(0);
    }
  }

  public stopEngine() {
    this.isEngineRunning = false;
    try {
      this.stopScreech();
      this.stopAmbient();

      if (this.engineOsc) {
        this.engineOsc.stop();
        this.engineOsc.disconnect();
        this.engineOsc = null;
      }
      if (this.engineOscSub) {
        this.engineOscSub.stop();
        this.engineOscSub.disconnect();
        this.engineOscSub = null;
      }
      if (this.engineOscHigh) {
        this.engineOscHigh.stop();
        this.engineOscHigh.disconnect();
        this.engineOscHigh = null;
      }
      if (this.engineGain) {
        this.engineGain.disconnect();
        this.engineGain = null;
      }
      if (this.engineFilter) {
        this.engineFilter.disconnect();
        this.engineFilter = null;
      }
    } catch (e) {
      // Ignored
    }
  }

  /**
   * Starts the specialized high-frequency tire screech synthesizer
   */
  private startScreech() {
    if (!this.ctx || this.isMuted) return;
    try {
      this.screechOsc1 = this.ctx.createOscillator();
      this.screechOsc1.type = 'triangle';
      this.screechOsc1.frequency.setValueAtTime(850, this.ctx.currentTime);

      this.screechOsc2 = this.ctx.createOscillator();
      this.screechOsc2.type = 'sine';
      this.screechOsc2.frequency.setValueAtTime(1050, this.ctx.currentTime);

      this.screechFilter = this.ctx.createBiquadFilter();
      this.screechFilter.type = 'bandpass';
      this.screechFilter.frequency.setValueAtTime(950, this.ctx.currentTime);
      this.screechFilter.Q.setValueAtTime(3.5, this.ctx.currentTime);

      const noiseBuffer = this.createNoiseBuffer(1.0);
      this.screechNoise = this.ctx.createBufferSource();
      this.screechNoise.buffer = noiseBuffer;
      this.screechNoise.loop = true;

      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = 'highpass';
      noiseFilter.frequency.setValueAtTime(1300, this.ctx.currentTime);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.06, this.ctx.currentTime);

      this.screechGain = this.ctx.createGain();
      this.screechGain.gain.setValueAtTime(0, this.ctx.currentTime); // start silent

      this.screechOsc1.connect(this.screechFilter);
      this.screechOsc2.connect(this.screechFilter);
      this.screechFilter.connect(this.screechGain);

      this.screechNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.screechGain);

      this.screechGain.connect(this.ctx.destination);

      this.screechOsc1.start();
      this.screechOsc2.start();
      this.screechNoise.start();
    } catch (e) {
      console.warn("Failed to start screech sound:", e);
    }
  }

  private setScreechIntensity(intensity: number) {
    if (!this.ctx || !this.screechGain || this.isMuted) return;
    const t = this.ctx.currentTime;
    
    // Dynamic volume transitions
    const targetGain = intensity * 0.085;
    this.screechGain.gain.setTargetAtTime(targetGain, t, 0.04);

    // Speed-dependent screech pitch modulation with LFO jitter
    if (this.screechOsc1 && this.screechOsc2) {
      const base1 = 800 + Math.sin(t * 45) * 45 + intensity * 200;
      const base2 = 1000 + Math.cos(t * 50) * 55 + intensity * 250;
      this.screechOsc1.frequency.setTargetAtTime(base1, t, 0.04);
      this.screechOsc2.frequency.setTargetAtTime(base2, t, 0.04);
    }
  }

  private stopScreech() {
    try {
      if (this.screechOsc1) {
        this.screechOsc1.stop();
        this.screechOsc1.disconnect();
        this.screechOsc1 = null;
      }
      if (this.screechOsc2) {
        this.screechOsc2.stop();
        this.screechOsc2.disconnect();
        this.screechOsc2 = null;
      }
      if (this.screechNoise) {
        this.screechNoise.stop();
        this.screechNoise.disconnect();
        this.screechNoise = null;
      }
      if (this.screechFilter) {
        this.screechFilter.disconnect();
        this.screechFilter = null;
      }
      if (this.screechGain) {
        this.screechGain.disconnect();
        this.screechGain = null;
      }
    } catch (e) {}
  }

  /**
   * Starts the specialized ambient weather loop synthesizer
   */
  private startAmbient() {
    if (!this.ctx || this.isMuted) return;
    try {
      const buffer = this.createNoiseBuffer(4.0);
      this.ambientSource = this.ctx.createBufferSource();
      this.ambientSource.buffer = buffer;
      this.ambientSource.loop = true;

      this.ambientFilter1 = this.ctx.createBiquadFilter();
      this.ambientFilter1.type = 'lowpass';
      this.ambientFilter1.frequency.setValueAtTime(150, this.ctx.currentTime);
      this.ambientFilter1.Q.setValueAtTime(1, this.ctx.currentTime);

      this.ambientFilter2 = this.ctx.createBiquadFilter();
      this.ambientFilter2.type = 'bandpass';
      this.ambientFilter2.frequency.setValueAtTime(2000, this.ctx.currentTime);
      this.ambientFilter2.Q.setValueAtTime(2, this.ctx.currentTime);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0, this.ctx.currentTime); // silent start

      this.ambientLfo = this.ctx.createOscillator();
      this.ambientLfo.type = 'sine';
      this.ambientLfo.frequency.setValueAtTime(0.2, this.ctx.currentTime);

      this.ambientLfoGain = this.ctx.createGain();
      this.ambientLfoGain.gain.setValueAtTime(50, this.ctx.currentTime);

      this.ambientLfo.connect(this.ambientLfoGain);
      this.ambientLfoGain.connect(this.ambientFilter1.frequency);

      this.ambientSource.connect(this.ambientFilter1);
      this.ambientSource.connect(this.ambientFilter2);

      this.ambientFilter1.connect(this.ambientGain);
      this.ambientFilter2.connect(this.ambientGain);

      this.ambientGain.connect(this.ctx.destination);

      this.ambientSource.start();
      this.ambientLfo.start();

      if (this.activeThemeId) {
        this.applyAmbientSettings(this.activeThemeId);
      }
    } catch (e) {
      console.warn("Failed to start ambient sound engine:", e);
    }
  }

  public setAmbientTheme(themeId: ThemeId) {
    this.activeThemeId = themeId;
    if (this.ctx && this.isEngineRunning) {
      this.applyAmbientSettings(themeId);
    }
  }

  private applyAmbientSettings(themeId: ThemeId) {
    if (!this.ctx || !this.ambientGain || !this.ambientFilter1 || !this.ambientFilter2 || !this.ambientLfo || !this.ambientLfoGain || this.isMuted) return;

    const t = this.ctx.currentTime;

    try {
      this.ambientLfoGain.disconnect(this.ambientFilter2.frequency);
    } catch (e) {}

    let lfoFreq = 0.2;
    let lfoAmp = 50;
    let filter1Freq = 150;
    let filter1Type: BiquadFilterType = 'lowpass';
    let filter2Freq = 2000;
    let filter2Q = 1.0;
    let filter2Type: BiquadFilterType = 'bandpass';
    let masterAmbientVol = 0.02;

    switch (themeId) {
      case 'rain':
        lfoFreq = 1.2;
        lfoAmp = 30;
        filter1Freq = 120;
        filter2Freq = 2200;
        filter2Q = 1.5;
        masterAmbientVol = 0.08;
        break;
      case 'storm':
        lfoFreq = 0.15;
        lfoAmp = 80;
        filter1Freq = 220;
        filter2Freq = 1600;
        filter2Q = 0.8;
        masterAmbientVol = 0.14;
        break;
      case 'snow':
        lfoFreq = 0.25;
        lfoAmp = 150;
        filter1Freq = 140;
        filter2Freq = 800;
        filter2Q = 6.0; // whistling storm
        masterAmbientVol = 0.11;
        try {
          this.ambientLfoGain.connect(this.ambientFilter2.frequency);
        } catch (e) {}
        break;
      case 'sea':
        lfoFreq = 0.16; // ~6 sec waves
        lfoAmp = 120;
        filter1Freq = 110;
        filter2Freq = 400;
        filter2Q = 1.2;
        filter2Type = 'lowpass';
        masterAmbientVol = 0.16;
        try {
          this.ambientLfoGain.connect(this.ambientFilter2.frequency);
        } catch (e) {}
        break;
      case 'forest':
        lfoFreq = 0.06;
        lfoAmp = 20;
        filter1Freq = 180;
        filter2Freq = 1500;
        filter2Q = 0.5;
        masterAmbientVol = 0.03;
        break;
      case 'jungle':
        lfoFreq = 0.08;
        lfoAmp = 40;
        filter1Freq = 200;
        filter2Freq = 3100;
        filter2Q = 10.0; // tropical crickets resonant sizzle
        masterAmbientVol = 0.04;
        break;
      case 'sand':
        lfoFreq = 0.55;
        lfoAmp = 90;
        filter1Freq = 160;
        filter2Freq = 950;
        filter2Q = 1.2;
        masterAmbientVol = 0.12;
        break;
      case 'tunnel':
        lfoFreq = 1.8;
        lfoAmp = 15;
        filter1Freq = 95;
        filter1Type = 'bandpass'; // concrete dome drone
        filter2Freq = 1200;
        filter2Q = 1.5;
        masterAmbientVol = 0.10;
        break;
      case 'cyberpunk':
      case 'sci_fi':
        lfoFreq = 2.5;
        lfoAmp = 60;
        filter1Freq = 180;
        filter2Freq = 2400;
        filter2Q = 3.0;
        masterAmbientVol = 0.09;
        break;
      case 'autumn':
      case 'cherry':
      case 'oasis':
        lfoFreq = 0.12;
        lfoAmp = 25;
        filter1Freq = 140;
        filter2Freq = 1600;
        filter2Q = 0.8;
        masterAmbientVol = 0.04;
        break;
      case 'aurora':
      case 'glacier':
        lfoFreq = 0.3;
        lfoAmp = 100;
        filter1Freq = 130;
        filter2Freq = 1200;
        filter2Q = 4.5;
        masterAmbientVol = 0.08;
        break;
      case 'volcano':
        lfoFreq = 0.08;
        lfoAmp = 140;
        filter1Freq = 280;
        filter2Freq = 600;
        filter2Q = 1.0;
        masterAmbientVol = 0.13;
        break;
      case 'canyon':
        lfoFreq = 0.45;
        lfoAmp = 70;
        filter1Freq = 150;
        filter2Freq = 1100;
        filter2Q = 1.0;
        masterAmbientVol = 0.07;
        break;
      case 'twilight':
        lfoFreq = 0.05;
        lfoAmp = 20;
        filter1Freq = 120;
        filter2Freq = 1500;
        filter2Q = 0.8;
        masterAmbientVol = 0.03;
        break;
      case 'day':
      case 'sunset':
      case 'night':
      default:
        lfoFreq = 0.05;
        lfoAmp = 15;
        filter1Freq = 110;
        filter2Freq = 1800;
        filter2Q = 0.5;
        masterAmbientVol = 0.02;
        break;
    }

    this.ambientLfo.frequency.setTargetAtTime(lfoFreq, t, 0.1);
    this.ambientLfoGain.gain.setTargetAtTime(lfoAmp, t, 0.1);
    
    this.ambientFilter1.type = filter1Type;
    this.ambientFilter1.frequency.setTargetAtTime(filter1Freq, t, 0.15);
    
    this.ambientFilter2.type = filter2Type;
    this.ambientFilter2.frequency.setTargetAtTime(filter2Freq, t, 0.15);
    this.ambientFilter2.Q.setTargetAtTime(filter2Q, t, 0.1);

    const vol = this.isMuted ? 0 : masterAmbientVol;
    this.ambientGain.gain.setTargetAtTime(vol, t, 0.2);
  }

  private stopAmbient() {
    try {
      if (this.ambientSource) {
        this.ambientSource.stop();
        this.ambientSource.disconnect();
        this.ambientSource = null;
      }
      if (this.ambientLfo) {
        this.ambientLfo.stop();
        this.ambientLfo.disconnect();
        this.ambientLfo = null;
      }
      if (this.ambientLfoGain) {
        this.ambientLfoGain.disconnect();
        this.ambientLfoGain = null;
      }
      if (this.ambientFilter1) {
        this.ambientFilter1.disconnect();
        this.ambientFilter1 = null;
      }
      if (this.ambientFilter2) {
        this.ambientFilter2.disconnect();
        this.ambientFilter2 = null;
      }
      if (this.ambientGain) {
        this.ambientGain.disconnect();
        this.ambientGain = null;
      }
    } catch (e) {}
  }

  /**
   * Triggers a realistic procedural water splash plunge sound effect
   */
  public playSplash() {
    this.initContext();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const duration = 1.6; // seconds
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // Create white noise
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = buffer;

      // Filter to simulate water splash frequency sweep
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, now); // high impact frequency
      // Sweep down to low gurgling frequencies
      filter.frequency.exponentialRampToValueAtTime(150, now + duration);
      filter.Q.setValueAtTime(3, now);

      // Gain envelope
      const gainNode = this.ctx.createGain();
      gainNode.gain.setValueAtTime(0.01, now);
      // Explode up on splash
      gainNode.gain.linearRampToValueAtTime(0.35, now + 0.05);
      // Fade out like bubbly water foaming
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

      // Let's add a bubbly low pitch rumble as well!
      const bubbleOsc = this.ctx.createOscillator();
      bubbleOsc.type = 'triangle';
      bubbleOsc.frequency.setValueAtTime(80, now);
      bubbleOsc.frequency.linearRampToValueAtTime(40, now + duration);
      
      const bubbleGain = this.ctx.createGain();
      bubbleGain.gain.setValueAtTime(0.2, now);
      bubbleGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      // Connect noise
      noiseSource.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      // Connect bubble bass
      bubbleOsc.connect(bubbleGain);
      bubbleGain.connect(this.ctx.destination);

      // Play
      noiseSource.start(now);
      noiseSource.stop(now + duration);
      bubbleOsc.start(now);
      bubbleOsc.stop(now + duration);
    } catch (e) {
      console.warn('Failed to play splash sound:', e);
    }
  }

  public resetCrashFlag() {
    this.hasPlayedCrashThisRun = false;
  }

  /**
   * Triggers angry driver double honk & vocal speech synthesis shouting
   */
  public playAngryShout(phrase?: string) {
    this.initContext();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      // Synthesize angry double horn honk (420Hz and 510Hz)
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'sawtooth';
      osc2.type = 'sawtooth';
      osc1.frequency.setValueAtTime(420, now);
      osc2.frequency.setValueAtTime(510, now);

      gain.gain.setValueAtTime(0.01, now);
      // First honk
      gain.gain.linearRampToValueAtTime(0.18, now + 0.03);
      gain.gain.setValueAtTime(0.18, now + 0.15);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.18);
      // Pause
      gain.gain.setValueAtTime(0.01, now + 0.22);
      // Second longer angry honk
      gain.gain.linearRampToValueAtTime(0.22, now + 0.25);
      gain.gain.setValueAtTime(0.22, now + 0.55);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.65);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.68);
      osc2.stop(now + 0.68);
    } catch (e) {}

    // Web Speech API Voice synthesis shouting
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const textToSay = phrase || "Drive carefully! Why are you hitting my car?! Are you drunk?!";
        const utterance = new SpeechSynthesisUtterance(textToSay);
        utterance.pitch = 1.25 + Math.random() * 0.3;
        utterance.rate = 1.15;
        utterance.volume = 1.0;
        window.speechSynthesis.speak(utterance);
      } catch (e) {}
    }
  }

  /**
   * Triggers a highly cinematic, high-tension crash explosion sound effect using multiple layered synthesizers:
   * 1. Sub-bass shockwave impact drop (Triangle, 150Hz -> 15Hz)
   * 2. High-tension ear-ringing tinnitus feedback sweep (Sine, 2800Hz -> 1500Hz)
   * 3. Metallic twist & crunch (Highpass filtered white noise)
   * 4. Debris fireball blast (Lowpass filtered white noise)
   * 5. Repeating emergency caution alarms (Siren beep oscs) fading over 1.8 seconds
   * Ensures it plays only once per game-over event.
   */
  public playCrash() {
    this.initContext();
    if (!this.ctx || this.isMuted) return;
    if (this.hasPlayedCrashThisRun) return;
    this.hasPlayedCrashThisRun = true;

    try {
      const now = this.ctx.currentTime;
      
      // Stop engine sound if it's still running
      this.stopEngine();

      // --- Layer 1: Sub-Bass Shockwave Impact ---
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bassOsc.type = 'triangle';
      bassOsc.frequency.setValueAtTime(150, now);
      bassOsc.frequency.exponentialRampToValueAtTime(15, now + 0.6);
      
      bassGain.gain.setValueAtTime(0.6, now);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      
      bassOsc.connect(bassGain);
      bassGain.connect(this.ctx.destination);
      bassOsc.start(now);
      bassOsc.stop(now + 0.8);

      // --- Layer 2: High-Tension Ear-Ringing Tinnitus feedback ---
      const ringOsc = this.ctx.createOscillator();
      const ringGain = this.ctx.createGain();
      ringOsc.type = 'sine';
      ringOsc.frequency.setValueAtTime(2800, now);
      ringOsc.frequency.linearRampToValueAtTime(1500, now + 1.2);

      ringGain.gain.setValueAtTime(0.12, now);
      ringGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

      ringOsc.connect(ringGain);
      ringGain.connect(this.ctx.destination);
      ringOsc.start(now);
      ringOsc.stop(now + 1.5);

      // --- Layer 3: Noise Buffer creation for Crunch & Debris ---
      const duration = 1.8;
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      // --- Layer 4: Metallic Crunch & Shatter (Highpass) ---
      const crunchSource = this.ctx.createBufferSource();
      crunchSource.buffer = buffer;
      const crunchFilter = this.ctx.createBiquadFilter();
      crunchFilter.type = 'highpass';
      crunchFilter.frequency.setValueAtTime(2800, now);
      crunchFilter.frequency.exponentialRampToValueAtTime(1000, now + 0.5);

      const crunchGain = this.ctx.createGain();
      crunchGain.gain.setValueAtTime(0.35, now);
      crunchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      crunchSource.connect(crunchFilter);
      crunchFilter.connect(crunchGain);
      crunchGain.connect(this.ctx.destination);
      crunchSource.start(now);
      crunchSource.stop(now + 0.6);

      // --- Layer 5: Fireball Blast & Low Rumble (Lowpass) ---
      const blastSource = this.ctx.createBufferSource();
      blastSource.buffer = buffer;
      const blastFilter = this.ctx.createBiquadFilter();
      blastFilter.type = 'lowpass';
      blastFilter.frequency.setValueAtTime(800, now);
      blastFilter.frequency.exponentialRampToValueAtTime(35, now + 1.4);

      const blastGain = this.ctx.createGain();
      blastGain.gain.setValueAtTime(0.5, now);
      blastGain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);

      blastSource.connect(blastFilter);
      blastFilter.connect(blastGain);
      blastGain.connect(this.ctx.destination);
      blastSource.start(now);
      blastSource.stop(now + 1.6);

      // --- Layer 6: Procedural Emergency Warning Siren / Alarm aftershock ---
      const sirenOsc = this.ctx.createOscillator();
      const sirenGain = this.ctx.createGain();
      sirenOsc.type = 'sine';
      sirenOsc.frequency.setValueAtTime(600, now + 0.3);
      
      // Rhythmic alert warning modulation
      for (let offset = 0.3; offset < 1.8; offset += 0.3) {
        sirenOsc.frequency.setValueAtTime(750, now + offset);
        sirenOsc.frequency.setValueAtTime(550, now + offset + 0.15);
      }

      sirenGain.gain.setValueAtTime(0, now);
      sirenGain.gain.linearRampToValueAtTime(0.12, now + 0.35);
      sirenGain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

      sirenOsc.connect(sirenGain);
      sirenGain.connect(this.ctx.destination);
      sirenOsc.start(now + 0.3);
      sirenOsc.stop(now + 1.8);

    } catch (e) {
      console.warn('Advanced crash audio synthesis failed:', e);
    }
  }

  /**
   * Triggers a solid thud sound for obstacle collisions
   */
  public playBump() {
    this.initContext();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(50, now + 0.2);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);
    } catch (e) {
      // Ignored
    }
  }

  /**
   * Triggers a realistic high-frequency metallic scraping/scratching sound
   * for brushing against guardrails or sides of other cars.
   */
  public playScrape() {
    this.initContext();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const duration = 0.12;
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseNode = this.ctx.createBufferSource();
      noiseNode.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3500, now);
      filter.frequency.linearRampToValueAtTime(2200, now + duration);
      filter.Q.setValueAtTime(4.5, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noiseNode.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noiseNode.start(now);
      noiseNode.stop(now + duration);
    } catch (e) {
      // Ignored
    }
  }

  /**
   * Triggers a deep low rumble to simulate lightning thunder in the distance
   */
  public playLightningCrash() {
    this.initContext();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;

      const bufferSize = this.ctx.sampleRate * 1.8;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const crackleNode = this.ctx.createBufferSource();
      crackleNode.buffer = buffer;

      const crackleFilter = this.ctx.createBiquadFilter();
      crackleFilter.type = 'bandpass';
      crackleFilter.frequency.setValueAtTime(300, now);
      crackleFilter.Q.setValueAtTime(1.0, now);

      const crackleGain = this.ctx.createGain();
      crackleGain.gain.setValueAtTime(0.08, now);
      crackleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      crackleNode.connect(crackleFilter);
      crackleFilter.connect(crackleGain);
      crackleGain.connect(this.ctx.destination);
      crackleNode.start(now);

      const rumbleNode = this.ctx.createBufferSource();
      rumbleNode.buffer = buffer;

      const rumbleFilter = this.ctx.createBiquadFilter();
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.setValueAtTime(120, now);
      rumbleFilter.frequency.exponentialRampToValueAtTime(25, now + 1.6);

      const rumbleGain = this.ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.35, now);
      rumbleGain.gain.linearRampToValueAtTime(0.2, now + 0.4);
      rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + 1.7);

      rumbleNode.connect(rumbleFilter);
      rumbleFilter.connect(rumbleGain);
      rumbleGain.connect(this.ctx.destination);
      rumbleNode.start(now);
    } catch (e) {
      // Ignored
    }
  }

  /**
   * Triggers a classic 8-bit double-tone coin collection sound effect
   */
  public playCoinCollect() {
    this.initContext();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      // Double tone: starting at 987.77 Hz (B5), then jumping to 1318.51 Hz (E6)
      osc.frequency.setValueAtTime(987.77, now);
      osc.frequency.setValueAtTime(1318.51, now + 0.08);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {
      // Ignored
    }
  }

  /**
   * Triggers a futuristic speed boost sweep sound effect
   */
  public playBoost() {
    this.initContext();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      // Low to high sweep representing speed charging up
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(1400, now + 0.45);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      // Add a lowpass filter sweep as well for a cooler effect
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, now);
      filter.frequency.exponentialRampToValueAtTime(3500, now + 0.45);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.5);
    } catch (e) {
      // Ignored
    }
  }

  /**
   * Triggers a smooth, tactile UI click / touch sound effect
   */
  public playTouchSound() {
    this.initContext();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      // Crisp, warm tap drop: starting at 650Hz, dipping smoothly to 220Hz in 35ms
      osc.frequency.setValueAtTime(650, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.035);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch (e) {
      // Ignored
    }
  }

  public resumeOrUnlock() {
    this.initContext();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.isMusicPlaying) {
      if (this.customAudio && this.customAudio.paused) {
        this.customAudio.play().then(() => {
          // Custom audio successfully started, stop synth loop if it was playing as fallback
          if (this.musicInterval) {
            clearInterval(this.musicInterval);
            this.musicInterval = null;
          }
        }).catch(err => {
          console.warn("Retrying music play on gesture failed, keeping synth fallback:", err);
          if (!this.musicInterval) {
            this.startSynthMusic();
          }
        });
      } else if (!this.customAudio && !this.musicInterval) {
        this.startSynthMusic();
      }
    }
  }

  public setMusicVolume(vol: number) {
    this.musicVolume = Math.max(0, Math.min(1, vol));
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this.isMuted ? 0 : this.musicVolume * 0.08, this.ctx.currentTime);
    }
    if (this.customAudio) {
      this.customAudio.volume = this.isMuted ? 0 : this.musicVolume;
    }
  }

  public setCustomAudioUrl(url: string | null) {
    this.customAudioUrl = url;
    if (this.customAudio) {
      try {
        this.customAudio.pause();
      } catch (e) {
        // Ignored
      }
      this.customAudio = null;
    }
    if (url && this.isMusicPlaying) {
      this.startMusic(url);
    }
  }

  public getIsMusicPlaying(): boolean {
    return this.isMusicPlaying;
  }

  /**
   * Helper to run procedural 8-bit synth music track.
   */
  public startSynthMusic() {
    this.initContext();
    if (!this.ctx || this.musicInterval) return;

    try {
      const now = this.ctx.currentTime;
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.isMuted ? 0 : this.musicVolume * 0.08, now);
      this.musicGain.connect(this.ctx.destination);

      const scale = [220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00]; // A Minor Scale
      const bassNotes = [110.00, 130.81, 146.83, 164.81]; // Deep bass notes
      
      let step = 0;
      
      const tick = () => {
        if (!this.ctx || !this.musicGain || !this.isMusicPlaying) return;
        const currentTime = this.ctx.currentTime;

        // Bassline every 4 steps
        if (step % 4 === 0) {
          const bassOsc = this.ctx.createOscillator();
          const bassGain = this.ctx.createGain();
          bassOsc.type = 'triangle';
          
          const idx = Math.floor(step / 4) % bassNotes.length;
          bassOsc.frequency.setValueAtTime(bassNotes[idx], currentTime);
          
          bassGain.gain.setValueAtTime(0.06 * this.musicVolume, currentTime);
          bassGain.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.7);
          
          bassOsc.connect(bassGain);
          bassGain.connect(this.musicGain);
          bassOsc.start(currentTime);
          bassOsc.stop(currentTime + 0.8);
        }

        // Melody note
        if (step % 2 === 0 || Math.random() < 0.4) {
          const melodyOsc = this.ctx.createOscillator();
          const melodyGain = this.ctx.createGain();
          melodyOsc.type = 'sine';
          
          let noteIdx = 0;
          if (step % 8 === 0) noteIdx = 4;
          else if (step % 8 === 2) noteIdx = 6;
          else if (step % 8 === 4) noteIdx = 7;
          else if (step % 8 === 6) noteIdx = 5;
          else noteIdx = Math.floor(Math.random() * scale.length);

          melodyOsc.frequency.setValueAtTime(scale[noteIdx], currentTime);
          
          melodyGain.gain.setValueAtTime(0.025 * this.musicVolume, currentTime);
          melodyGain.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.3);
          
          melodyOsc.connect(melodyGain);
          melodyGain.connect(this.musicGain);
          melodyOsc.start(currentTime);
          melodyOsc.stop(currentTime + 0.35);
        }

        step = (step + 1) % 16;
      };

      this.musicInterval = setInterval(tick, 200);
    } catch (e) {
      console.warn('Failed to start synth music:', e);
    }
  }

  /**
   * Plays background music in a seamless loop (either custom audio file or 8-bit retro synth).
   */
  public startMusic(customUrl?: string | null) {
    const targetUrl = customUrl !== undefined ? customUrl : this.customAudioUrl;
    
    // Stop any existing music loop
    this.stopMusic();

    this.isMusicPlaying = true;

    if (targetUrl) {
      try {
        if (!this.customAudio || this.customAudio.src !== targetUrl) {
          if (this.customAudio) {
            try { this.customAudio.pause(); } catch (e) {}
          }
          this.customAudio = new Audio(targetUrl);
          this.customAudio.loop = true;
          this.customAudio.crossOrigin = "anonymous";
          
          // Seamless loop recovery
          this.customAudio.addEventListener('ended', () => {
            if (this.customAudio && this.isMusicPlaying) {
              this.customAudio.currentTime = 0;
              this.customAudio.play().catch(e => console.warn(e));
            }
          });

          // Fall back to synth music if audio URL fails to load or play
          this.customAudio.addEventListener('error', () => {
            console.warn('Custom audio failed to load/network error, using procedural synth fallback');
            if (this.isMusicPlaying && !this.musicInterval) {
              this.startSynthMusic();
            }
          });
        }

        this.customAudio.volume = this.isMuted ? 0 : this.musicVolume;
        const playPromise = this.customAudio.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            // Playing custom audio successfully! Stop synth fallback if running
            if (this.musicInterval) {
              clearInterval(this.musicInterval);
              this.musicInterval = null;
            }
          }).catch(e => {
            console.warn('Auto-play custom music blocked or waiting for user gesture:', e);
            // Start synth music as immediate fallback so user has music right away
            if (this.isMusicPlaying && !this.musicInterval) {
              this.startSynthMusic();
            }
          });
        }
        return;
      } catch (e) {
        console.warn('Failed playing custom audio file:', e);
      }
    }

    this.startSynthMusic();
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    if (this.customAudio) {
      try {
        this.customAudio.pause();
      } catch (e) {
        // Ignored
      }
    }
    try {
      if (this.musicGain) {
        this.musicGain.disconnect();
        this.musicGain = null;
      }
    } catch (e) {
      // Ignored
    }
  }
}

export const SynthAudio = new SoundEngine();
