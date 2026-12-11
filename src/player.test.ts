// @vitest-environment jsdom
// Tests for both players. Most are about what happens when the player switches tunes: the last tune must never
// play on under a new one, and a player Spotify lost (a phone browser froze the tab, iOS put the Spotify app to
// sleep) gets the new tune anyway. The rest cover connecting, the transport controls, following the playback
// state, the OS media controls and the device list. The Spotify Web Playback SDK and Web API are replaced by fakes.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getAccessToken } from './auth';
import { DeviceGoneError, hasWidevine, listDevices, mediaActions, RemotePlayer, SwingPlayer } from './player';

vi.mock('./auth', () => ({ getAccessToken: vi.fn(async () => 'token') }));

const OLD = 'oldtrack';
const NEW = 'newtrack';

// ---------- fake Spotify Web API ----------

interface Call {
  method: string;
  path: string;
  body: unknown;
}

let calls: Call[] = [];
let respond: (call: Call) => Response;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

const fetchMock = vi.fn(async (input: string | URL | Request, init: RequestInit = {}) => {
  const url = new URL(String(input));
  const call = {
    method: init.method ?? 'GET',
    path: url.pathname.replace('/v1', '') + url.search,
    body: init.body ? JSON.parse(String(init.body)) : undefined,
  };
  calls.push(call);
  return respond(call);
});

const playCalls = () => calls.filter((c) => c.method === 'PUT' && c.path.startsWith('/me/player/play'));
const pauseCalls = () => calls.filter((c) => c.method === 'PUT' && c.path.startsWith('/me/player/pause'));

// ---------- fake Web Playback SDK ----------

type Handler = (arg: never) => void;

function sdkState(id: string, paused = false): Spotify.PlaybackState {
  const track = { id, linked_from: { id: null, uri: null }, album: { images: [] } } as unknown as Spotify.Track;
  return {
    paused,
    position: 0,
    duration: 180_000,
    track_window: { current_track: track, previous_tracks: [], next_tracks: [] },
  } as unknown as Spotify.PlaybackState;
}

class FakeSdkPlayer {
  static last: FakeSdkPlayer;
  /** What the next player's connect() answers, and whether it then fires "ready". */
  static connectOk = true;
  static firesReady = true;
  /** Fire "ready" inside connect(), before it returns, as the SDK sometimes does. */
  static readyAtOnce = false;
  handlers: Record<string, Handler[]> = {};
  connects = 0;
  disconnects = 0;
  pauses = 0;
  toggles = 0;
  seeks: number[] = [];
  volumes: number[] = [];
  /** What getCurrentState() answers: null when this player isn't Spotify's active device. */
  current: Spotify.PlaybackState | null = null;

  constructor(readonly options: Spotify.PlayerInit) {
    FakeSdkPlayer.last = this;
  }
  addListener(event: string, fn: Handler): boolean {
    (this.handlers[event] ??= []).push(fn);
    return true;
  }
  emit(event: string, arg: unknown): void {
    this.handlers[event]?.forEach((fn) => fn(arg as never));
  }
  /** The SDK reports a state change, as player_state_changed does. */
  state(s: Spotify.PlaybackState | null): void {
    this.current = s;
    this.emit('player_state_changed', s);
  }
  async connect(): Promise<boolean> {
    this.connects++;
    const id = `device-${this.connects}`;
    if (FakeSdkPlayer.readyAtOnce) this.emit('ready', { device_id: id });
    else if (FakeSdkPlayer.firesReady) setTimeout(() => this.emit('ready', { device_id: id }), 10);
    return FakeSdkPlayer.connectOk;
  }
  disconnect(): void {
    this.disconnects++;
    this.emit('not_ready', { device_id: '' });
  }
  async activateElement(): Promise<void> {}
  async getCurrentState(): Promise<Spotify.PlaybackState | null> {
    return this.current;
  }
  async pause(): Promise<void> {
    this.pauses++;
  }
  async togglePlay(): Promise<void> {
    this.toggles++;
  }
  async seek(ms: number): Promise<void> {
    this.seeks.push(ms);
  }
  async setVolume(v: number): Promise<void> {
    this.volumes.push(v);
  }
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
  calls = [];
  respond = () => new Response(null, { status: 204 });
  FakeSdkPlayer.connectOk = true;
  FakeSdkPlayer.firesReady = true;
  FakeSdkPlayer.readyAtOnce = false;
  vi.stubGlobal('fetch', fetchMock);
  vi.stubGlobal('Spotify', { Player: FakeSdkPlayer });
  // The SDK script never loads in tests; pretend it did as soon as it's added to the page.
  vi.spyOn(document.head, 'appendChild').mockImplementation((node) => {
    setTimeout(() => window.onSpotifyWebPlaybackSDKReady());
    return node;
  });
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/** Runs a promise to the end while advancing the fake clock. */
async function settle<T>(p: Promise<T>, ms = 30_000): Promise<T> {
  let done = false;
  const out = p.finally(() => (done = true));
  // A rejection is the caller's to check once the clock has run; don't report it as unhandled meanwhile.
  out.catch(() => {});
  for (let t = 0; t < ms && !done; t += 50) await vi.advanceTimersByTimeAsync(50);
  return out;
}

async function connectedSdk(): Promise<{ player: SwingPlayer; sdk: FakeSdkPlayer }> {
  const player = new SwingPlayer();
  await settle(player.connect(() => {}));
  return { player, sdk: FakeSdkPlayer.last };
}

/** The SDK starts each track the Web API is asked to play on its current device. */
function sdkPlaysRequests(sdk: FakeSdkPlayer, deviceId = () => `device-${sdk.connects}`): void {
  respond = (call) => {
    if (call.path.startsWith('/me/player/play') && call.path.includes(`device_id=${deviceId()}`)) {
      const uri = (call.body as { uris: string[] }).uris[0];
      setTimeout(() => sdk.state(sdkState(uri.replace('spotify:track:', ''))), 100);
      return new Response(null, { status: 204 });
    }
    return new Response(null, { status: 404 });
  };
}

// ---------- in-browser player ----------

describe('SwingPlayer (in-browser)', () => {
  it('plays the requested track', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    expect(await settle(player.play(NEW))).toBe(true);
    expect(playCalls()).toHaveLength(1);
    expect(sdk.disconnects).toBe(0);
    expect(player.info().ended).toBe(false);
  });

  it('reconnects and sends the track again when Spotify no longer knows the player (404)', async () => {
    const { player, sdk } = await connectedSdk();
    // Spotify forgot device-1 (the tab was frozen); only the device registered after reconnecting works.
    sdkPlaysRequests(sdk, () => 'device-2');
    sdk.state(sdkState(OLD, true));
    expect(await settle(player.play(NEW))).toBe(true);
    expect(sdk.disconnects).toBe(1);
    expect(sdk.connects).toBe(2);
    expect(playCalls().at(-1)!.path).toContain('device_id=device-2');
  });

  it('reconnects when Spotify accepts the request but the player is no longer its active device', async () => {
    const { player, sdk } = await connectedSdk();
    let first = true;
    respond = (call) => {
      if (!call.path.startsWith('/me/player/play')) return new Response(null, { status: 404 });
      // The first request goes nowhere; after reconnecting, the track plays.
      if (!first) setTimeout(() => sdk.state(sdkState(NEW)), 100);
      first = false;
      return new Response(null, { status: 204 });
    };
    sdk.current = null;
    expect(await settle(player.play(NEW))).toBe(true);
    expect(sdk.disconnects).toBe(1);
    expect(playCalls()).toHaveLength(2);
  });

  it('gives up without reconnecting when the player is active but Spotify won’t play the track', async () => {
    const { player, sdk } = await connectedSdk();
    sdk.state(sdkState(OLD, true));
    expect(await settle(player.play(NEW))).toBe(false);
    expect(sdk.disconnects).toBe(0);
    expect(playCalls()).toHaveLength(1);
  });

  it('pauses the last tune when the next one fails to start', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(OLD));
    respond = () => new Response(null, { status: 204 }); // accepted, but nothing changes
    const pausesBefore = sdk.pauses;
    expect(await settle(player.play(NEW))).toBe(false);
    expect(sdk.pauses).toBeGreaterThan(pausesBefore);
    expect(player.info().paused).toBe(true);
  });

  it('does not pause the last tune while the next one is starting', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(OLD));
    const pausesBefore = sdk.pauses;
    const playing = player.play(NEW);
    sdk.state(sdkState(OLD)); // a late state event for the last tune, before the new one starts
    expect(sdk.pauses).toBe(pausesBefore);
    expect(await settle(playing)).toBe(true);
    expect(sdk.pauses).toBe(pausesBefore);
  });

  it('pauses the last tune if it comes back after the next one started', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(OLD));
    await settle(player.play(NEW));
    const pausesBefore = sdk.pauses;
    sdk.state(sdkState(OLD));
    expect(sdk.pauses).toBe(pausesBefore + 1);
    expect(player.info().paused).toBe(true);
  });

  it('pauses Autoplay after the tune ends', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(NEW));
    sdk.state(sdkState('autoplaytrack'));
    expect(sdk.pauses).toBe(1);
  });

  it('waits for the SDK to reconnect by itself before connecting afresh', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk, () => 'device-1');
    sdk.emit('not_ready', { device_id: 'device-1' });
    setTimeout(() => sdk.emit('ready', { device_id: 'device-1' }), 1000);
    expect(await settle(player.play(NEW))).toBe(true);
    expect(sdk.disconnects).toBe(0);
  });
});

// ---------- Spotify Connect (remote) ----------

describe('RemotePlayer (Spotify Connect)', () => {
  const PHONE = 'phone';
  /** What the Spotify app on the phone is doing. */
  let app: { trackId: string; playing: boolean; deviceId: string };
  /** How many play requests the app misses (iOS is waking it up). */
  let missed: number;

  beforeEach(() => {
    app = { trackId: OLD, playing: false, deviceId: PHONE };
    missed = 0;
    respond = (call) => {
      if (call.method === 'GET' && call.path.startsWith('/me/player?'))
        return json({
          is_playing: app.playing,
          progress_ms: 0,
          item: { id: app.trackId, duration_ms: 180_000, album: { images: [] } },
          device: { id: app.deviceId, volume_percent: 50 },
        });
      if (call.path.startsWith('/me/player/play')) {
        if (missed > 0) missed--;
        else if (call.body) {
          app.trackId = (call.body as { uris: string[] }).uris[0].replace('spotify:track:', '');
          app.playing = true;
        }
        return new Response(null, { status: 204 });
      }
      if (call.path.startsWith('/me/player/pause')) {
        app.playing = false;
        return new Response(null, { status: 204 });
      }
      return new Response(null, { status: 404 });
    };
  });

  function remote(): RemotePlayer {
    const player = new RemotePlayer();
    player.deviceId = PHONE;
    player.deviceName = 'iPhone';
    return player;
  }

  it('plays the requested track with one request', async () => {
    const player = remote();
    expect(await settle(player.play(NEW))).toBe(true);
    expect(playCalls()).toHaveLength(1);
    expect(app).toMatchObject({ trackId: NEW, playing: true });
  });

  it('sends the track again when the app missed the first request', async () => {
    const player = remote();
    missed = 1;
    expect(await settle(player.play(NEW))).toBe(true);
    expect(playCalls()).toHaveLength(2);
    expect(app.trackId).toBe(NEW);
  });

  it('pauses the last tune when the next one fails to start', async () => {
    const player = remote();
    await settle(player.play(OLD));
    missed = 99;
    expect(await settle(player.play(NEW))).toBe(false);
    expect(app).toMatchObject({ trackId: OLD, playing: false });
    expect(player.info().paused).toBe(true);
  });

  it('pauses the last tune if the app goes back to it after the next one started', async () => {
    const player = remote();
    await settle(player.play(OLD));
    await settle(player.play(NEW));
    app.trackId = OLD;
    await vi.advanceTimersByTimeAsync(1500); // the next poll
    expect(app.playing).toBe(false);
  });

  it('pauses Autoplay after the tune ends', async () => {
    const player = remote();
    await settle(player.play(NEW));
    app.trackId = 'autoplaytrack';
    await vi.advanceTimersByTimeAsync(1500);
    expect(app.playing).toBe(false);
  });

  it('leaves music on other devices alone', async () => {
    const player = remote();
    await settle(player.play(NEW));
    Object.assign(app, { trackId: 'something', deviceId: 'laptop', playing: true });
    const pausesBefore = pauseCalls().length;
    await vi.advanceTimersByTimeAsync(3500);
    expect(pauseCalls()).toHaveLength(pausesBefore);
  });
});

// ---------- in-browser player: connecting, controls and state ----------

/** A state for a track with a cover, at a position, optionally with earlier tracks. */
function richState(
  id: string,
  o: { paused?: boolean; position?: number; previous?: string[]; previousLinkedFrom?: string; linkedFrom?: string; cover?: string } = {},
): Spotify.PlaybackState {
  const track = (tid: string, linked: string | null = null) =>
    ({ id: tid, linked_from: { id: linked, uri: null }, album: { images: o.cover ? [{ url: o.cover }] : [] } }) as unknown as Spotify.Track;
  return {
    paused: o.paused ?? false,
    position: o.position ?? 0,
    duration: 180_000,
    track_window: { current_track: track(id, o.linkedFrom ?? null), previous_tracks: (o.previous ?? []).map((p) => track(p, o.previousLinkedFrom ?? null)), next_tracks: [] },
  } as unknown as Spotify.PlaybackState;
}

describe('SwingPlayer connecting', () => {
  it('hands the SDK a fresh access token', async () => {
    const { sdk } = await connectedSdk();
    const cb = vi.fn();
    sdk.options.getOAuthToken(cb);
    await vi.advanceTimersByTimeAsync(0);
    expect(cb).toHaveBeenCalledWith('token');
  });

  it('reports SDK errors in words the player understands', async () => {
    const errors: string[] = [];
    const player = new SwingPlayer();
    await settle(player.connect((m) => errors.push(m)));
    const sdk = FakeSdkPlayer.last;
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    sdk.emit('initialization_error', { message: 'no EME' });
    sdk.emit('authentication_error', { message: 'bad token' });
    sdk.emit('account_error', { message: 'free' });
    sdk.emit('playback_error', { message: 'glitch' });
    expect(errors).toEqual([
      "Your browser can't run the Spotify player: no EME",
      'Spotify authentication failed: bad token',
      'Spotify Premium is required for in-browser playback.',
    ]);
    expect(warn).toHaveBeenCalledWith('Playback error', 'glitch');
  });

  it('fails when the SDK will not connect', async () => {
    FakeSdkPlayer.connectOk = false;
    const player = new SwingPlayer();
    await expect(settle(player.connect(() => {}))).rejects.toThrow('Could not connect the Spotify player.');
  });

  it('times out when the player never becomes ready (a blocker ate the SDK)', async () => {
    FakeSdkPlayer.firesReady = false;
    const player = new SwingPlayer();
    const connecting = player.connect(() => {});
    const result = expect(connecting).rejects.toThrow(/Timed out waiting for the Spotify player/);
    await vi.advanceTimersByTimeAsync(20_000);
    await result;
  });
});

describe('SwingPlayer state and controls', () => {
  it('reports nothing playing before the first state', async () => {
    const { player } = await connectedSdk();
    expect(player.info()).toEqual({ paused: true, position: 0, duration: 0, ended: false, coverUrl: null });
  });

  it('advances the position between state events while playing, up to the track length', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(NEW));
    sdk.state(richState(NEW, { position: 10_000, cover: 'cover.jpg' }));
    await vi.advanceTimersByTimeAsync(2000);
    expect(player.info()).toMatchObject({ paused: false, position: 12_000, duration: 180_000, ended: false, coverUrl: 'cover.jpg' });
    await vi.advanceTimersByTimeAsync(500_000);
    expect(player.info().position).toBe(180_000);
  });

  it('keeps the position still while paused', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(NEW));
    sdk.state(richState(NEW, { paused: true, position: 5000 }));
    await vi.advanceTimersByTimeAsync(3000);
    expect(player.info()).toMatchObject({ paused: true, position: 5000, ended: false });
  });

  it('counts a relinked track (Spotify swapped in another release) as ours', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(NEW));
    sdk.state(richState('relinked', { linkedFrom: NEW, cover: 'c.jpg' }));
    expect(sdk.pauses).toBe(0);
    expect(player.info()).toMatchObject({ ended: false, coverUrl: 'c.jpg' });
  });

  it('reports the tune as ended once it has moved to the previous tracks', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(NEW));
    sdk.state(richState(NEW, { paused: true, position: 0, previous: [NEW] }));
    expect(player.info().ended).toBe(true);
  });

  it('reports the tune as ended, without its cover, when another track is loaded', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(NEW));
    sdk.state(richState('other', { paused: true, cover: 'spoiler.jpg' }));
    expect(player.info()).toMatchObject({ ended: true, coverUrl: null });
  });

  it('notifies listeners of every state change', async () => {
    const { player, sdk } = await connectedSdk();
    const seen: boolean[] = [];
    player.onChange((i) => seen.push(i.paused));
    sdk.state(richState(OLD, { paused: true }));
    sdk.state(richState(OLD));
    expect(seen).toEqual([true, false]);
  });

  it('asks the SDK for the state again on resync, keeping the last one when the tab is no longer active', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(NEW));
    sdk.current = richState(NEW, { paused: true, position: 42_000 });
    await player.resync();
    expect(player.info()).toMatchObject({ paused: true, position: 42_000 });
    sdk.current = null;
    await player.resync();
    expect(player.info()).toMatchObject({ paused: true, position: 42_000 });
  });

  it('connects afresh when the SDK does not reconnect by itself within 4 seconds', async () => {
    const { player, sdk } = await connectedSdk();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    sdkPlaysRequests(sdk, () => 'device-2');
    sdk.emit('not_ready', { device_id: 'device-1' });
    expect(await settle(player.play(NEW))).toBe(true);
    expect(sdk.disconnects).toBe(1);
    expect(sdk.connects).toBe(2);
  });

  it('reports an expired session when the SDK cannot get a token', async () => {
    const errors: string[] = [];
    const player = new SwingPlayer();
    await settle(player.connect((m) => errors.push(m)));
    vi.mocked(getAccessToken).mockRejectedValueOnce(new Error('Not logged in'));
    const cb = vi.fn();
    FakeSdkPlayer.last.options.getOAuthToken(cb);
    await vi.advanceTimersByTimeAsync(0);
    expect(cb).not.toHaveBeenCalled();
    expect(errors).toEqual(['Spotify session expired: Not logged in']);
  });

  it('reports nothing playing when the SDK sends an empty state', async () => {
    const { player, sdk } = await connectedSdk();
    const seen = vi.fn();
    player.onChange(seen);
    sdk.state(richState(OLD));
    sdk.state(null);
    expect(seen).toHaveBeenCalledTimes(2);
    expect(player.info()).toEqual({ paused: true, position: 0, duration: 0, ended: false, coverUrl: null });
  });

  it('reports the tune as ended when a relinked copy of it has moved to the previous tracks', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(NEW));
    sdk.state(richState(NEW, { paused: true, position: 0, previous: ['relinked'], previousLinkedFrom: NEW }));
    expect(player.info().ended).toBe(true);
  });

  it('keeps going when pausing a stray track fails', async () => {
    const { player, sdk } = await connectedSdk();
    sdkPlaysRequests(sdk);
    await settle(player.play(OLD));
    const pause = vi.spyOn(sdk, 'pause').mockRejectedValue(new Error('gone'));
    // The next tune doesn't start, so the last one is paused in play()'s cleanup.
    respond = () => new Response(null, { status: 204 });
    expect(await settle(player.play(NEW))).toBe(false);
    // Autoplay starting after our tune is paused too.
    sdk.state(richState('autoplay'));
    await vi.advanceTimersByTimeAsync(0);
    expect(pause).toHaveBeenCalledTimes(2);
    expect(player.info().paused).toBe(true);
  });

  it('copes with "ready" arriving before connect() returns when reconnecting', async () => {
    const { player, sdk } = await connectedSdk();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    sdkPlaysRequests(sdk, () => 'device-2');
    FakeSdkPlayer.readyAtOnce = true;
    expect(await settle(player.play(NEW))).toBe(true);
    expect(sdk.disconnects).toBe(1);
  });

  it('still plays when the browser refuses to activate audio after reconnecting', async () => {
    const { player, sdk } = await connectedSdk();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    sdkPlaysRequests(sdk, () => 'device-2');
    vi.spyOn(sdk, 'activateElement').mockResolvedValueOnce().mockRejectedValueOnce(new Error('no gesture'));
    expect(await settle(player.play(NEW))).toBe(true);
    expect(sdk.disconnects).toBe(1);
  });

  it('does nothing on resync before connecting', async () => {
    await expect(new SwingPlayer().resync()).resolves.toBeUndefined();
  });

  it('passes play/pause, seek, volume and pause to the SDK', async () => {
    const { player, sdk } = await connectedSdk();
    await player.togglePlay();
    await player.seek(30_000);
    await player.setVolume(0.25);
    await player.pause();
    expect(sdk.toggles).toBe(1);
    expect(sdk.seeks).toEqual([30_000]);
    expect(sdk.volumes).toEqual([0.25]);
    expect(player.volume).toBe(0.25);
    expect(sdk.pauses).toBe(1);
  });

  it('fails loudly when Spotify refuses playback for the account', async () => {
    const { player } = await connectedSdk();
    respond = () => new Response(null, { status: 403 });
    await expect(settle(player.play(NEW))).rejects.toThrow('Spotify refused playback (Premium account required).');
  });

  it('gives up on a request Spotify rejects for another reason', async () => {
    const { player } = await connectedSdk();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    respond = () => new Response('boom', { status: 500 });
    expect(await settle(player.play(NEW))).toBe(false);
    expect(playCalls()).toHaveLength(1);
    expect(warn).toHaveBeenCalledWith('Play request failed', 500, 'boom');
  });

  it('gives up after reconnecting once when Spotify still cannot find the player', async () => {
    const { player, sdk } = await connectedSdk();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    respond = () => new Response(null, { status: 404 });
    expect(await settle(player.play(NEW))).toBe(false);
    expect(sdk.disconnects).toBe(1);
    expect(playCalls()).toHaveLength(6); // three tries on each connection
  });
});

describe('OS media controls', () => {
  let session: { metadata: unknown; setActionHandler: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    session = { metadata: null, setActionHandler: vi.fn() };
    Object.defineProperty(navigator, 'mediaSession', { value: session, configurable: true });
    vi.stubGlobal(
      'MediaMetadata',
      class {
        constructor(readonly init: MediaMetadataInit) {}
      },
    );
  });

  afterEach(() => {
    delete (navigator as { mediaSession?: unknown }).mediaSession;
    delete mediaActions.next;
    delete mediaActions.previous;
  });

  it('hide the track name and send next / previous to Swingster on every state change', async () => {
    const { sdk } = await connectedSdk();
    const next = vi.fn();
    mediaActions.next = next;
    sdk.state(richState(OLD));
    expect((session.metadata as { init: MediaMetadataInit }).init).toEqual({ title: 'Mystery tune', artist: 'Swingster', album: '?' });
    const handlers = Object.fromEntries(session.setActionHandler.mock.calls);
    handlers.nexttrack();
    expect(next).toHaveBeenCalled();
    // No previous action set: Spotify's own is cleared rather than left in place.
    expect(handlers.previoustrack).toBeNull();
  });

  it('survive browsers that reject the metadata or an action', async () => {
    const { sdk, player } = await connectedSdk();
    vi.stubGlobal(
      'MediaMetadata',
      class {
        constructor() {
          throw new TypeError('unsupported');
        }
      },
    );
    session.setActionHandler.mockImplementation(() => {
      throw new TypeError('unsupported action');
    });
    const seen = vi.fn();
    player.onChange(seen);
    expect(() => sdk.state(richState(OLD))).not.toThrow();
    expect(seen).toHaveBeenCalled();
  });
});

describe('hasWidevine', () => {
  afterEach(() => {
    delete (navigator as { requestMediaKeySystemAccess?: unknown }).requestMediaKeySystemAccess;
  });

  const stubKeySystem = (fn: () => Promise<unknown>) =>
    Object.defineProperty(navigator, 'requestMediaKeySystemAccess', { value: vi.fn(fn), configurable: true });

  it('is false where the browser has no EME at all', async () => {
    expect(await hasWidevine()).toBe(false);
  });

  it('is true when the browser grants Widevine', async () => {
    stubKeySystem(async () => ({}));
    expect(await hasWidevine()).toBe(true);
    expect(navigator.requestMediaKeySystemAccess).toHaveBeenCalledWith('com.widevine.alpha', expect.any(Array));
  });

  it('is false when the browser refuses Widevine', async () => {
    stubKeySystem(async () => {
      throw new DOMException('unsupported', 'NotSupportedError');
    });
    expect(await hasWidevine()).toBe(false);
  });
});

describe('loading the Web Playback SDK', () => {
  it('fails when the SDK script cannot load', async () => {
    vi.resetModules();
    const fresh = await import('./player');
    vi.mocked(document.head.appendChild).mockImplementation((node) => {
      setTimeout(() => (node as HTMLScriptElement).onerror?.(new Event('error')));
      return node;
    });
    await expect(settle(new fresh.SwingPlayer().connect(() => {}))).rejects.toThrow('Could not load the Spotify Web Playback SDK.');
  });
});

// ---------- Spotify Connect: devices, controls and state ----------

describe('listDevices', () => {
  it('lists the devices Swingster can control', async () => {
    respond = () =>
      json({
        devices: [
          { id: 'a', name: 'Phone', type: 'Smartphone', is_active: true, is_restricted: false, supports_volume: false, volume_percent: null },
          { id: null, name: 'Ghost', type: 'Speaker', is_active: false, is_restricted: false, supports_volume: true, volume_percent: 10 },
          { id: 'c', name: 'Car', type: 'Automobile', is_active: false, is_restricted: true, supports_volume: true, volume_percent: 10 },
        ],
      });
    expect((await listDevices()).map((d) => d.name)).toEqual(['Phone']);
    expect(calls[0]).toMatchObject({ method: 'GET', path: '/me/player/devices' });
  });

  it('asks to log in again when Spotify refuses the list', async () => {
    respond = () => new Response(null, { status: 403 });
    await expect(listDevices()).rejects.toThrow('Spotify refused the device list. Log out and connect Spotify again.');
    respond = () => new Response(null, { status: 401 });
    await expect(listDevices()).rejects.toThrow(/Log out and connect Spotify again/);
  });

  it('reports other failures with the status', async () => {
    respond = () => new Response(null, { status: 500 });
    await expect(listDevices()).rejects.toThrow('Could not load your Spotify devices (500).');
  });
});

describe('RemotePlayer controls and state', () => {
  /** What Spotify reports for GET /me/player; null answers 204 (nothing playing anywhere). */
  let now: Record<string, unknown> | null;
  /** Status for the next commands (play, pause, seek, volume). */
  let commandStatus: number;

  const device = { id: 'phone', name: 'iPhone', type: 'Smartphone', is_active: true, supports_volume: true, volume_percent: 40 };

  beforeEach(() => {
    now = {
      is_playing: true,
      progress_ms: 10_000,
      item: { id: NEW, duration_ms: 180_000, album: { images: [{ url: 'cover.jpg' }] } },
      device: { id: 'phone', volume_percent: 40 },
    };
    commandStatus = 204;
    respond = (call) => {
      if (call.method === 'GET' && call.path.startsWith('/me/player?')) return now ? json(now) : new Response(null, { status: 204 });
      return new Response(null, { status: commandStatus });
    };
  });

  const gets = () => calls.filter((c) => c.method === 'GET').length;

  async function playing(): Promise<RemotePlayer> {
    const player = new RemotePlayer();
    await player.connect();
    player.useDevice(device);
    await vi.advanceTimersByTimeAsync(0);
    return player;
  }

  it('takes the device’s name and volume, and starts following it at once', async () => {
    const player = await playing();
    expect(player).toMatchObject({ deviceId: 'phone', deviceName: 'iPhone', supportsVolume: true, volume: 0.4 });
    expect(gets()).toBe(1);
    expect(calls[0].path).toBe('/me/player?market=from_token');
  });

  it('marks a device without a settable volume', () => {
    const player = new RemotePlayer();
    player.useDevice({ ...device, volume_percent: null });
    expect(player.supportsVolume).toBe(false);
    expect(player.volume).toBe(0.8);
    player.useDevice({ ...device, supports_volume: false });
    expect(player.supportsVolume).toBe(false);
  });

  it('polls every second while playing and every three seconds while paused', async () => {
    await playing();
    await vi.advanceTimersByTimeAsync(3000);
    expect(gets()).toBe(4);
    now!.is_playing = false;
    await vi.advanceTimersByTimeAsync(1000); // this poll sees the pause
    const before = gets();
    await vi.advanceTimersByTimeAsync(2900);
    expect(gets()).toBe(before);
    await vi.advanceTimersByTimeAsync(100);
    expect(gets()).toBe(before + 1);
  });

  it('does not poll while the tab is hidden', async () => {
    await playing();
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    try {
      const before = gets();
      await vi.advanceTimersByTimeAsync(10_000);
      expect(gets()).toBe(before);
    } finally {
      delete (document as { hidden?: boolean }).hidden;
    }
  });

  it('tells listeners about every poll', async () => {
    const player = new RemotePlayer();
    const seen = vi.fn();
    player.onChange(seen);
    player.useDevice(device);
    await vi.advanceTimersByTimeAsync(0);
    expect(seen).toHaveBeenCalledWith(expect.objectContaining({ paused: false, duration: 180_000 }));
  });

  it('polls every three seconds after a resync while paused', async () => {
    const player = await playing();
    now!.is_playing = false;
    await player.resync();
    const before = gets();
    await vi.advanceTimersByTimeAsync(2900);
    expect(gets()).toBe(before);
    await vi.advanceTimersByTimeAsync(100);
    expect(gets()).toBe(before + 1);
  });

  it('copes with a playback state that has no track or device', async () => {
    const player = await playing();
    now = { is_playing: false, item: null, device: null };
    await vi.advanceTimersByTimeAsync(1000);
    expect(player.info()).toEqual({ paused: true, position: 0, duration: 0, ended: false, coverUrl: null });
  });

  it('keeps polling when Spotify cannot be reached', async () => {
    const player = await playing();
    const working = respond;
    respond = () => {
      throw new TypeError('offline');
    };
    await vi.advanceTimersByTimeAsync(1000);
    expect(player.info().paused).toBe(false);
    respond = working;
    now!.is_playing = false;
    await vi.advanceTimersByTimeAsync(1000);
    expect(player.info().paused).toBe(true);
  });

  it('follows the volume set on the device', async () => {
    const player = await playing();
    now!.device = { id: 'phone', volume_percent: 70 };
    await vi.advanceTimersByTimeAsync(1000);
    expect(player.volume).toBe(0.7);
  });

  it('shows the cover and position of our tune, extrapolated between polls', async () => {
    const player = await settlePlay();
    await vi.advanceTimersByTimeAsync(500);
    const info = player.info();
    expect(info).toMatchObject({ paused: false, duration: 180_000, ended: false, coverUrl: 'cover.jpg' });
    expect(info.position).toBeGreaterThan(10_000);
  });

  it('hides the cover of a tune that is not ours and calls ours ended', async () => {
    const player = await settlePlay();
    now = { ...now!, is_playing: false, item: { id: 'other', duration_ms: 1000, album: { images: [{ url: 'spoiler.jpg' }] } } };
    await vi.advanceTimersByTimeAsync(1000);
    expect(player.info()).toMatchObject({ ended: true, coverUrl: null });
  });

  it('calls our tune ended when it stops near its end', async () => {
    const player = await settlePlay();
    now = { ...now!, is_playing: false, progress_ms: 179_000 };
    await vi.advanceTimersByTimeAsync(1000);
    expect(player.info()).toMatchObject({ paused: true, ended: true });
  });

  it('forgets the state when nothing plays anywhere', async () => {
    const player = await playing();
    now = null;
    await vi.advanceTimersByTimeAsync(1000);
    expect(player.info()).toEqual({ paused: true, position: 0, duration: 0, ended: false, coverUrl: null });
  });

  it('keeps the last state when Spotify answers with an error', async () => {
    const player = await playing();
    const before = player.info();
    respond = () => new Response(null, { status: 500 });
    await vi.advanceTimersByTimeAsync(1000);
    expect(player.info().duration).toBe(before.duration);
  });

  it('resyncs only once a device is chosen', async () => {
    const player = new RemotePlayer();
    await player.resync();
    expect(calls).toHaveLength(0);
    player.useDevice(device);
    await player.resync();
    expect(gets()).toBeGreaterThanOrEqual(1);
  });

  it('pauses and resumes with the play/pause button, updating at once', async () => {
    const player = await playing();
    await player.togglePlay();
    expect(calls.at(-1)).toMatchObject({ method: 'PUT', path: '/me/player/pause?device_id=phone' });
    expect(player.info().paused).toBe(true);
    await player.togglePlay();
    expect(calls.at(-1)).toMatchObject({ method: 'PUT', path: '/me/player/play?device_id=phone', body: undefined });
    expect(player.info().paused).toBe(false);
  });

  it('keeps the state when the device refuses play/pause', async () => {
    const player = await playing();
    commandStatus = 500;
    await player.togglePlay();
    expect(player.info().paused).toBe(false);
  });

  it('treats a toggle before any state as play', async () => {
    const player = new RemotePlayer();
    player.deviceId = 'phone';
    await player.togglePlay();
    expect(calls.at(-1)!.path).toBe('/me/player/play?device_id=phone');
  });

  it('seeks to a whole millisecond', async () => {
    const player = await playing();
    await player.seek(61_234.6);
    expect(calls.at(-1)).toMatchObject({ method: 'PUT', path: '/me/player/seek?position_ms=61235&device_id=phone' });
    expect(player.info().position).toBe(61_235);
  });

  it('sends only the volume where a dragged slider settles', async () => {
    const player = await playing();
    const before = calls.length;
    await player.setVolume(0.1);
    await player.setVolume(0.2);
    await player.setVolume(0.33);
    expect(player.volume).toBe(0.33);
    await vi.advanceTimersByTimeAsync(250);
    const volumeCalls = calls.slice(before).filter((c) => c.path.startsWith('/me/player/volume'));
    expect(volumeCalls.map((c) => c.path)).toEqual(['/me/player/volume?volume_percent=33&device_id=phone']);
  });

  it('pauses only when something of ours is playing', async () => {
    const idle = new RemotePlayer();
    await idle.pause();
    expect(calls).toHaveLength(0);

    const player = await playing();
    await player.pause();
    expect(calls.at(-1)!.path).toBe('/me/player/pause?device_id=phone');
    expect(player.info().paused).toBe(true);
    const before = calls.length;
    await player.pause();
    expect(calls).toHaveLength(before);
  });

  it('keeps the position when the device refuses a seek, and the state when it refuses a pause', async () => {
    const player = await playing();
    commandStatus = 500;
    await player.seek(90_000);
    expect(player.info().position).toBeLessThan(90_000);
    await player.pause();
    expect(player.info().paused).toBe(false);
  });

  it('ignores a volume change the device can no longer take', async () => {
    const player = await playing();
    commandStatus = 404;
    await player.setVolume(0.5);
    await vi.advanceTimersByTimeAsync(250);
    expect(calls.at(-1)!.path).toBe('/me/player/volume?volume_percent=50&device_id=phone');
  });

  it('stops a stray track even when the device does not answer the pause', async () => {
    const player = await playing();
    await settle(player.play(NEW));
    commandStatus = 404;
    now = { ...now!, item: { id: 'autoplay', duration_ms: 1000, album: { images: [] } } };
    await vi.advanceTimersByTimeAsync(1000);
    expect(calls.at(-1)!.path).toBe('/me/player/pause?device_id=phone');
    expect(player.info().paused).toBe(true);
  });

  it('keeps waiting for the track when a check on the device fails', async () => {
    const player = new RemotePlayer();
    player.deviceId = 'phone';
    let checks = 0;
    respond = (call) => {
      if (call.method !== 'GET') return new Response(null, { status: 204 });
      if (++checks === 1) throw new TypeError('offline');
      return json({ ...now!, item: { id: NEW, duration_ms: 180_000, album: { images: [] } } });
    };
    expect(await settle(player.play(NEW))).toBe(true);
    expect(checks).toBeGreaterThan(1);
  });

  it('says the device is gone when Spotify cannot reach it', async () => {
    const player = await playing();
    commandStatus = 404;
    const err = await player.togglePlay().catch((e) => e);
    expect(err).toBeInstanceOf(DeviceGoneError);
    expect(err.message).toMatch(/Spotify can’t reach “iPhone”/);
  });

  it('retries a play request once when Spotify is briefly unavailable', async () => {
    const player = new RemotePlayer();
    player.deviceId = 'phone';
    let first = true;
    respond = (call) => {
      if (call.path.startsWith('/me/player/play')) {
        const status = first ? 503 : 204;
        first = false;
        return new Response(null, { status });
      }
      return json({ ...now!, item: { id: NEW, duration_ms: 180_000, album: { images: [] } } });
    };
    expect(await settle(player.play(NEW))).toBe(true);
    expect(playCalls()).toHaveLength(2);
  });

  it('gives up when the device refuses the track', async () => {
    const player = new RemotePlayer();
    player.deviceId = 'phone';
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    respond = () => new Response('restricted', { status: 403 });
    expect(await settle(player.play(NEW))).toBe(false);
    expect(warn).toHaveBeenCalledWith('Play request refused', 403, 'restricted');
  });

  it('gives up when the resent request fails too', async () => {
    const player = new RemotePlayer();
    player.deviceId = 'phone';
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    let plays = 0;
    respond = (call) => {
      if (call.path.startsWith('/me/player/play')) return new Response(null, { status: ++plays === 1 ? 204 : 500 });
      return json({ ...now!, is_playing: false, item: { id: OLD, duration_ms: 1, album: { images: [] } } });
    };
    expect(await settle(player.play(NEW))).toBe(false);
    expect(plays).toBe(2);
  });

  it('gives up after twelve seconds when the track never starts', async () => {
    const player = new RemotePlayer();
    player.deviceId = 'phone';
    respond = (call) => {
      if (call.path.startsWith('/me/player') && call.method === 'GET') return json({ ...now!, is_playing: false, item: { id: OLD, duration_ms: 1, album: { images: [] } } });
      return new Response(null, { status: 204 });
    };
    expect(await settle(player.play(NEW))).toBe(false);
    expect(playCalls()).toHaveLength(2);
  });

  async function settlePlay(): Promise<RemotePlayer> {
    const player = await playing();
    expect(await settle(player.play(NEW))).toBe(true);
    return player;
  }
});
