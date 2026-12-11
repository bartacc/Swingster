// Two ways to play: inside the browser tab with the Spotify Web Playback SDK (needs Widevine DRM), or, where the
// browser has no Widevine (every browser on iPhone and iPad), as a remote for a Spotify app or speaker through
// Spotify Connect. Swingster never renders any track metadata either reports before Reveal.

import { getAccessToken } from './auth';

export interface PlaybackInfo {
  paused: boolean;
  position: number; // ms
  duration: number; // ms
  ended: boolean;
  /** Album cover of the currently playing track (only shown after reveal). */
  coverUrl: string | null;
}

type Listener = (info: PlaybackInfo) => void;

/** What the game needs from a player, whichever way it plays. */
export interface Player {
  /** True when the music plays on another Spotify device (Spotify Connect), not in this tab. */
  readonly remote: boolean;
  /** False when the device has no volume control Spotify can set (the iPhone app, for one). */
  readonly supportsVolume: boolean;
  /** Current volume, 0–1. */
  readonly volume: number;
  connect(onError: (msg: string) => void): Promise<void>;
  onChange(fn: Listener): void;
  info(): PlaybackInfo;
  play(trackId: string): Promise<boolean>;
  togglePlay(): Promise<void>;
  seek(ms: number): Promise<void>;
  setVolume(v: number): Promise<void>;
  pause(): Promise<void>;
  /** Asks Spotify what is playing right now; called when the tab becomes visible again. */
  resync(): Promise<void>;
}

let sdkPromise: Promise<void> | null = null;

function loadSdk(): Promise<void> {
  if (sdkPromise) return sdkPromise;
  sdkPromise = new Promise((resolve, reject) => {
    window.onSpotifyWebPlaybackSDKReady = () => resolve();
    const script = document.createElement('script');
    script.src = 'https://sdk.scdn.co/spotify-player.js';
    script.onerror = () => reject(new Error('Could not load the Spotify Web Playback SDK.'));
    document.head.appendChild(script);
  });
  return sdkPromise;
}

/**
 * Spotify streams DRM-protected audio and the Web Playback SDK needs Widevine. Browsers without it
 * (embedded/Electron browsers, some Linux Chromium builds) never fire "ready" or any error, so check first.
 */
export async function hasWidevine(): Promise<boolean> {
  if (!navigator.requestMediaKeySystemAccess) return false;
  try {
    await navigator.requestMediaKeySystemAccess('com.widevine.alpha', [
      { initDataTypes: ['cenc'], audioCapabilities: [{ contentType: 'audio/mp4; codecs="mp4a.40.2"' }] },
    ]);
    return true;
  } catch {
    return false;
  }
}

/** What the OS media controls (media keys, lock screen, notification) do; set by the game. */
export const mediaActions: { next?: () => void; previous?: () => void } = {};

/**
 * Keep the OS / browser media controls from leaking the track name, and keep their next / previous buttons
 * from skipping through Spotify's own queue or Autoplay, which would play a tune Swingster doesn't know about.
 * The SDK registers its own handlers, so this runs again on every state change.
 */
function maskMediaSession(): void {
  if (!('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({ title: 'Mystery tune', artist: 'Swingster', album: '?' });
  } catch {
    /* ignore */
  }
  const set = (action: MediaSessionAction, fn: (() => void) | undefined) => {
    try {
      navigator.mediaSession.setActionHandler(action, fn ? () => fn() : null);
    } catch {
      /* action not supported by this browser */
    }
  };
  set('nexttrack', mediaActions.next);
  set('previoustrack', mediaActions.previous);
}

export class SwingPlayer implements Player {
  readonly remote = false;
  readonly supportsVolume = true;
  volume = 0.8;
  private player!: Spotify.Player;
  private deviceId = '';
  private listeners: Listener[] = [];
  private currentId = '';
  private lastState: Spotify.PlaybackState | null = null;
  private stateTime = 0;
  /** play() is switching tracks, so another track may still be playing for a moment. */
  private starting = false;
  /** Spotify knows this tab's player (between the SDK's "ready" and "not_ready" events). */
  private ready = false;
  private readyWaiters: (() => void)[] = [];

  async connect(onError: (msg: string) => void): Promise<void> {
    await loadSdk();
    this.player = new Spotify.Player({
      name: 'Swingster',
      getOAuthToken: (cb) => {
        getAccessToken().then(cb, (e) => onError(`Spotify session expired: ${e.message}`));
      },
      volume: 0.8,
    });

    this.player.addListener('initialization_error', ({ message }) => onError(`Your browser can't run the Spotify player: ${message}`));
    this.player.addListener('authentication_error', ({ message }) => onError(`Spotify authentication failed: ${message}`));
    this.player.addListener('account_error', () => onError('Spotify Premium is required for in-browser playback.'));
    this.player.addListener('playback_error', ({ message }) => console.warn('Playback error', message));
    this.player.addListener('player_state_changed', (state) => this.setState(state));
    // A phone browser freezes a tab that sits quietly in the background, and Spotify then forgets its player.
    this.player.addListener('not_ready', () => {
      this.ready = false;
    });
    this.player.addListener('ready', ({ device_id }) => {
      this.deviceId = device_id;
      this.ready = true;
      this.readyWaiters.splice(0).forEach((w) => w());
    });

    let timer: ReturnType<typeof setTimeout> | undefined;
    const ready = new Promise<void>((resolve, reject) => {
      this.readyWaiters.push(() => {
        clearTimeout(timer);
        resolve();
      });
      timer = setTimeout(
        () =>
          reject(
            new Error(
              'Timed out waiting for the Spotify player to become ready. If you use an ad/tracker blocker ' +
                '(uBlock Origin, Privacy Badger, strict tracking protection), allow Spotify on this site; ' +
                'otherwise check your connection or try another browser (Spotify needs DRM support).',
            ),
          ),
        20_000,
      );
    });
    // Both the connect() call and the ready event must succeed; racing them keeps a timeout
    // that fires while connect() is still pending from becoming an unhandled rejection.
    await Promise.all([
      this.player.connect().then((ok) => {
        if (!ok) throw new Error('Could not connect the Spotify player.');
      }),
      ready,
    ]);
  }

  onChange(fn: Listener): void {
    this.listeners.push(fn);
  }

  private emit(): void {
    const info = this.info();
    this.listeners.forEach((l) => l(info));
  }

  private isOurs(t: Spotify.Track | null | undefined): boolean {
    return Boolean(t && this.currentId && (t.id === this.currentId || t.linked_from?.id === this.currentId));
  }

  private setState(state: Spotify.PlaybackState | null): void {
    this.lastState = state;
    this.stateTime = performance.now();
    if (state) {
      const t = state.track_window.current_track;
      if (t && !state.paused && this.currentId && !this.starting && !this.isOurs(t)) {
        // Something other than the current tune is playing: Spotify went on to Autoplay or its queue after our
        // tune ended (often while the tab was in the background), or the last tune came back after Next. Stop
        // it, so what plays is never something other than what Swingster shows.
        this.player.pause().catch(() => {});
        state.paused = true;
      }
    }
    maskMediaSession();
    this.emit();
  }

  async resync(): Promise<void> {
    if (!this.player) return;
    const state = await this.player.getCurrentState();
    // null means this tab is no longer Spotify's active device; keep the last state then.
    if (state) this.setState(state);
  }

  info(): PlaybackInfo {
    const s = this.lastState;
    if (!s) return { paused: true, position: 0, duration: 0, ended: false, coverUrl: null };
    const t = s.track_window.current_track;
    const isOurs = t && (t.id === this.currentId || t.linked_from?.id === this.currentId);
    const elapsed = s.paused ? 0 : performance.now() - this.stateTime;
    const ended =
      !isOurs ||
      (s.paused && s.position === 0 && s.track_window.previous_tracks.some((p) => p.id === this.currentId || p.linked_from?.id === this.currentId));
    return {
      paused: s.paused,
      position: Math.min(s.position + elapsed, s.duration),
      duration: s.duration,
      ended: Boolean(ended && this.currentId),
      coverUrl: isOurs ? (t.album.images[0]?.url ?? null) : null,
    };
  }

  /**
   * Starts a track on the in-browser device. Resolves true once the SDK confirms our track is playing,
   * false if Spotify refuses it (e.g. not available in the listener's country).
   */
  async play(trackId: string): Promise<boolean> {
    this.currentId = trackId;
    this.starting = true;
    try {
      // Browsers need a user gesture before audio starts; this is called from a click handler.
      await this.player.activateElement();
      // The SDK reconnects by itself after a short drop; give it a moment before connecting afresh.
      if (!this.ready && !(await this.whenReady(4000))) await this.reconnect();
      for (let round = 0; round < 2; round++) {
        const sent = await this.sendPlay(trackId);
        if (sent === 'failed') return false;
        if (sent === 'ok' && (await this.waitForOurs(trackId))) return true;
        // Spotify knows the tab's player but wouldn't play the track there: the recording itself is the problem.
        if (sent === 'ok' && (await this.player.getCurrentState())) return false;
        // Spotify no longer reaches this tab's player (a phone browser froze the tab while it sat in the
        // background after the last tune). Connect it afresh and send the track again.
        if (round === 0) await this.reconnect();
      }
      return false;
    } finally {
      this.starting = false;
      // Whatever is playing now and isn't our track (typically the last tune) must not play on under a new one.
      const s = this.lastState;
      if (s && !s.paused && !this.isOurs(s.track_window.current_track)) {
        this.player.pause().catch(() => {});
        s.paused = true;
        this.emit();
      }
    }
  }

  /** 'gone': Spotify doesn't know this tab's player (any more). */
  private async sendPlay(trackId: string): Promise<'ok' | 'gone' | 'failed'> {
    const token = await getAccessToken();
    for (let attempt = 0; attempt < 3; attempt++) {
      const res = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${encodeURIComponent(this.deviceId)}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ uris: [`spotify:track:${trackId}`], position_ms: 0 }),
      });
      if (res.ok) return 'ok';
      if (res.status === 404 || res.status === 502) {
        // Device not registered yet; give Spotify a moment.
        await new Promise((r) => setTimeout(r, 800));
        continue;
      }
      if (res.status === 403) throw new Error('Spotify refused playback (Premium account required).');
      console.warn('Play request failed', res.status, await res.text());
      return 'failed';
    }
    return 'gone';
  }

  /** Waits until the SDK reports that our track is actually playing. */
  private async waitForOurs(trackId: string, ms = 8000): Promise<boolean> {
    const deadline = performance.now() + ms;
    while (performance.now() < deadline) {
      const s = this.lastState;
      const t = s?.track_window.current_track;
      if (s && t && !s.paused && (t.id === trackId || t.linked_from?.id === trackId)) return true;
      await new Promise((r) => setTimeout(r, 250));
    }
    return false;
  }

  private whenReady(ms: number): Promise<boolean> {
    if (this.ready) return Promise.resolve(true);
    return new Promise((resolve) => {
      const waiter = () => {
        clearTimeout(timer);
        resolve(true);
      };
      const timer = setTimeout(() => {
        this.readyWaiters = this.readyWaiters.filter((w) => w !== waiter);
        resolve(false);
      }, ms);
      this.readyWaiters.push(waiter);
    });
  }

  /** Drops the SDK's connection and makes a new one, so Spotify registers this tab's player again. */
  private async reconnect(): Promise<void> {
    console.warn('Reconnecting the Spotify player');
    this.ready = false;
    this.player.disconnect();
    await this.player.connect();
    await this.whenReady(10_000);
    await this.player.activateElement().catch(() => {});
  }

  async togglePlay(): Promise<void> {
    await this.player.togglePlay();
  }

  async seek(ms: number): Promise<void> {
    await this.player.seek(ms);
  }

  async setVolume(v: number): Promise<void> {
    this.volume = v;
    await this.player.setVolume(v);
  }

  async pause(): Promise<void> {
    await this.player.pause();
  }
}

// ---------- Spotify Connect (remote) ----------

/** A Spotify Connect device, as GET /me/player/devices lists it. */
export interface Device {
  id: string;
  name: string;
  type: string;
  is_active: boolean;
  supports_volume: boolean;
  volume_percent: number | null;
}

/** The device went to sleep or disappeared (iOS suspends the Spotify app soon after it goes quiet). */
export class DeviceGoneError extends Error {}

const API = 'https://api.spotify.com/v1';

async function api(path: string, init: RequestInit = {}): Promise<Response> {
  const token = await getAccessToken();
  return fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, ...(init.body ? { 'Content-Type': 'application/json' } : {}), ...init.headers },
  });
}

/** The user's Spotify Connect devices. Devices Spotify won't let anyone control (`is_restricted`) are left out. */
export async function listDevices(): Promise<Device[]> {
  const res = await api('/me/player/devices');
  if (res.status === 401 || res.status === 403) throw new Error('Spotify refused the device list. Log out and connect Spotify again.');
  if (!res.ok) throw new Error(`Could not load your Spotify devices (${res.status}).`);
  const json = (await res.json()) as { devices: (Device & { id: string | null; is_restricted: boolean })[] };
  return json.devices.filter((d): d is Device & { is_restricted: boolean } => Boolean(d.id) && !d.is_restricted);
}

interface RemoteState {
  paused: boolean;
  position: number;
  duration: number;
  trackId: string;
  linkedFromId: string;
  coverUrl: string | null;
  deviceId: string;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Plays on another Spotify device through the Web API and follows it by asking Spotify for the playback
 * state: every second while playing, every few seconds otherwise.
 */
export class RemotePlayer implements Player {
  readonly remote = true;
  supportsVolume = false;
  volume = 0.8;
  deviceId = '';
  deviceName = '';
  private listeners: Listener[] = [];
  private currentId = '';
  private state: RemoteState | null = null;
  private stateTime = 0;
  private pollTimer: ReturnType<typeof setTimeout> | undefined;
  private volumeTimer: ReturnType<typeof setTimeout> | undefined;
  /** play() is switching tracks, so another track may still be playing for a moment. */
  private starting = false;

  async connect(): Promise<void> {
    // Nothing to load: the device is picked on the device screen (useDevice).
  }

  async resync(): Promise<void> {
    if (!this.deviceId) return;
    await this.refresh();
    this.schedulePoll(this.state && !this.state.paused ? 1000 : 3000);
  }

  useDevice(d: Device): void {
    this.deviceId = d.id;
    this.deviceName = d.name;
    this.supportsVolume = d.supports_volume && d.volume_percent !== null;
    if (d.volume_percent !== null) this.volume = d.volume_percent / 100;
    this.schedulePoll(0);
  }

  onChange(fn: Listener): void {
    this.listeners.push(fn);
  }

  private emit(): void {
    const info = this.info();
    this.listeners.forEach((l) => l(info));
  }

  private isOurs(s: RemoteState | null): boolean {
    return Boolean(s && this.currentId && (s.trackId === this.currentId || s.linkedFromId === this.currentId));
  }

  info(): PlaybackInfo {
    const s = this.state;
    if (!s) return { paused: true, position: 0, duration: 0, ended: false, coverUrl: null };
    const ours = this.isOurs(s) && s.deviceId === this.deviceId;
    const elapsed = s.paused ? 0 : performance.now() - this.stateTime;
    const position = Math.min(s.position + elapsed, s.duration);
    return {
      paused: s.paused,
      position,
      duration: s.duration,
      ended: Boolean(this.currentId) && (!ours || (s.paused && (s.position === 0 || s.duration - s.position < 1500))),
      coverUrl: ours ? s.coverUrl : null,
    };
  }

  private async refresh(): Promise<void> {
    const res = await api('/me/player?market=from_token');
    if (res.status === 204) {
      this.state = null;
    } else if (res.ok) {
      const j = await res.json();
      const item = j.item;
      this.state = {
        paused: !j.is_playing,
        position: j.progress_ms ?? 0,
        duration: item?.duration_ms ?? 0,
        trackId: item?.id ?? '',
        linkedFromId: item?.linked_from?.id ?? '',
        coverUrl: item?.album?.images?.[0]?.url ?? null,
        deviceId: j.device?.id ?? '',
      };
      if (j.device?.id === this.deviceId && typeof j.device.volume_percent === 'number') this.volume = j.device.volume_percent / 100;
      const s = this.state;
      if (this.currentId && !this.starting && s.deviceId === this.deviceId && !s.paused && !this.isOurs(s)) {
        // Something other than the current tune plays on the device: the tune ended and the Spotify app's
        // Autoplay started something else, or the app went back to the last tune after Next. Stop it, as the
        // in-browser player would have stopped.
        this.stopStale();
      }
    } else return;
    this.stateTime = performance.now();
    this.emit();
  }

  private schedulePoll(delay: number): void {
    clearTimeout(this.pollTimer);
    this.pollTimer = setTimeout(async () => {
      if (!document.hidden) await this.refresh().catch(() => {});
      this.schedulePoll(this.state && !this.state.paused ? 1000 : 3000);
    }, delay);
  }

  /** Sends a command to the chosen device; a 404 means it's gone to sleep. */
  private async command(method: 'PUT' | 'POST', path: string, body?: unknown): Promise<Response> {
    const sep = path.includes('?') ? '&' : '?';
    const res = await api(`${path}${sep}device_id=${encodeURIComponent(this.deviceId)}`, {
      method,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (res.status === 404)
      throw new DeviceGoneError(
        `Spotify can’t reach “${this.deviceName}”. Open the Spotify app there (on iPhone, play anything for a second), ` +
          'come back and try again, or choose another device.',
      );
    return res;
  }

  /** Optimistic local change, so the controls respond before the next poll. */
  private patch(p: Partial<RemoteState>): void {
    if (!this.state) return;
    const now = performance.now();
    if (!this.state.paused) this.state.position = Math.min(this.state.position + now - this.stateTime, this.state.duration);
    this.state = { ...this.state, ...p };
    this.stateTime = now;
    this.emit();
  }

  async play(trackId: string): Promise<boolean> {
    this.currentId = trackId;
    this.starting = true;
    try {
      if (!(await this.sendPlay(trackId))) return false;
      // Wait until Spotify reports that our track is playing on the chosen device. A phone's Spotify app that
      // iOS put to sleep may miss the first request while it wakes up, so send it once more halfway.
      const start = performance.now();
      let resent = false;
      while (performance.now() - start < 12_000) {
        await sleep(600);
        await this.refresh().catch(() => {});
        const s = this.state;
        if (s && !s.paused && s.deviceId === this.deviceId && this.isOurs(s)) {
          this.schedulePoll(1000);
          return true;
        }
        if (!resent && performance.now() - start > 5000) {
          resent = true;
          if (!(await this.sendPlay(trackId))) return false;
        }
      }
      return false;
    } finally {
      this.starting = false;
      // Whatever plays on the device now and isn't our track (typically the last tune) must not play on under
      // a new one.
      const s = this.state;
      if (s && !s.paused && s.deviceId === this.deviceId && !this.isOurs(s)) this.stopStale();
    }
  }

  private async sendPlay(trackId: string): Promise<boolean> {
    let res = await this.command('PUT', '/me/player/play', { uris: [`spotify:track:${trackId}`], position_ms: 0 });
    if (res.status === 502 || res.status === 503) {
      await sleep(800);
      res = await this.command('PUT', '/me/player/play', { uris: [`spotify:track:${trackId}`], position_ms: 0 });
    }
    if (!res.ok) {
      console.warn(res.status === 403 ? 'Play request refused' : 'Play request failed', res.status, await res.text());
      return false;
    }
    return true;
  }

  private stopStale(): void {
    this.command('PUT', '/me/player/pause').catch(() => {});
    // Both callers stop a state they have just looked at, so there is one.
    this.state!.paused = true;
    this.emit();
  }

  async togglePlay(): Promise<void> {
    const paused = this.state?.paused ?? true;
    const res = await this.command('PUT', paused ? '/me/player/play' : '/me/player/pause');
    if (res.ok) this.patch({ paused: !paused });
    this.schedulePoll(700);
  }

  async seek(ms: number): Promise<void> {
    const position = Math.round(ms);
    const res = await this.command('PUT', `/me/player/seek?position_ms=${position}`);
    if (res.ok) this.patch({ position });
    this.schedulePoll(700);
  }

  async setVolume(v: number): Promise<void> {
    this.volume = v;
    // A dragged slider fires many events; send only where it settles.
    clearTimeout(this.volumeTimer);
    this.volumeTimer = setTimeout(() => {
      this.command('PUT', `/me/player/volume?volume_percent=${Math.round(v * 100)}`).catch(() => {});
    }, 250);
  }

  async pause(): Promise<void> {
    if (!this.deviceId || this.state?.paused !== false) return;
    const res = await this.command('PUT', '/me/player/pause');
    if (res.ok) this.patch({ paused: true });
  }
}
