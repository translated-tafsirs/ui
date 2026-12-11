// Owns one HTMLAudioElement and synchronizes the UI against its actual media clock.
import {activeWord, withinTrack} from './data.mjs';

export class RecitationPlayer {
  constructor(audio, {onHighlight = () => {}, onTrack = () => {}, onError = () => {}} = {}) {
    this.audio = audio;
    this.onHighlight = onHighlight;
    this.onTrack = onTrack;
    this.onError = onError;
    this.track = null;
    this.queue = [];
    this.index = 0;
    this.repeat = false;
    this.frame = null;
    this.generation = 0;
    this.loading = false;
    this.ready = false;
    this.pendingCleanup = null;
    this.handlers = {
      playing: () => this.tick(),
      pause: () => { this.cancelFrame(); this.sync(false); },
      seeking: () => this.sync(false),
      seeked: () => this.sync(false),
      timeupdate: () => this.sync(!audio.paused),
      ended: () => { if (this.ready && !this.loading) this.advance(); },
      error: () => { if (this.ready) this.fail(new Error('Audio playback failed.')); },
    };
    for (const [event, handler] of Object.entries(this.handlers)) audio.addEventListener(event, handler);
  }
  async play(tracks, {repeat = false} = {}) {
    if (!Array.isArray(tracks) || !tracks.length) throw new Error('Select at least one ayah.');
    this.queue = [...tracks]; this.index = 0; this.repeat = repeat;
    await this.load(this.queue[0]);
  }
  async load(track) {
    this.pendingCleanup?.();
    const generation = ++this.generation;
    const audio = this.audio;
    this.loading = true; this.ready = false;
    this.cancelFrame(); audio.pause();
    this.track = track; this.onHighlight(null, null); this.onTrack(track);
    try {
      // Reuse a surah file when navigating to another ayah within it.
      if (audio.getAttribute('src') !== track.audioUrl) {
        audio.src = track.audioUrl; audio.load();
      }
      if (audio.readyState < 1) await new Promise((resolve, reject) => {
        const cleanup = () => {
          audio.removeEventListener('loadedmetadata', loaded);
          audio.removeEventListener('error', failed);
          if (this.pendingCleanup === cancel) this.pendingCleanup = null;
        };
        const loaded = () => { cleanup(); resolve(); };
        const failed = () => { cleanup(); reject(new Error('Unable to load recording.')); };
        const cancel = () => { cleanup(); resolve(); };
        this.pendingCleanup = cancel;
        audio.addEventListener('loadedmetadata', loaded, {once: true});
        audio.addEventListener('error', failed, {once: true});
        if (audio.error) failed();
      });
      if (generation !== this.generation) return;
      if (Number.isFinite(audio.duration) && (track.startMs / 1000 >= audio.duration ||
          (track.endMs !== null && track.endMs / 1000 > audio.duration + 0.15))) {
        throw new Error('Timing bounds do not match this recording.');
      }
      audio.currentTime = track.startMs / 1000;
      this.loading = false; this.ready = true;
      await audio.play();
      if (generation === this.generation) this.tick();
    } catch (error) { if (generation === this.generation) this.fail(error); }
  }
  sync(allowAdvance) {
    if (!this.track || !this.ready || this.loading) return;
    const ms = this.audio.currentTime * 1000;
    if (!withinTrack(this.track, ms)) {
      this.onHighlight(null, null);
      if (allowAdvance && this.track.endMs !== null && ms >= this.track.endMs) this.advance();
      return;
    }
    this.onHighlight(this.track.key, activeWord(this.track, ms));
  }
  tick() {
    this.cancelFrame();
    this.sync(true);
    if (!this.audio.paused && this.ready && !this.loading) {
      this.frame = requestAnimationFrame(() => this.tick());
    }
  }
  cancelFrame() { if (this.frame !== null) cancelAnimationFrame(this.frame); this.frame = null; }
  advance() {
    if (!this.ready || this.loading) return;
    const next = this.queue[this.index + 1] ?? (this.repeat ? this.queue[0] : null);
    if (!next) { this.stop(); return; }
    this.index = this.queue[this.index + 1] ? this.index + 1 : 0;
    // Adjacent intervals in the same recording keep the media clock running.
    if (this.track.mode === 'surah' && next.mode === 'surah' && next.audioUrl === this.track.audioUrl &&
        next.startMs === this.track.endMs && this.audio.currentTime * 1000 < next.endMs && !this.audio.ended) {
      this.track = next; this.onTrack(next); this.sync(false); return;
    }
    void this.load(next);
  }
  fail(error) { this.stop(); this.onError(error); }
  stop() {
    ++this.generation; this.pendingCleanup?.(); this.ready = false; this.loading = false;
    this.cancelFrame(); this.audio.pause(); this.track = null; this.queue = [];
    this.onHighlight(null, null);
  }
  destroy() {
    this.stop();
    for (const [event, handler] of Object.entries(this.handlers)) this.audio.removeEventListener(event, handler);
  }
}
