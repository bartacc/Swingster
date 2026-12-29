// @vitest-environment jsdom
// The game's screens, driven the way a player drives them: boot, login and device choice, the filters on the
// start screen, playing and revealing tunes, the "More about" drawer, keyboard shortcuts and the cover colours.
// Spotify (auth and both players) is replaced by fakes, and the catalog by the fixture in src/test/fixtures.ts.
// main.ts runs its boot() when imported, so every test imports a fresh copy.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Song } from './catalog';
import type { Device, PlaybackInfo } from './player';

const h = vi.hoisted(() => {
  class FakePlayer {
    remote = false;
    supportsVolume = true;
    volume = 0.8;
    listeners: ((i: PlaybackInfo) => void)[] = [];
    state: PlaybackInfo = { paused: false, position: 0, duration: 180_000, ended: false, coverUrl: null };
    /** What the next play() calls answer, in order; true once the queue is empty. */
    playResults: (boolean | Error)[] = [];
    /** What connect() and pause() throw, if anything. */
    static connectError: Error | null = null;
    static pauseError: Error | null = null;
    connect = vi.fn(async (_onError: (msg: string) => void) => {
      const { connectError } = this.constructor as typeof FakePlayer;
      if (connectError) throw connectError;
    });
    play = vi.fn(async (_id: string) => {
      const r = this.playResults.length ? this.playResults.shift()! : true;
      if (r instanceof Error) throw r;
      return r;
    });
    togglePlay = vi.fn(async () => {});
    seek = vi.fn(async (_ms: number) => {});
    setVolume = vi.fn(async (_v: number) => {});
    pause = vi.fn(async () => {
      const { pauseError } = this.constructor as typeof FakePlayer;
      if (pauseError) throw pauseError;
    });
    resync = vi.fn(async () => {});
    onChange(fn: (i: PlaybackInfo) => void): void {
      this.listeners.push(fn);
    }
    info(): PlaybackInfo {
      return { ...this.state };
    }
    /** Changes the playback state and tells the game, as the real players do. */
    emit(p: Partial<PlaybackInfo>): void {
      Object.assign(this.state, p);
      this.listeners.forEach((l) => l(this.info()));
    }
  }
  class FakeSwing extends FakePlayer {
    static last: FakeSwing;
    constructor() {
      super();
      FakeSwing.last = this;
    }
  }
  class FakeRemote extends FakePlayer {
    static last: FakeRemote;
    remote = true;
    deviceId = '';
    deviceName = '';
    useDevice = vi.fn((d: { id: string; name: string }) => {
      this.deviceId = d.id;
      this.deviceName = d.name;
    });
    constructor() {
      super();
      FakeRemote.last = this;
    }
  }
  class DeviceGoneError extends Error {}
  return {
    FakeSwing,
    FakeRemote,
    DeviceGoneError,
    auth: {
      clientId: true,
      builtIn: true,
      custom: '',
      callbackError: null as string | null,
      loggedIn: true,
      scopes: ['user-read-playback-state'],
      login: vi.fn(),
      logout: vi.fn(),
      setCustomClientId: vi.fn(),
    },
    widevine: true,
    devices: [] as Device[] | Error,
    mediaActions: {} as { next?: () => void; previous?: () => void },
    extractPalette: vi.fn(),
    fetchCover: vi.fn(),
  };
});

vi.mock('./auth', () => ({
  hasClientId: () => h.auth.clientId,
  hasBuiltInClientId: () => h.auth.builtIn,
  getCustomClientId: () => h.auth.custom,
  appSource: () => (h.auth.custom ? 'custom' : h.auth.builtIn ? 'built-in' : 'none'),
  isValidClientId: (id: string) => /^[0-9a-f]{32}$/i.test(id.trim()),
  redirectUri: () => 'http://localhost:3000/',
  setCustomClientId: h.auth.setCustomClientId,
  handleCallback: async () => h.auth.callbackError,
  isLoggedIn: () => h.auth.loggedIn,
  hasScope: (s: string) => h.auth.scopes.includes(s),
  login: h.auth.login,
  logout: h.auth.logout,
}));

vi.mock('./player', () => ({
  SwingPlayer: h.FakeSwing,
  RemotePlayer: h.FakeRemote,
  DeviceGoneError: h.DeviceGoneError,
  hasWidevine: async () => h.widevine,
  listDevices: async () => {
    if (h.devices instanceof Error) throw h.devices;
    return h.devices.map((d) => ({ ...d }));
  },
  mediaActions: h.mediaActions,
}));

vi.mock('./theme', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./theme')>()),
  extractPalette: h.extractPalette,
  fetchCover: h.fetchCover,
}));

// Set before each test (not with vi.mock) so a test can swap in another catalog.
const useCatalog = (change: (songs: Song[]) => void = () => {}) =>
  vi.doMock('./data/songs.ts', async () => {
    const songs = (await import('./test/fixtures.ts')).fixtureSongs();
    change(songs);
    return { songs };
  });

const PALETTE = { dominant: '#102030', vibrant: '#ff3366', vibrant2: '#33ccff', dark: '#050505', light: '#f0f0f0', mono: false };
const SLEEVE_BG = '#2a2420';
/** Follows a Spotify refusal while the shared app is in use. */
const OWN_APP_HINT = ' Not one of the shared app’s five listeners? Use your own Spotify app';

const device = (id: string, name: string, type = 'Speaker', is_active = false): Device => ({
  id,
  name,
  type,
  is_active,
  supports_volume: true,
  volume_percent: 50,
});

// ---------- helpers ----------

const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel);
const text = (sel = 'body') => ($(sel)?.textContent ?? '').replace(/\s+/g, ' ').trim();
const cssVar = (name: string) => document.documentElement.style.getPropertyValue(name);

async function flush(): Promise<void> {
  for (let i = 0; i < 10; i++) await vi.advanceTimersByTimeAsync(0);
}

async function click(sel: string): Promise<void> {
  const el = $(sel);
  if (!el) throw new Error(`Nothing matches ${sel}`);
  el.click();
  await flush();
}

async function key(k: string, init: KeyboardEventInit = {}, target: EventTarget = document): Promise<KeyboardEvent> {
  const e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(e);
  await flush();
  return e;
}

/** Loads main.ts at the given URL, which boots the app. */
async function boot(search = ''): Promise<void> {
  history.replaceState({}, '', `/${search}`);
  await import('./main');
  await flush();
}

/** Boots logged in, playing in the browser, and starts the first tune. */
async function startPlaying(): Promise<InstanceType<typeof h.FakeSwing>> {
  await boot();
  await click('#start');
  return h.FakeSwing.last;
}

describe('explore link', () => {
  const link = () => document.querySelector<HTMLAnchorElement>('.explore-link a')?.getAttribute('href');

  it('is on the start screen', async () => {
    await boot();
    expect(link()).toBe('/explore/');
  });

  it('is on the login screen, as the explore page needs no login', async () => {
    h.auth.loggedIn = false;
    await boot();
    expect(link()).toBe('/explore/');
  });
});

// main.ts adds listeners to the document; each test's copy must not hear the next test's events.
const added: [string, EventListenerOrEventListenerObject][] = [];
const addListener = document.addEventListener.bind(document);

beforeEach(() => {
  vi.resetModules();
  useCatalog();
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'requestAnimationFrame'] });
  vi.spyOn(document, 'addEventListener').mockImplementation((type: string, fn: EventListenerOrEventListenerObject, o?: boolean | AddEventListenerOptions) => {
    added.push([type, fn]);
    addListener(type, fn, o);
  });
  vi.spyOn(Math, 'random').mockReturnValue(0);
  vi.stubGlobal('scrollTo', vi.fn());
  vi.stubGlobal('confirm', vi.fn(() => true));
  document.querySelectorAll('.modal-wrap').forEach((m) => m.remove());
  document.body.innerHTML = '<div id="app"></div>';
  document.documentElement.removeAttribute('style');
  document.documentElement.className = '';
  localStorage.clear();
  sessionStorage.clear();
  Object.assign(h.auth, { clientId: true, builtIn: true, custom: '', callbackError: null, loggedIn: true, scopes: ['user-read-playback-state'] });
  h.auth.login.mockReset();
  h.auth.setCustomClientId.mockReset();
  h.auth.logout.mockReset();
  h.widevine = true;
  h.FakeSwing.connectError = null;
  h.FakeSwing.pauseError = null;
  h.FakeRemote.pauseError = null;
  h.devices = [];
  delete h.mediaActions.next;
  delete h.mediaActions.previous;
  h.extractPalette.mockReset().mockResolvedValue(PALETTE);
  h.fetchCover.mockReset().mockResolvedValue('preview-cover.jpg');
});

afterEach(() => {
  for (const [type, fn] of added.splice(0)) document.removeEventListener(type, fn);
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

// ---------- boot ----------

describe('boot', () => {
  it('asks for your own Spotify app when the build has no Spotify Client ID', async () => {
    Object.assign(h.auth, { clientId: false, builtIn: false });
    await boot();
    expect(document.title).toBe('Swingster');
    expect(text('h1')).toBe('Almost ready');
    expect($('#app-change')).toBeNull();
    await click('#own-app');
    expect(text('h1')).toBe('Your own Spotify app');
    expect(text('.guide')).toContain('http://localhost:3000/');
    expect($<HTMLAnchorElement>('a[href="https://developer.spotify.com/documentation/web-api/concepts/apps"]')).not.toBeNull();
    // Nothing to go back to.
    expect($('#app-back')).toBeNull();
    expect($('#use-built-in')).toBeNull();
  });

  it('shows a failed login and reloads on Try again', async () => {
    h.auth.callbackError = 'Spotify login was cancelled or failed: access_denied';
    await boot();
    expect(text('h1')).toBe('Hmm.');
    expect(text('.error')).toBe('Spotify login was cancelled or failed: access_denied' + OWN_APP_HINT);
    const reload = vi.fn();
    vi.stubGlobal('location', { ...location, reload });
    await click('#retry');
    expect(reload).toHaveBeenCalled();
  });

  it('asks a logged-out visitor to connect Spotify, with the catalog size', async () => {
    h.auth.loggedIn = false;
    await boot();
    expect(text('h1')).toBe('Name that standard.');
    expect(text('.fine')).toBe('Requires Spotify Premium. 4 standards · 5 recordings.');
    await click('#login');
    expect(h.auth.login).toHaveBeenCalled();
  });

  it('connects the in-browser player and opens the start screen', async () => {
    await boot();
    expect(h.FakeSwing.last.connect).toHaveBeenCalled();
    expect(text('h1')).toBe('Ready when you are.');
  });

  it('shows a player that fails to connect', async () => {
    h.FakeSwing.connectError = new Error('Timed out waiting for the Spotify player to become ready.');
    await boot();
    expect(text('h1')).toBe('Hmm.');
    expect(text('.error')).toBe('Timed out waiting for the Spotify player to become ready.');
  });

  it('shows errors the player reports later', async () => {
    await boot();
    const onError = h.FakeSwing.last.connect.mock.calls[0][0];
    onError('Spotify Premium is required for in-browser playback.');
    expect(text('#error')).toBe('Spotify Premium is required for in-browser playback.' + OWN_APP_HINT);
    expect($('#error')!.hidden).toBe(false);
  });

  it('asks to log in again for remote mode when the login predates the device permission', async () => {
    h.widevine = false;
    h.auth.scopes = [];
    await boot();
    expect(text('.panel')).toContain('Connect Spotify once more to let it see your devices.');
  });

  it('plays through a Spotify device where the browser has no Widevine', async () => {
    h.widevine = false;
    h.devices = [device('spk', 'Kitchen speaker'), device('ph', 'iPhone', 'Smartphone', true), device('mac', 'MacBook', 'Computer')];
    await boot();
    expect(text('h1')).toBe('Where should it play?');
    expect(text('.lede')).toContain('This browser can’t play Spotify itself');
    // The active device comes first.
    expect([...document.querySelectorAll('.device')].map((b) => b.textContent)).toEqual(['iPhonephone · active', 'Kitchen speakerspeaker', 'MacBookcomputer']);
    await click('.device[data-i="1"]');
    expect(h.FakeRemote.last.useDevice).toHaveBeenCalledWith(expect.objectContaining({ id: 'spk' }));
    expect(localStorage.getItem('swingster.device')).toBe('spk');
    expect(text('h1')).toBe('Ready when you are.');
    expect(text('#device')).toBe('♪ Kitchen speaker');
  });

  it('chooses the last device again while Spotify still lists it', async () => {
    h.widevine = false;
    localStorage.setItem('swingster.device', 'ph');
    h.devices = [device('spk', 'Kitchen speaker'), device('ph', 'iPhone')];
    await boot();
    expect(h.FakeRemote.last.useDevice).toHaveBeenCalledWith(expect.objectContaining({ id: 'ph' }));
    expect(text('h1')).toBe('Ready when you are.');
  });

  it('can be forced into remote mode with ?remote, and back with ?remote=0', async () => {
    await boot('?remote');
    expect(sessionStorage.getItem('swingster.remote')).toBe('1');
    expect(text('h1')).toBe('Where should it play?');
    expect(text('.lede')).not.toContain('can’t play Spotify itself');

    for (const [type, fn] of added.splice(0)) document.removeEventListener(type, fn);
    vi.resetModules();
    document.body.innerHTML = '<div id="app"></div>';
    await boot('?remote=0');
    expect(sessionStorage.getItem('swingster.remote')).toBe('0');
    expect(text('h1')).toBe('Ready when you are.');
  });
});

describe('device screen', () => {
  beforeEach(() => {
    h.widevine = false;
  });

  it('says when no device is found, and looks again on Refresh', async () => {
    await boot();
    expect(text('#devices')).toContain('No Spotify devices found yet.');
    h.devices = [device('ph', 'iPhone')];
    await click('#refresh');
    expect(text('#devices')).toBe('iPhonespeaker');
  });

  it('shows why the device list failed', async () => {
    h.devices = new Error('Spotify refused the device list. Log out and connect Spotify again.');
    await boot();
    expect(text('#error')).toBe('Spotify refused the device list. Log out and connect Spotify again.' + OWN_APP_HINT);
    expect($('#error')!.hidden).toBe(false);
  });

  it('moves the current tune to a newly chosen device', async () => {
    h.devices = [device('ph', 'iPhone'), device('spk', 'Speaker')];
    await boot();
    await click('.device[data-i="0"]');
    await click('#start');
    const remote = h.FakeRemote.last;
    expect(remote.play).toHaveBeenCalledWith('sp-alpha-basie');
    await click('#device');
    expect(remote.pause).toHaveBeenCalled();
    expect(text('h1')).toBe('Where should it play?');
    await click('.device[data-i="1"]');
    expect(remote.useDevice).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'spk' }));
    expect(remote.play).toHaveBeenCalledTimes(2);
    expect(remote.play).toHaveBeenLastCalledWith('sp-alpha-basie');
    expect(text('h1')).toBe('Name that standard.');
  });

  it('opens even when pausing the last device fails', async () => {
    h.devices = [device('ph', 'iPhone')];
    await boot();
    await click('.device');
    h.FakeRemote.pauseError = new Error('gone');
    await click('#device');
    expect(text('h1')).toBe('Where should it play?');
  });

  it('offers the device screen when the device went to sleep', async () => {
    h.devices = [device('ph', 'iPhone')];
    await boot();
    await click('.device');
    h.FakeRemote.last.playResults = [new h.DeviceGoneError('Spotify can’t reach “iPhone”.')];
    await click('#start');
    expect(text('#error')).toBe('Spotify can’t reach “iPhone”. Choose a device');
    await click('#error-device');
    expect(text('h1')).toBe('Where should it play?');
  });

  it('follows the remote player on a timer', async () => {
    h.devices = [device('ph', 'iPhone')];
    await boot();
    await click('.device');
    await click('#start');
    h.FakeRemote.last.state.position = 65_000;
    await vi.advanceTimersByTimeAsync(500);
    expect(text('#pos')).toBe('1:05');
  });
});

// ---------- start screen ----------

describe('start screen', () => {
  it('lists the genres with tune counts and what is left to hear', async () => {
    await boot();
    expect(text('#left')).toBe('5 recordings of 3 tunes left in this session.');
    const chips = [...document.querySelectorAll('.genre-chip')].map((c) => [c.querySelector('.genre-name')!.textContent, c.querySelector('.genre-count')!.textContent]);
    expect(chips).toEqual([
      ['Early jazz', '1 tune'],
      ['Swing', '2 tunes'],
      ['Bebop', '1 tune'],
      ['Hard bop', '1 tune'],
    ]);
    expect(text('.counter')).toBe('0 / 5 heard');
    expect($<HTMLButtonElement>('#reset-session')!.disabled).toBe(true);
  });

  it('plays live recordings only from a switch, with the counts following it', async () => {
    await boot();
    expect(text('#live-count')).toBe('1 tune');
    const live = $<HTMLInputElement>('#live-only')!;
    expect(live.checked).toBe(false);
    live.checked = true;
    live.dispatchEvent(new Event('change'));
    expect(text('#left')).toBe('1 recording of 1 tune left in this session.');
    expect(localStorage.getItem('swingster.liveOnly')).toBe('1');
    const counts = Object.fromEntries(
      [...document.querySelectorAll('.genre-chip')].map((c) => [c.querySelector('.genre-name')!.textContent, c.querySelector('.genre-count')!.textContent]),
    );
    expect(counts).toEqual({ 'Early jazz': '0 tunes', Swing: '0 tunes', Bebop: '0 tunes', 'Hard bop': '1 tune' });
    // The live count follows the genres.
    const hardBop = $<HTMLInputElement>('.genre-chip input[value="Hard bop"]')!;
    hardBop.checked = false;
    hardBop.dispatchEvent(new Event('change'));
    expect(text('#live-count')).toBe('0 tunes');
    expect($('#live-only')!.closest('.live-switch')!.classList.contains('empty')).toBe(true);
    expect(text('#left')).toBe('No recordings match. Widen the years, turn off live only or pick more genres.');
  });

  it('plays danceable recordings only from a switch, with the counts following it', async () => {
    await boot();
    expect(text('#dance-count')).toBe('3 tunes');
    const dance = $<HTMLInputElement>('#dance-only')!;
    expect(dance.checked).toBe(false);
    dance.checked = true;
    dance.dispatchEvent(new Event('change'));
    expect(text('#left')).toBe('4 recordings of 3 tunes left in this session.');
    expect(localStorage.getItem('swingster.danceableOnly')).toBe('1');
    const counts = Object.fromEntries(
      [...document.querySelectorAll('.genre-chip')].map((c) => [c.querySelector('.genre-name')!.textContent, c.querySelector('.genre-count')!.textContent]),
    );
    expect(counts).toEqual({ 'Early jazz': '1 tune', Swing: '2 tunes', Bebop: '0 tunes', 'Hard bop': '1 tune' });
    // The live count follows the danceable switch, and the danceable count follows the live switch.
    expect(text('#live-count')).toBe('1 tune');
    const live = $<HTMLInputElement>('#live-only')!;
    live.checked = true;
    live.dispatchEvent(new Event('change'));
    expect(text('#dance-count')).toBe('1 tune');
    expect(text('#left')).toBe('1 recording of 1 tune left in this session.');
    const hardBop = $<HTMLInputElement>('.genre-chip input[value="Hard bop"]')!;
    hardBop.checked = false;
    hardBop.dispatchEvent(new Event('change'));
    expect($('#dance-only')!.closest('.live-switch')!.classList.contains('empty')).toBe(true);
    expect(text('#left')).toBe('No recordings match. Widen the years, turn off danceable only, turn off live only or pick more genres.');
  });

  it('plays Christmas recordings only from a switch with a Santa cap, with the counts following it', async () => {
    await boot();
    expect(text('#christmas-count')).toBe('1 tune');
    const xmas = $<HTMLInputElement>('#christmas-only')!;
    expect(xmas.checked).toBe(false);
    expect(xmas.closest('.live-switch')!.querySelector('svg.switch-icon')).not.toBeNull();
    // The other switches have no icon.
    expect($('#live-only')!.closest('.live-switch')!.querySelector('.switch-icon')).toBeNull();
    xmas.checked = true;
    xmas.dispatchEvent(new Event('change'));
    expect(text('#left')).toBe('1 recording of 1 tune left in this session.');
    expect(localStorage.getItem('swingster.christmasOnly')).toBe('1');
    const counts = Object.fromEntries(
      [...document.querySelectorAll('.genre-chip')].map((c) => [c.querySelector('.genre-name')!.textContent, c.querySelector('.genre-count')!.textContent]),
    );
    expect(counts).toEqual({ 'Early jazz': '0 tunes', Swing: '1 tune', Bebop: '0 tunes', 'Hard bop': '0 tunes' });
    // The other switches count within the Christmas filter.
    expect(text('#live-count')).toBe('0 tunes');
    expect(text('#dance-count')).toBe('1 tune');
    const live = $<HTMLInputElement>('#live-only')!;
    live.checked = true;
    live.dispatchEvent(new Event('change'));
    expect(text('#christmas-count')).toBe('0 tunes');
    expect(xmas.closest('.live-switch')!.classList.contains('empty')).toBe(true);
    expect(text('#left')).toBe('No recordings match. Widen the years, turn off live only, turn off Christmas only or pick more genres.');
  });

  it('switches genres on and off, and remembers them', async () => {
    await boot();
    const swing = $<HTMLInputElement>('.genre-chip input[value="Swing"]')!;
    swing.checked = false;
    swing.dispatchEvent(new Event('change'));
    expect(text('#left')).toBe('3 recordings of 3 tunes left in this session.');
    expect(JSON.parse(localStorage.getItem('swingster.excludedGenres')!)).toEqual(['Swing']);

    await click('#genres-none');
    expect(text('#left')).toBe('Pick at least one genre.');
    expect($<HTMLButtonElement>('#start')!.disabled).toBe(true);

    await click('#genres-all');
    expect(text('#left')).toBe('5 recordings of 3 tunes left in this session.');
    expect([...document.querySelectorAll<HTMLInputElement>('.genre-chip input')].every((b) => b.checked)).toBe(true);
  });

  it('narrows the years with the slider, pushing the other thumb along', async () => {
    await boot();
    expect([$<HTMLSelectElement>('#year-from-pick')!.value, $<HTMLSelectElement>('#year-to-pick')!.value]).toEqual(['1926', '1958']);
    expect($<HTMLElement>('#years-all')!.style.visibility).toBe('hidden');
    expect(text('.year-ends')).toBe('1926Any year1958');

    const from = $<HTMLInputElement>('#year-from')!;
    const to = $<HTMLInputElement>('#year-to')!;
    from.value = '1930';
    from.dispatchEvent(new Event('input'));
    expect([$<HTMLSelectElement>('#year-from-pick')!.value, $<HTMLSelectElement>('#year-to-pick')!.value]).toEqual(['1930', '1958']);
    expect(text('#left')).toBe('4 recordings of 2 tunes left in this session.');
    // Genre counts follow the years: Early jazz (1926) is now empty.
    expect($('.genre-chip input[value="Early jazz"]')!.closest('.genre-chip')!.classList.contains('empty')).toBe(true);
    expect($('.genre-chip input[value="Early jazz"]')!.closest('.genre-chip')!.textContent).toContain('0 tunes');

    to.value = '1920';
    to.dispatchEvent(new Event('input'));
    expect([$<HTMLSelectElement>('#year-from-pick')!.value, $<HTMLSelectElement>('#year-to-pick')!.value]).toEqual(['1926', '1926']);
    expect(from.value).toBe('1926');

    to.value = '1945';
    to.dispatchEvent(new Event('input'));
    from.value = '1950';
    from.dispatchEvent(new Event('input'));
    expect([$<HTMLSelectElement>('#year-from-pick')!.value, $<HTMLSelectElement>('#year-to-pick')!.value]).toEqual(['1950', '1950']);
    expect(text('#left')).toBe('No recordings match. Widen the years or pick more genres.');
    expect(from.style.zIndex).toBe('2');

    await click('#years-all');
    expect([$<HTMLSelectElement>('#year-from-pick')!.value, $<HTMLSelectElement>('#year-to-pick')!.value]).toEqual(['1926', '1958']);
    expect($<HTMLElement>('#years-all')!.style.visibility).toBe('hidden');
  });

  it('sets the years exactly with the year pickers, pushing the other end along', async () => {
    await boot();
    const fromPick = $<HTMLSelectElement>('#year-from-pick')!;
    const toPick = $<HTMLSelectElement>('#year-to-pick')!;
    expect([...fromPick.options].map((o) => o.value)).toEqual(Array.from({ length: 33 }, (_, i) => String(1926 + i)));
    fromPick.value = '1936';
    fromPick.dispatchEvent(new Event('change'));
    expect($<HTMLInputElement>('#year-from')!.value).toBe('1936');
    expect(text('#left')).toBe('3 recordings of 2 tunes left in this session.');
    expect($<HTMLElement>('#years-all')!.style.visibility).toBe('');

    toPick.value = '1930';
    toPick.dispatchEvent(new Event('change'));
    expect([fromPick.value, toPick.value]).toEqual(['1930', '1930']);
    expect($<HTMLInputElement>('#year-to')!.value).toBe('1930');
  });

  it('has no year slider when every recording is from the same year', async () => {
    useCatalog((songs) => songs.forEach((song) => song.recordings.forEach((r) => (r.recorded = '1950'))));
    await boot();
    expect($('.years')).toBeNull();
    expect(text('#left')).toBe('5 recordings of 3 tunes left in this session.');
    await click('#genres-none');
    expect(text('#left')).toBe('Pick at least one genre.');
  });

  it('ignores player updates while no tune is on screen', async () => {
    await boot();
    h.FakeSwing.last.emit({ paused: true, position: 1000 });
    expect(text('h1')).toBe('Ready when you are.');
  });

  it('says when everything that matches has been heard', async () => {
    sessionStorage.setItem('swingster.played', JSON.stringify(['alpha-basie', 'alpha-blakey', 'beta-ella', 'beta-goodman', 'gamma-oliver']));
    await boot();
    expect(text('#left')).toBe("You've heard all 5 recordings that match. Widen your filters or reset the session.");
    expect($<HTMLButtonElement>('#start')!.disabled).toBe(true);
    expect($<HTMLButtonElement>('#reset-session')!.disabled).toBe(false);
  });

  it('resets the session after asking in a dialog', async () => {
    sessionStorage.setItem('swingster.played', JSON.stringify(['alpha-basie']));
    await boot();
    await click('#reset-session');
    expect(confirm).not.toHaveBeenCalled();
    expect(text('.modal h2')).toBe('Start a fresh session?');
    expect(text('.modal p')).toBe("You've heard 1 recording this session. Reset, and it can come up again.");
    expect(document.activeElement?.id).toBe('m-cancel');
    await click('#m-cancel');
    expect($('.modal')).toBeNull();
    expect(text('.counter')).toBe('1 / 5 heard');
    await click('#reset-session');
    await click('#m-ok');
    expect($('.modal')).toBeNull();
    expect(h.FakeSwing.last.pause).toHaveBeenCalled();
    expect(text('.counter')).toBe('0 / 5 heard');
    expect(text('h1')).toBe('Ready when you are.');
  });

  it('closes the reset dialog with Escape or a click outside, keeping focus inside while open', async () => {
    sessionStorage.setItem('swingster.played', JSON.stringify(['alpha-basie', 'beta-ella']));
    await boot();
    await click('#reset-session');
    expect(text('.modal p')).toBe("You've heard 2 recordings this session. Reset, and they can come up again.");
    $<HTMLElement>('.modal-wrap')!.click();
    await flush();
    $<HTMLButtonElement>('#reset-session')!.focus();
    await click('#reset-session');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    expect(document.activeElement?.id).toBe('m-ok');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    expect(document.activeElement?.id).toBe('m-cancel');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await flush();
    expect($('.modal')).toBeNull();
    expect(document.activeElement?.id).toBe('reset-session');
    await click('#reset-session');
    $<HTMLElement>('.modal-wrap')!.click();
    await flush();
    expect($('.modal')).toBeNull();
    expect(text('.counter')).toBe('2 / 5 heard');
  });

  it('resets even when pausing fails', async () => {
    sessionStorage.setItem('swingster.played', JSON.stringify(['alpha-basie']));
    await boot();
    h.FakeSwing.pauseError = new Error('gone');
    await click('#reset-session');
    await click('#m-ok');
    expect(text('.counter')).toBe('0 / 5 heard');
  });

  it('does not reset while a tune is starting', async () => {
    await boot();
    let started!: (ok: boolean) => void;
    h.FakeSwing.last.play.mockImplementationOnce(() => new Promise((r) => (started = r)));
    await click('#start');
    await click('#reset-session');
    expect($('.modal')).toBeNull();
    started(true);
    await flush();
  });

  it('logs out, even when pausing fails', async () => {
    await boot();
    h.FakeSwing.pauseError = new Error('gone');
    const reload = vi.fn();
    vi.stubGlobal('location', { ...location, reload });
    await click('#logout');
    expect(h.FakeSwing.last.pause).toHaveBeenCalled();
    expect(h.auth.logout).toHaveBeenCalled();
    expect(reload).toHaveBeenCalled();
  });
});

// ---------- playing ----------

describe('playing a tune', () => {
  it('plays a tune without showing anything about it before Reveal', async () => {
    const player = await startPlaying();
    expect(player.play).toHaveBeenCalledWith('sp-alpha-basie');
    expect(text('h1')).toBe('Name that standard.');
    expect(text()).not.toMatch(/Alpha|Basie|1930|\bSwing\b/);
    expect(text('.counter')).toBe('1 / 5 heard');
    expect(JSON.parse(sessionStorage.getItem('swingster.played')!)).toEqual(['alpha-basie']);
  });

  it('reveals the tune, the band, the date and whether it was the first recording', async () => {
    await startPlaying();
    await click('#reveal');
    expect(text('.eyebrow')).toBe('Swing');
    expect(text('.title')).toBe('Alpha Stomp');
    expect(text('.performer')).toBe('Count Basie and His Orchestra');
    expect(text('.year')).toBe('1930');
    expect(text('.day')).toBe('May 1New York');
    expect(text('.first')).toBe('✓The first recording');
    expect($('.verdict')!.classList.contains('yes')).toBe(true);
  });

  it('reveals with the R key, and goes on with N only once revealed', async () => {
    const player = await startPlaying();
    await key('n');
    expect(player.play).toHaveBeenCalledTimes(1);
    await key('R');
    expect(text('.title')).toBe('Alpha Stomp');
    await key('N');
    expect(player.play).toHaveBeenCalledTimes(2);
    // Another tune than the last, while one is left.
    expect(player.play).toHaveBeenLastCalledWith('sp-beta-ella');
    expect(text('h1')).toBe('Name that standard.');
  });

  it('ignores R once revealed, and N while the next tune is starting', async () => {
    const player = await startPlaying();
    await key('r');
    await key('r');
    expect(text('.title')).toBe('Alpha Stomp');
    let started!: (ok: boolean) => void;
    player.play.mockImplementationOnce(() => new Promise((r) => (started = r)));
    await key('n');
    await key('r');
    await key('n');
    expect(player.play).toHaveBeenCalledTimes(2);
    started(true);
    await flush();
  });

  it('ignores shortcuts typed into a field or with a modifier key', async () => {
    await startPlaying();
    const input = $<HTMLInputElement>('#seek')!;
    await key('r', {}, input);
    await key('r', { ctrlKey: true });
    await key('r', { metaKey: true });
    await key('r', { altKey: true });
    expect($('#reveal')).not.toBeNull();
  });

  it('skips recordings Spotify will not play', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await boot();
    h.FakeSwing.last.playResults = [false, true];
    await click('#start');
    expect(h.FakeSwing.last.play.mock.calls.map((c) => c[0])).toEqual(['sp-alpha-basie', 'sp-alpha-blakey']);
    expect(warn).toHaveBeenCalledWith('Skipping unplayable recording', 'alpha-basie');
    // The refused recording isn't counted as heard, and drops out of this session's total.
    expect(text('.counter')).toBe('1 / 4 heard');
    expect(JSON.parse(sessionStorage.getItem('swingster.unplayable')!)).toEqual(['alpha-basie']);
  });

  it('gives up after five recordings in a row fail', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    await boot();
    h.FakeSwing.last.playResults = [false, false, false, false, false];
    await click('#start');
    expect(h.FakeSwing.last.play).toHaveBeenCalledTimes(5);
    expect(text('#error')).toBe('Spotify could not play several recordings in a row. Check your connection and try again.');
  });

  it('shows a playback error', async () => {
    await boot();
    h.FakeSwing.last.playResults = [new Error('Spotify refused playback (Premium account required).')];
    await click('#start');
    expect(text('#error')).toBe('Spotify refused playback (Premium account required).' + OWN_APP_HINT);
    expect($('#error-device')).toBeNull();
  });

  it('ends with the whole crate, and starts over', async () => {
    const player = await startPlaying();
    for (let i = 0; i < 4; i++) {
      await key('r');
      await key('n');
    }
    expect(player.play).toHaveBeenCalledTimes(5);
    await key('r');
    await key('n');
    expect(text('h1')).toBe("That's the whole crate.");
    expect(text('.lede')).toBe("You've heard all 5 recordings this session.");
    expect($('#genres')).toBeNull();
    await click('#again');
    expect(player.play).toHaveBeenCalledTimes(6);
    expect(text('.counter')).toBe('1 / 5 heard');
  });

  it('offers to change the filters when the crate was filtered', async () => {
    localStorage.setItem('swingster.excludedGenres', JSON.stringify(['Swing', 'Bebop', 'Hard bop']));
    await startPlaying();
    expect(h.FakeSwing.last.play).toHaveBeenCalledWith('sp-gamma-oliver');
    await key('r');
    await key('n');
    expect(text('.lede')).toBe("You've heard all 1 recording that match your filters this session.");
    await click('#genres');
    expect(text('h1')).toBe('Ready when you are.');
  });
});

describe('Not danceable', () => {
  const marked = () => JSON.parse(localStorage.getItem('swingster.notDanceable') ?? '[]');

  it('marks the tune playing, before or after Reveal, and takes it back', async () => {
    localStorage.setItem('swingster.danceableOnly', '1');
    const player = await startPlaying();
    const id = player.play.mock.calls[0][0].replace('sp-', '');
    expect(text('#flop')).toBe('Not danceable D');
    await click('#flop');
    expect(text('#flop')).toBe('✓ Marked not danceable · Undo');
    expect(marked()).toEqual([id]);
    // It plays on, still unrevealed.
    expect($('#reveal')).not.toBeNull();
    expect(player.play).toHaveBeenCalledTimes(1);
    await key('r');
    expect(text('#flop')).toBe('✓ Marked not danceable · Undo');
    await key('d');
    expect(text('#flop')).toBe('Not danceable D');
    expect(marked()).toEqual([]);
    // Not from behind the drawer.
    await key('i');
    await key('d');
    expect(marked()).toEqual([]);
  });

  it('is only offered while playing danceable tunes only', async () => {
    await startPlaying();
    expect($('#flop')).toBeNull();
    await key('d');
    expect(marked()).toEqual([]);
  });

  it('lists the marked recordings on the start screen, to undo or copy', async () => {
    localStorage.setItem('swingster.notDanceable', JSON.stringify(['alpha-basie', 'gamma-oliver']));
    localStorage.setItem('swingster.danceableOnly', '1');
    const writeText = vi.fn(async (_: string) => {});
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    await boot();
    expect(text('#flops summary')).toBe('2 recordings you marked not danceable');
    expect(text('#left')).toBe('2 recordings of 2 tunes left in this session.');
    await click('#copy-flops');
    expect(writeText).toHaveBeenCalledWith(
      'alpha-basie: Alpha Stomp, Count Basie and His Orchestra (1930)\ngamma-oliver: Gamma Shuffle, King Oliver (1926)',
    );
    expect(text('#copy-flops')).toBe('Copied');
    await click('#flops [data-id="alpha-basie"]');
    expect(marked()).toEqual(['gamma-oliver']);
    expect(text('#left')).toBe('3 recordings of 2 tunes left in this session.');
    await click('#flops [data-id="gamma-oliver"]');
    expect($('#flops')!.hidden).toBe(true);
  });

  it('shows the list to copy by hand without clipboard access', async () => {
    localStorage.setItem('swingster.notDanceable', JSON.stringify(['gamma-oliver']));
    vi.stubGlobal('navigator', { ...navigator, clipboard: undefined });
    await boot();
    await click('#copy-flops');
    expect($<HTMLTextAreaElement>('#flops textarea')!.value).toBe('gamma-oliver: Gamma Shuffle, King Oliver (1926)');
  });
});

describe('transport', () => {
  it('shows play/pause, position and length, and follows the player', async () => {
    const player = await startPlaying();
    expect(text('#toggle')).toBe('❚❚');
    expect(text('#dur')).toBe('3:00');
    player.emit({ paused: true, position: 61_500 });
    expect(text('#toggle')).toBe('▶');
    expect(text('#pos')).toBe('1:01');
    expect($<HTMLInputElement>('#seek')!.value).toBe('342');
    expect(cssVar('--spin')).toBe('paused');
    // A timer keeps the position moving between player events.
    player.state.position = 125_000;
    await vi.advanceTimersByTimeAsync(500);
    expect(text('#pos')).toBe('2:05');
  });

  it('sends play/pause, seek and volume to the player', async () => {
    const player = await startPlaying();
    await click('#toggle');
    expect(player.togglePlay).toHaveBeenCalled();
    const seek = $<HTMLInputElement>('#seek')!;
    seek.value = '500';
    seek.dispatchEvent(new Event('change'));
    expect(player.seek).toHaveBeenCalledWith(90_000);
    const vol = $<HTMLInputElement>('#volume')!;
    expect(vol.value).toBe('80');
    vol.value = '30';
    vol.dispatchEvent(new Event('input'));
    expect(player.setVolume).toHaveBeenCalledWith(0.3);
  });

  it('toggles play with the space bar, but not on a focused button', async () => {
    const player = await startPlaying();
    const e = await key(' ');
    expect(e.defaultPrevented).toBe(true);
    expect(player.togglePlay).toHaveBeenCalledTimes(1);
    await key(' ', {}, $('#reveal')!);
    expect(player.togglePlay).toHaveBeenCalledTimes(1);
  });

  it('shows control errors', async () => {
    const player = await startPlaying();
    player.togglePlay.mockRejectedValueOnce(new Error('Network down'));
    await click('#toggle');
    expect(text('#error')).toBe('Network down');
  });

  it('hides the volume where the device has none', async () => {
    h.widevine = false;
    h.devices = [device('ph', 'iPhone')];
    await boot();
    h.FakeRemote.last.supportsVolume = false;
    await click('.device');
    await click('#start');
    expect($('#volume')!.hidden).toBe(true);
  });

  it('lets the OS media keys go to the next tune or back to the start', async () => {
    const player = await startPlaying();
    h.mediaActions.previous!();
    expect(player.seek).toHaveBeenCalledWith(0);
    h.mediaActions.next!();
    await flush();
    expect(player.play).toHaveBeenCalledTimes(2);
  });

  it('ignores the OS media keys before the first tune', async () => {
    await boot();
    h.mediaActions.next!();
    h.mediaActions.previous!();
    await flush();
    expect(h.FakeSwing.last.play).not.toHaveBeenCalled();
    expect(h.FakeSwing.last.seek).not.toHaveBeenCalled();
  });

  it('asks Spotify what is playing when the tab comes back', async () => {
    const player = await startPlaying();
    player.resync.mockImplementationOnce(async () => {
      throw new Error('offline');
    });
    document.dispatchEvent(new Event('visibilitychange'));
    await flush();
    player.resync.mockReset().mockImplementation(async () => {
      player.state.position = 30_000;
    });
    document.dispatchEvent(new Event('visibilitychange'));
    await flush();
    expect(player.resync).toHaveBeenCalledTimes(1);
    expect(text('#pos')).toBe('0:30');

    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    try {
      document.dispatchEvent(new Event('visibilitychange'));
      expect(player.resync).toHaveBeenCalledTimes(1);
    } finally {
      delete (document as { hidden?: boolean }).hidden;
    }
  });
});

// ---------- cover colours ----------

describe('cover colours', () => {
  it('keep the plain sleeve until Reveal, then take the cover’s colours', async () => {
    const player = await startPlaying();
    player.emit({ coverUrl: 'cover.jpg' });
    await flush();
    expect(h.extractPalette).toHaveBeenCalledWith('cover.jpg');
    // Nothing about the cover shows before Reveal.
    expect(cssVar('--c-bg')).toBe(SLEEVE_BG);
    expect(document.querySelector('img[src="cover.jpg"]')).toBeNull();

    await click('#reveal');
    expect(cssVar('--c-bg')).toBe(PALETTE.dominant);
    expect(cssVar('--c-ink')).toBe('#ffffff');
    expect(cssVar('--c-accent')).toBe(PALETTE.vibrant);
    expect(document.querySelector('.front.cover img')!.getAttribute('src')).toBe('cover.jpg');
  });

  it('put a cover that arrives after Reveal on the sleeve', async () => {
    const player = await startPlaying();
    await click('#reveal');
    expect($('.front.paper')).not.toBeNull();
    player.emit({ coverUrl: 'late.jpg' });
    await flush();
    expect($('.front.cover img')!.getAttribute('src')).toBe('late.jpg');
    expect(cssVar('--c-bg')).toBe(PALETTE.dominant);
  });

  it('use dark text on a light cover and fall back to it when no colour reads', async () => {
    h.extractPalette.mockResolvedValue({ ...PALETTE, dominant: '#f4f4f4', vibrant: '#f0f0f0', vibrant2: '#eeeeee', light: '#ffffff', dark: '#e0e0e0' });
    const player = await startPlaying();
    player.emit({ coverUrl: 'light.jpg' });
    await click('#reveal');
    expect(cssVar('--c-ink')).toBe('#141414');
    expect(cssVar('--c-accent')).toBe('#141414');
  });

  it('keep a black-and-white cover black and white', async () => {
    h.extractPalette.mockResolvedValue({ ...PALETTE, mono: true });
    const player = await startPlaying();
    player.emit({ coverUrl: 'bw.jpg' });
    await click('#reveal');
    expect(cssVar('--c-accent')).toBe(PALETTE.light);
  });

  it('ignore a palette that arrives for a cover no longer shown', async () => {
    let resolveFirst!: (p: typeof PALETTE) => void;
    h.extractPalette.mockImplementationOnce(() => new Promise((r) => (resolveFirst = r)));
    const player = await startPlaying();
    await click('#reveal');
    player.emit({ coverUrl: 'old.jpg' });
    player.emit({ coverUrl: 'new.jpg' });
    await flush();
    expect(cssVar('--c-bg')).toBe(PALETTE.dominant);
    resolveFirst({ ...PALETTE, dominant: '#990000' });
    await flush();
    expect(cssVar('--c-bg')).toBe(PALETTE.dominant);
  });

  it('go back to the sleeve for the next tune', async () => {
    const player = await startPlaying();
    player.emit({ coverUrl: 'cover.jpg' });
    await click('#reveal');
    expect(cssVar('--c-bg')).toBe(PALETTE.dominant);
    await click('#next');
    expect(cssVar('--c-bg')).toBe(SLEEVE_BG);
  });

  it('survive a cover whose colours cannot be read', async () => {
    h.extractPalette.mockRejectedValue(new Error('tainted canvas'));
    const player = await startPlaying();
    player.emit({ coverUrl: 'cover.jpg' });
    await click('#reveal');
    expect(cssVar('--c-bg')).toBe(SLEEVE_BG);
  });
});

// ---------- the drawer ----------

describe('More about the tune & band', () => {
  /** Opens the drawer on a revealed tune in the dev preview, which picks a given recording. */
  async function drawerFor(song: string, rec = 0): Promise<void> {
    await boot(`?preview&song=${song}&rec=${rec}&reveal`);
    $('#more')!.focus();
    await click('#more');
  }

  it('describes the recording, the band and the tune', async () => {
    await drawerFor('alpha');
    expect($('.drawer')!.hidden).toBe(false);
    expect(text('.drawer h2')).toBe('Alpha Stomp');
    expect(text('.drawer dl')).toBe('Billed asCount Basie and His Orchestra RecordedMay 1, 1930, New York First released onVictor 123 StyleSwing');
    expect(text('.drawer .note')).toBe('The original.');
    expect([...document.querySelectorAll('.drawer .player')].map((p) => p.textContent!.replace(/\s+/g, ' ').trim())).toEqual([
      'Lester Young tenor saxophone',
      'Jo Jones drums',
    ]);
    expect(document.querySelectorAll('.drawer .player img')).toHaveLength(2);
    expect(text('.drawer')).toContain('Music by Ann Writer & Bob Writer, lyrics by Lyn Lyricist in 1930.');
    expect(text('.drawer')).toContain('Written for a revue.');
    expect(text('.drawer .facts')).toBe('It was a hit.');
    expect(text('.drawer')).toContain('Victor session.');
  });

  it('names the sources by site', async () => {
    await drawerFor('alpha');
    const recordingSources = [...document.querySelectorAll('.drawer section:nth-of-type(5) p.small:first-of-type a')].map((a) => a.textContent);
    expect(recordingSources).toEqual(['Wikipedia', 'UCSB Discography of American Historical Recordings', 'ClassicJazzStandards.com', 'example.org']);
    const links = [...document.querySelectorAll('.drawer .links a')].map((a) => a.getAttribute('href'));
    expect(links).toEqual(['https://www.jazzstandards.com/compositions-0/alphastomp.htm', 'https://open.spotify.com/track/sp-alpha-basie']);
  });

  it('shows a source that is not a web address as it is', async () => {
    await boot('?preview&song=alpha&reveal');
    const { songs } = await import('./catalog');
    songs.find((s) => s.id === 'alpha')!.recordings[0].sources = ['Liner notes, Victor 123'];
    await click('#more');
    expect(text('.drawer section:nth-of-type(5) p.small:first-of-type a')).toBe('Liner notes, Victor 123');
  });

  it('calls a recording the earliest known one when that is all the sources say', async () => {
    await boot('?preview&song=gamma&reveal');
    const { songs } = await import('./catalog');
    songs.find((s) => s.id === 'gamma')!.recordings[0].isFirstRecording = true;
    await click('#more');
    expect(text('.drawer')).toContain('Earliest known recording');
  });

  it('slides the drawer in on the next frame', async () => {
    await drawerFor('alpha');
    expect(document.documentElement.classList.contains('drawer-open')).toBe(false);
    await vi.advanceTimersByTimeAsync(20);
    expect(document.documentElement.classList.contains('drawer-open')).toBe(true);
  });

  it('closes without moving the focus when the button that opened it is gone', async () => {
    await drawerFor('alpha');
    $('#more')!.remove();
    await click('#close');
    expect($('.drawer')!.hidden).toBe(true);
  });

  it('says whose recording came first when this one did not', async () => {
    await drawerFor('alpha', 1);
    expect(text('.drawer')).toContain('Not the first recording');
    expect(text('.drawer')).toContain('The first recording was by Count Basie and His Orchestra (May 1, 1930).');
    expect(text('.drawer dl')).toContain('Hard bop · Hard bop (live)');
    expect(text('.drawer')).toContain("Our sources don't list the musicians on this recording.");
  });

  it('handles a release date, bare names, featured notes and an unknown first recording', async () => {
    await drawerFor('beta');
    expect(text('.drawer dl')).toContain('ReleasedJuly 1945 (recording date unknown)');
    expect([...document.querySelectorAll('.drawer .player')].map((p) => p.querySelector('.badge')!.classList.contains('none'))).toEqual([true, true]);
    expect(text('.drawer')).toContain('First recording unknown');
    expect(text('.drawer')).toContain('Written by Trad..');
    expect($('.drawer .links')!.textContent).not.toContain('JazzStandards.com');
  });

  it('lists the notes it could not read as players', async () => {
    await boot('?preview&song=alpha&reveal');
    // Swap in personnel that is only notes for this check.
    const { songs } = await import('./catalog');
    songs.find((s) => s.id === 'alpha')!.recordings[0].personnel = 'arranged by Someone; with strings';
    await click('#more');
    expect(text('.drawer .muted.small')).toBe('arranged by Someone · with strings');
  });

  it('calls a later first recording the earliest known', async () => {
    await drawerFor('gamma');
    expect(text('.drawer')).toContain('The earliest known recording was by Papa Charlie Jackson (May 1925).');
  });

  it('closes with ✕, Escape, the scrim or I, and gives the focus back', async () => {
    await drawerFor('alpha');
    expect(document.activeElement!.id).toBe('close');
    await click('#close');
    expect($('.drawer')!.hidden).toBe(true);
    expect(document.activeElement!.id).toBe('more');

    await key('i');
    expect($('.drawer')!.hidden).toBe(false);
    await key('Escape');
    expect($('.drawer')!.hidden).toBe(true);

    await key('I');
    await click('.scrim');
    expect($('.drawer')!.hidden).toBe(true);

    await key('i');
    await key('i');
    expect($('.drawer')!.hidden).toBe(true);
    await key('Escape'); // closing a closed drawer does nothing
    expect($('.drawer')!.hidden).toBe(true);
  });

  it('only opens after Reveal', async () => {
    await boot('?preview&song=alpha');
    await key('i');
    expect($('.drawer')!.hidden).toBe(true);
  });

  it('goes on to the next tune from the drawer', async () => {
    await drawerFor('alpha');
    await click('#d-next');
    expect($('.drawer')!.hidden).toBe(true);
    expect(text('h1')).toBe('Name that standard.');
  });
});

// ---------- the wall of sleeves ----------

describe('the wall of sleeves', () => {
  // A one-pick tune cooldown lets Alpha and Beta take turns, so the order below holds with Math.random() = 0.
  beforeEach(async () => {
    (await import('./catalog')).PICK_TUNING.tuneCooldown = 1;
  });

  /** Plays and reveals `n` tunes: Alpha (Basie), Beta (Ella), Alpha (Blakey), Beta (Goodman), Gamma. */
  async function hear(n: number): Promise<InstanceType<typeof h.FakeSwing>> {
    const player = await startPlaying();
    for (let i = 1; i < n; i++) {
      await click('#reveal');
      await click('#next');
    }
    await click('#reveal');
    return player;
  }
  const wallTitles = () => [...document.querySelectorAll('.wall-t')].map((t) => t.textContent);

  it('opens from the heard count, and never shows the tune playing before Reveal', async () => {
    await startPlaying();
    expect($<HTMLButtonElement>('#history')!.disabled).toBe(true);
    expect($('.heard-stack')!.children).toHaveLength(0);
    expect(text('#history')).toBe('1 / 5 heard');
    await click('#reveal');
    expect($<HTMLButtonElement>('#history')!.disabled).toBe(false);
    expect(text('.heard-stack .sleeve')).toBe('Alpha Stomp');
    await click('#history');
    expect($('.wall')).not.toBeNull();
    expect($('#app')!.inert).toBe(true);
    expect(document.documentElement.classList.contains('wall-open')).toBe(true);
    expect(document.activeElement!.id).toBe('wall-close');
    expect(wallTitles()).toEqual(['Alpha Stomp']);
  });

  it('lists the tunes newest first, and fans the last three out on the heard count', async () => {
    await hear(4);
    expect([...document.querySelectorAll('.heard-stack .sleeve')].map((s) => s.textContent)).toEqual([
      'Beta Blues With A Rather Long Title',
      'Alpha Stomp',
      'Beta Blues With A Rather Long Title',
    ]);
    await click('#history');
    expect(text('#wall-title')).toBe('This session 4 tunes heard');
    expect(wallTitles()).toEqual(['Beta Blues With A Rather Long Title', 'Alpha Stomp', 'Beta Blues With A Rather Long Title', 'Alpha Stomp']);
    // A second click (the button is behind the wall, but still) doesn't open another.
    await click('#history');
    expect(document.querySelectorAll('.wall')).toHaveLength(1);
  });

  it('tells the full story of a sleeve, stepping through the wall with ‹ › and the arrow keys', async () => {
    await hear(3);
    await click('#history');
    await click('.wall-item');
    expect($('.drawer')!.hidden).toBe(false);
    expect(text('.drawer h2')).toBe('Alpha Stomp');
    expect(text('.d-where')).toBe('Art Blakey’s Jazz Messengers · 1958 #3 of 3 heard · the latest');
    expect($('.d-cover .sleeve')).not.toBeNull();
    expect($<HTMLButtonElement>('#d-prev')!.disabled).toBe(true);
    expect($('#d-next')).toBeNull();
    expect(document.activeElement!.id).toBe('close');

    await click('#d-after');
    expect(text('.drawer h2')).toBe('Beta Blues With A Rather Long Title');
    expect(text('.d-count')).toBe('#2 of 3 heard · 1 tune ago');
    expect(document.activeElement!.id).toBe('d-after');

    await key('ArrowRight');
    expect(text('.d-count')).toBe('#1 of 3 heard · 2 tunes ago');
    // The end of the wall: › is off, so the focus moves to ✕.
    expect($<HTMLButtonElement>('#d-after')!.disabled).toBe(true);
    expect(document.activeElement!.id).toBe('close');
    expect((await key('ArrowRight')).defaultPrevented).toBe(true);
    expect(text('.d-count')).toBe('#1 of 3 heard · 2 tunes ago');

    await key('ArrowLeft');
    expect(text('.d-count')).toBe('#2 of 3 heard · 1 tune ago');
    expect(document.activeElement!.id).toBe('d-prev');
    await click('#d-prev');
    expect(text('.d-count')).toBe('#3 of 3 heard · the latest');

    // Closing lands on the sleeve of the tune last shown.
    await key('ArrowRight');
    await click('#close');
    expect($('.drawer')!.hidden).toBe(true);
    expect(document.activeElement!.getAttribute('aria-label')).toContain('Number 2 heard');
  });

  it('closes the story first with Escape, then the wall, and gives the focus back to the heard count', async () => {
    await hear(2);
    await click('#history');
    await click('.wall-item');
    await key('Escape');
    expect($('.drawer')!.hidden).toBe(true);
    expect($('.wall')).not.toBeNull();
    await key('ArrowLeft'); // no story open: nothing to step
    await key('Escape');
    expect($('.wall')).toBeNull();
    expect($('#app')!.inert).toBe(false);
    expect(document.documentElement.classList.contains('wall-open')).toBe(false);
    expect(document.activeElement!.id).toBe('history');
  });

  it('closes from its Back button, even when the heard count is gone', async () => {
    await hear(1);
    await click('#history');
    $('#history')!.remove();
    await click('#wall-close');
    expect($('.wall')).toBeNull();
  });

  it('lets only play/pause through to the tune behind it', async () => {
    const player = await hear(1);
    await click('#history');
    await key('n');
    await key('i');
    expect(player.play).toHaveBeenCalledTimes(1);
    expect($('.drawer')!.hidden).toBe(true);
    await key(' ');
    expect(player.togglePlay).toHaveBeenCalledTimes(1);
  });

  it('ignores the game keys pressed in a drop-down', async () => {
    await startPlaying();
    const select = document.createElement('select');
    document.body.append(select);
    await key('r', {}, select);
    expect(text('h1')).toBe('Name that standard.');
  });

  it('goes away when the next tune starts', async () => {
    await hear(1);
    await click('#history');
    h.mediaActions.next!();
    await flush();
    expect($('.wall')).toBeNull();
    expect($('#app')!.inert).toBe(false);
  });

  it('goes away when the crate is empty', async () => {
    await hear(5);
    await click('#history');
    h.mediaActions.next!();
    await flush();
    expect($('.wall')).toBeNull();
    expect(text('h1')).toBe("That's the whole crate.");
  });

  it('keeps the covers of the tunes played, for the wall', async () => {
    const player = await startPlaying();
    player.emit({ coverUrl: 'basie.jpg' });
    expect(JSON.parse(sessionStorage.getItem('swingster.covers')!)).toEqual({ 'sp-alpha-basie': 'basie.jpg' });
    // Not on the heard count before Reveal.
    expect($('.heard-stack img')).toBeNull();
    await click('#reveal');
    expect($('.heard-stack img')!.getAttribute('src')).toBe('basie.jpg');
    await click('#history');
    expect($('.wall-item img')!.getAttribute('src')).toBe('basie.jpg');
  });

  it('leaves out recordings Spotify would not play', async () => {
    await boot();
    h.FakeSwing.last.playResults = [false];
    await click('#start');
    await click('#reveal');
    await click('#history');
    // Basie was refused, so Alpha's other version (Blakey) played instead: only that one is on the wall.
    expect(wallTitles()).toEqual(['Alpha Stomp']);
    expect(text('.wall-item')).toContain('Art Blakey');
  });
});

// ---------- dev previews ----------

describe('dev previews', () => {
  it('shows the start screen without Spotify', async () => {
    await boot('?preview=start');
    expect(text('h1')).toBe('Ready when you are.');
    expect(h.FakeSwing.last.connect).not.toHaveBeenCalled();
  });

  it('shows the device screen with made-up devices', async () => {
    await boot('?preview=devices');
    expect(text('#devices')).toBe('iPhonephone · activeKitchen speakerspeakerMacBook Procomputer');
  });

  it('plays a picked tune without a player, with its cover from oEmbed', async () => {
    await boot('?preview&song=alpha&rec=1&reveal');
    expect(text('.performer')).toBe('Art Blakey’s Jazz Messengers');
    expect(text('.day')).toBe('October 30');
    expect(h.fetchCover).toHaveBeenCalledWith('sp-alpha-blakey');
    expect($('.front.cover img')!.getAttribute('src')).toBe('preview-cover.jpg');
    // Play/pause only flips the button.
    expect(text('#toggle')).toBe('❚❚');
    await click('#toggle');
    expect(text('#toggle')).toBe('▶');
    expect(h.FakeSwing.last.togglePlay).not.toHaveBeenCalled();
    // Next picks at random, without Spotify.
    await click('#next');
    expect(h.FakeSwing.last.play).not.toHaveBeenCalled();
    expect(text('h1')).toBe('Name that standard.');
  });

  it('picks at random when the tune is unknown or has nothing playable', async () => {
    await boot('?preview&song=delta&reveal');
    expect(text('.title')).toBe('Alpha Stomp');
  });

  it('shows a release known only by its year as Released', async () => {
    useCatalog((songs) => (songs.find((s) => s.id === 'beta')!.recordings[0].recorded = '1945'));
    await boot('?preview&song=beta&rec=0&reveal');
    expect(text('.day')).toBe('Released');
  });

  it('starts with tunes already heard, for the wall', async () => {
    await boot('?preview&heard=2&reveal');
    expect(document.querySelectorAll('.heard-stack .sleeve')).toHaveLength(3);
  });

  it('stops at the whole crate when asked for more tunes heard than there are', async () => {
    await boot('?preview&heard=9');
    expect(text('h1')).toBe("That's the whole crate.");
    expect(text('.counter')).toBe('5 / 5 heard');
  });

  it('falls back to the first playable recording for an unknown recording number', async () => {
    await boot('?preview&song=alpha&rec=9&reveal');
    expect(text('.performer')).toBe('Count Basie and His Orchestra');
  });

  it('shows a year-only recording as Recorded, and a long title smaller', async () => {
    await boot('?preview&song=beta&rec=1&reveal');
    expect(text('.day')).toBe('Recorded');
    expect($('.title')!.classList.contains('long')).toBe(true);
    expect(text('.first')).toBe('?First recording unknown');
  });

  it('shows the whole crate when nothing is left to preview', async () => {
    localStorage.setItem('swingster.excludedGenres', JSON.stringify(['Swing', 'Bebop', 'Hard bop', 'Early jazz']));
    await boot('?preview');
    expect(text('h1')).toBe("That's the whole crate.");
  });
});

// ---------- your own Spotify app ----------

describe('your own Spotify app', () => {
  const ID = '0123456789abcdef0123456789ABCDEF';

  it('says the shared app is in use, on the login screen and in the footer', async () => {
    h.auth.loggedIn = false;
    await boot();
    expect(text('.app-callout-title')).toBe('5Only five listeners can log in here');
    expect(text('.app-callout')).toContain('shared Spotify app lets in only five people');
    expect(text('#app-which')).toBe('Swingster’s shared Spotify app');
    await click('#own-app');
    expect(text('h1')).toBe('Your own Spotify app');
    expect(text('.lede')).toContain('shared Spotify app');
  });

  it('says your own app is in use, with the start of its Client ID', async () => {
    h.auth.custom = ID;
    await boot();
    expect(text('#app-which')).toBe('your own Spotify app (012345…)');
    await click('#app-change');
    expect(text('.lede')).toBe('Swingster is using your own Spotify app.');
    expect($<HTMLInputElement>('#client-id')!.value).toBe(ID);
  });

  it('turns down something that is not a Client ID', async () => {
    h.auth.loggedIn = false;
    await boot();
    await click('#own-app');
    await click('button[type=submit]');
    expect(text('#client-error')).toBe('Paste your app’s Client ID first.');
    $<HTMLInputElement>('#client-id')!.value = 'not-an-id';
    await click('button[type=submit]');
    expect(text('#client-error')).toContain('not the Client secret');
    expect(h.auth.setCustomClientId).not.toHaveBeenCalled();
    expect(h.auth.login).not.toHaveBeenCalled();
  });

  it('saves a Client ID and goes straight to the Spotify login', async () => {
    const swing = await startPlaying();
    await click('#app-change');
    $<HTMLInputElement>('#client-id')!.value = `  ${ID} `;
    await click('button[type=submit]');
    expect(swing.pause).toHaveBeenCalled();
    expect(h.auth.setCustomClientId).toHaveBeenCalledWith(ID);
    expect(h.auth.login).toHaveBeenCalled();
  });

  it('goes back to the shared app', async () => {
    h.auth.custom = ID;
    await boot();
    await click('#app-change');
    await click('#use-built-in');
    expect(h.auth.setCustomClientId).toHaveBeenCalledWith('');
    expect(h.auth.login).toHaveBeenCalled();
  });

  it('copies the redirect URI', async () => {
    const writeText = vi.fn(async () => {});
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    h.auth.loggedIn = false;
    await boot();
    await click('#own-app');
    await click('#copy-uri');
    expect(writeText).toHaveBeenCalledWith('http://localhost:3000/');
    expect(text('#copy-uri')).toBe('Copied');
  });

  it('offers your own app when Spotify refuses a listener of the shared app', async () => {
    h.FakeSwing.connectError = new Error('Spotify authentication failed: Invalid token scopes.');
    await boot();
    expect(text('.error')).toContain('Not one of the shared app’s five listeners?');
    await click('#error-own-app');
    expect(text('h1')).toBe('Your own Spotify app');
  });

  it('offers no other app when your own is refused', async () => {
    h.auth.custom = ID;
    h.FakeSwing.connectError = new Error('Spotify authentication failed: Invalid token scopes.');
    await boot();
    expect($('#error-own-app')).toBeNull();
  });
});

// ---------- big screen ----------

describe('big screen', () => {
  const isParty = () => document.documentElement.classList.contains('party');

  it('switches the layout from the header, filling the screen and keeping it awake', async () => {
    const requestFullscreen = vi.fn(async () => {});
    document.documentElement.requestFullscreen = requestFullscreen;
    const release = vi.fn(async () => {});
    const request = vi.fn(async () => ({ release, addEventListener: vi.fn() }));
    vi.stubGlobal('navigator', { ...navigator, wakeLock: { request } });
    await boot();
    expect(text('#party')).toBe('Big screen');
    await click('#party');
    expect(isParty()).toBe(true);
    expect(requestFullscreen).toHaveBeenCalled();
    expect(request).toHaveBeenCalledWith('screen');
    expect(text('#party')).toBe('Exit big screen');
    expect($('#party')!.getAttribute('aria-pressed')).toBe('true');
    expect(sessionStorage.getItem('swingster.party')).toBe('1');
    await click('#party');
    expect(isParty()).toBe(false);
    expect(release).toHaveBeenCalled();
    expect(sessionStorage.getItem('swingster.party')).toBe('0');
    delete (document.documentElement as Partial<HTMLElement>).requestFullscreen;
  });

  it('can be switched before logging in, and on the setup screens', async () => {
    h.auth.loggedIn = false;
    await boot();
    expect(text('#top-right')).toBe('Big screen');
    await click('#party');
    expect(isParty()).toBe(true);
    await click('#own-app');
    expect(text('#top-right')).toBe('Exit big screen');
  });

  it('switches with the B key, but not while the drawer or the wall is open', async () => {
    await startPlaying();
    await key('b');
    expect(isParty()).toBe(true);
    await key('r');
    await key('i');
    await key('B');
    expect(isParty()).toBe(true);
    await key('Escape');
    await key('B');
    expect(isParty()).toBe(false);
  });

  it('turns on from a ?party link, for the rest of the tab’s life', async () => {
    await boot('?party');
    expect(isParty()).toBe(true);
    expect(sessionStorage.getItem('swingster.party')).toBe('1');
  });

  it('turns off with ?party=0', async () => {
    sessionStorage.setItem('swingster.party', '1');
    await boot('?party=0');
    expect(isParty()).toBe(false);
  });

  it('starts on in a TV’s own browser, unless switched off in this tab', async () => {
    vi.stubGlobal('navigator', { ...navigator, userAgent: 'Mozilla/5.0 (SMART-TV; Linux; Tizen 7.0) AppleWebKit/537.36 SamsungBrowser/4.0 TV Safari/537.36' });
    await boot();
    expect(isParty()).toBe(true);
    await click('#party');
    vi.resetModules();
    useCatalog();
    document.documentElement.className = '';
    await boot();
    expect(isParty()).toBe(false);
  });

  it('starts off in an ordinary browser', async () => {
    await boot();
    expect(isParty()).toBe(false);
  });

  it('fits the tune’s story on the screen, shrinking it no smaller than normal', async () => {
    const zoom = () => $('.drawer')!.style.getPropertyValue('--drawer-zoom');
    await boot('?party');
    await click('#start');
    await click('#reveal');
    // jsdom's window is 1024 × 768: the reading size is 1024 / 900.
    await click('#more');
    expect(text('.d-head h2')).toBe('Alpha Stomp');
    expect(zoom()).toBe('1.14');
    await click('#close');
    // Too much to fit even at the normal size: it stops there (and scrolls).
    vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(2000);
    vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(1000);
    await click('#more');
    expect(zoom()).toBe('1.00');
    // Back to the normal layout: no zoom of its own.
    await key('b');
    await key('Escape');
    await key('b');
    expect(zoom()).toBe('');
  });

  it('reveals and goes on with Enter, as a TV remote’s OK button does', async () => {
    const player = await startPlaying();
    await key('Enter');
    expect(text('.title')).toBe('Alpha Stomp');
    await key('Enter');
    expect(player.play).toHaveBeenCalledTimes(2);
    // A focused button keeps Enter for itself.
    await key('Enter', {}, $('#reveal')!);
    expect($('#reveal')).not.toBeNull();
  });

  it('hides the cursor and header after three quiet seconds, and shows them on a move', async () => {
    await boot('?party');
    const idle = () => document.documentElement.classList.contains('idle');
    document.dispatchEvent(new Event('pointermove'));
    await vi.advanceTimersByTimeAsync(2900);
    expect(idle()).toBe(false);
    await vi.advanceTimersByTimeAsync(200);
    expect(idle()).toBe(true);
    document.dispatchEvent(new Event('pointermove'));
    expect(idle()).toBe(false);
  });
});
