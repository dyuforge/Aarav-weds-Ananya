// Traditional Indian Classical Raag Yaman & Temple Chime Audio Engine
// Synthesizes a rich loopable WAV track played via HTML5 <audio> for reliable instant playback on click.

class IndianWeddingSoundEngine {
  private audio: HTMLAudioElement | null = null;
  private blobUrl: string | null = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private listeners: Set<() => void> = new Set();

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  public getState() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
    };
  }

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      this.blobUrl = this.buildRaagYamanWavUrl();
      this.audio = new Audio(this.blobUrl);
      this.audio.loop = true;
      this.audio.volume = 0.75;
      this.audio.muted = this.isMuted;
      this.audio.addEventListener('play', () => {
        this.isPlaying = true;
        this.notify();
      });
      this.audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notify();
      });
    }
    return this.audio;
  }

  private buildRaagYamanWavUrl(): string {
    const sampleRate = 22050;
    const durationSec = 14;
    const numSamples = sampleRate * durationSec;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeString = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    // WAV Header
    writeString(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    // Raag Yaman melody notes (Sa Re Ga Ma# Pa Dha Ni Sa')
    const scale = [293.66, 329.63, 369.99, 415.3, 440.0, 493.88, 554.37, 587.33];
    const melody = [0, 1, 2, 4, 2, 1, 0, 2, 3, 4, 5, 6, 7, 6, 5, 4, 2, 4, 5, 7, 6, 4, 2, 0];
    const noteDur = durationSec / melody.length;

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;

      // Smooth Tanpura drone (Sa + Pa)
      const drone =
        0.14 * Math.sin(2 * Math.PI * 146.83 * t) +
        0.09 * Math.sin(2 * Math.PI * 220.0 * t) +
        0.06 * Math.sin(2 * Math.PI * 293.66 * t);

      // Plucked Santoor / Sitar melody
      const noteIdx = Math.min(melody.length - 1, Math.floor(t / noteDur));
      const localT = t - noteIdx * noteDur;
      const freq = scale[melody[noteIdx]];
      const env = Math.min(1, localT / 0.025) * Math.exp(-localT * 3.2);
      const santoor =
        0.38 *
        env *
        (0.75 * Math.sin(2 * Math.PI * freq * t) +
          0.25 * Math.sin(2 * Math.PI * freq * 2 * t));

      // Gentle crossfade at loop boundaries
      let loopFade = 1;
      if (t < 0.08) loopFade = t / 0.08;
      else if (t > durationSec - 0.08) loopFade = (durationSec - t) / 0.08;

      const sample = Math.max(-1, Math.min(1, (drone + santoor) * loopFade));
      view.setInt16(44 + i * 2, Math.floor(sample * 32767), true);
    }

    const blob = new Blob([buffer], { type: 'audio/wav' });
    return URL.createObjectURL(blob);
  }

  public playEnvelopeOpenSound() {
    this.startMusic();
  }

  public playTempleBellChime() {
    this.startMusic();
  }

  public startMusic() {
    try {
      const audio = this.ensureAudio();
      audio.muted = this.isMuted;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            this.isPlaying = true;
            this.notify();
          })
          .catch(() => {
            this.isPlaying = false;
            this.notify();
          });
      } else {
        this.isPlaying = true;
        this.notify();
      }
    } catch {
      // Ignore playback errors
    }
  }

  public pauseMusic() {
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
    this.notify();
  }

  public togglePlay() {
    if (this.isPlaying) {
      this.pauseMusic();
    } else {
      this.startMusic();
    }
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audio) {
      this.audio.muted = this.isMuted;
    }
    this.notify();
  }
}

export const soundEngine = new IndianWeddingSoundEngine();
