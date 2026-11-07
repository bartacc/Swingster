// Thin wrapper around the Spotify Web Playback SDK.
// Swingster plays tracks inside the browser tab and never renders any metadata the SDK reports.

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
async function hasWidevine(): Promise<boolean> {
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

export const NO_DRM_MESSAGE =
  'This browser can’t play Spotify: it lacks Widevine DRM, which Spotify requires for in-browser playback. ' +
  'Open Swingster in Chrome, Edge or Firefox (with DRM content enabled) instead.';

/** Keep the OS / browser media controls from leaking the track name. */
function maskMediaSession(): void {
  if (!('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({ title: 'Mystery tune', artist: 'Swingster', album: '?' });
  } catch {
    /* ignore */
  }
}

export class SwingPlayer {
  private player!: Spotify.Player;
  private deviceId = '';
  private listeners: Listener[] = [];
  private currentId = '';
  private lastState: Spotify.PlaybackState | null = null;
  private stateTime = 0;

  async connect(onError: (msg: string) => void): Promise<void> {
    if (!(await hasWidevine())) throw new Error(NO_DRM_MESSAGE);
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
    this.player.addListener('player_state_changed', (state) => {
      this.lastState = state;
      this.stateTime = performance.now();
      maskMediaSession();
      this.emit();
    });

    let timer: ReturnType<typeof setTimeout> | undefined;
    const ready = new Promise<void>((resolve, reject) => {
      this.player.addListener('ready', ({ device_id }) => {
        this.deviceId = device_id;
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
    // Browsers need a user gesture before audio starts; this is called from a click handler.
    await this.player.activateElement();
    const token = await getAccessToken();
    for (let attempt = 0; attempt < 3; attempt++) {
      const res = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${encodeURIComponent(this.deviceId)}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ uris: [`spotify:track:${trackId}`], position_ms: 0 }),
      });
      if (res.ok) break;
      if (res.status === 404 || res.status === 502) {
        // Device not registered yet; give Spotify a moment.
        await new Promise((r) => setTimeout(r, 800));
        continue;
      }
      if (res.status === 403) throw new Error('Spotify refused playback (Premium account required).');
      console.warn('Play request failed', res.status, await res.text());
      return false;
    }
    // Wait until the SDK reports that our track is actually playing.
    const deadline = performance.now() + 8000;
    while (performance.now() < deadline) {
      const s = this.lastState;
      const t = s?.track_window.current_track;
      if (s && t && !s.paused && (t.id === trackId || t.linked_from?.id === trackId)) return true;
      await new Promise((r) => setTimeout(r, 250));
    }
    return false;
  }

  async togglePlay(): Promise<void> {
    await this.player.togglePlay();
  }

  async seek(ms: number): Promise<void> {
    await this.player.seek(ms);
  }

  async setVolume(v: number): Promise<void> {
    await this.player.setVolume(v);
  }

  async pause(): Promise<void> {
    await this.player.pause();
  }
}
