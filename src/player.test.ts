// @vitest-environment jsdom
// Tests for what happens when the player switches tunes: the last tune must never play on under a new one,
// and a player Spotify lost (a phone browser froze the tab, iOS put the Spotify app to sleep) gets the
// new tune anyway. The Spotify Web Playback SDK and Web API are replaced by fakes.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RemotePlayer, SwingPlayer } from './player';

vi.mock('./auth', () => ({ getAccessToken: async () => 'token' }));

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
  handlers: Record<string, Handler[]> = {};
  connects = 0;
  disconnects = 0;
  pauses = 0;
  /** What getCurrentState() answers: null when this player isn't Spotify's active device. */
  current: Spotify.PlaybackState | null = null;

  constructor() {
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
    setTimeout(() => this.emit('ready', { device_id: id }), 10);
    return true;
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
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
  calls = [];
  respond = () => new Response(null, { status: 204 });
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
