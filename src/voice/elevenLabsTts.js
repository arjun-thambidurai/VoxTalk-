export async function fetchTtsStatus() {
  try {
    const res = await fetch('/api/tts/status', { cache: 'no-store' });
    if (!res.ok) return { configured: false };
    return await res.json();
  } catch {
    return { configured: false };
  }
}

/**
 * Client-side ElevenLabs TTS player with strict sequence guarding (so two voices
 * can never overlap), in-memory ArrayBuffer caching, and Web Audio AnalyserNode
 * readout for reactive hero waveform bars.
 */
export class ElevenLabsTtsPlayer {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.freqData = null;
    this.source = null;
    this.abortController = null;
    this.cache = new Map();
    this.isPlaying = false;
    this._seq = 0;
  }

  _ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.68;
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  getLevelBands(bandCount = 7) {
    if (!this.isPlaying || !this.analyser || !this.freqData) {
      return null;
    }
    this.analyser.getByteFrequencyData(this.freqData);
    const levels = new Array(bandCount);
    const binCount = Math.min(this.freqData.length, 44);
    const step = Math.max(1, Math.floor(binCount / bandCount));
    for (let i = 0; i < bandCount; i++) {
      let sum = 0;
      for (let j = 0; j < step; j++) {
        sum += this.freqData[i * step + j] || 0;
      }
      levels[i] = Math.min(1, sum / (step * 175));
    }
    return levels;
  }

  cancel() {
    this._seq += 1;
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    if (this.source) {
      try {
        this.source.onended = null;
        this.source.stop();
        this.source.disconnect();
      } catch {
        // Ignore already-stopped node
      }
      this.source = null;
    }
    this.isPlaying = false;
  }

  async speak(text, { voiceId, onStart, onEnd } = {}) {
    this.cancel();
    const mySeq = this._seq;
    const clean = (text || '').trim();
    if (!clean) {
      onEnd?.();
      return { ok: true };
    }

    const cacheKey = `${voiceId || 'default'}:${clean}`;
    const controller = new AbortController();
    this.abortController = controller;

    try {
      let rawBuffer = this.cache.get(cacheKey);
      if (!rawBuffer) {
        const body = voiceId ? { text: clean, voiceId } : { text: clean };
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
          signal: controller.signal,
        });

        if (mySeq !== this._seq || controller.signal.aborted) {
          return { ok: true, aborted: true };
        }

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          return {
            ok: false,
            code: errData?.code || `HTTP_${res.status}`,
            error: errData?.error || `TTS HTTP ${res.status}`,
          };
        }

        rawBuffer = await res.arrayBuffer();
        if (mySeq !== this._seq || controller.signal.aborted) {
          return { ok: true, aborted: true };
        }
        if (this.cache.size >= 40) {
          const oldest = this.cache.keys().next().value;
          if (oldest) this.cache.delete(oldest);
        }
        this.cache.set(cacheKey, rawBuffer);
      }

      const ctx = this._ensureContext();
      if (!ctx || !this.analyser) {
        return { ok: false, code: 'NO_AUDIO_CONTEXT', error: 'Web Audio unavailable' };
      }

      // decodeAudioData detaches the buffer, so pass a fresh copy
      const decoded = await ctx.decodeAudioData(rawBuffer.slice(0));
      if (mySeq !== this._seq || controller.signal.aborted) {
        return { ok: true, aborted: true };
      }

      // Guarantee no previous source is still attached before starting
      if (this.source) {
        try {
          this.source.onended = null;
          this.source.stop();
          this.source.disconnect();
        } catch {
          // Ignore
        }
        this.source = null;
      }

      const source = ctx.createBufferSource();
      source.buffer = decoded;
      source.connect(this.analyser);
      this.source = source;
      this.isPlaying = true;
      onStart?.();

      source.onended = () => {
        if (this.source === source && mySeq === this._seq) {
          this.source = null;
          this.isPlaying = false;
          onEnd?.();
        }
      };

      source.start(0);
      return { ok: true };
    } catch (err) {
      if (mySeq !== this._seq || err?.name === 'AbortError') {
        return { ok: true, aborted: true };
      }
      return {
        ok: false,
        code: 'TTS_PLAYBACK_ERROR',
        error: err instanceof Error ? err.message : 'TTS playback failed',
      };
    } finally {
      if (this.abortController === controller) {
        this.abortController = null;
      }
    }
  }

  destroy() {
    this.cancel();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.analyser = null;
      this.freqData = null;
    }
    this.cache.clear();
  }
}
