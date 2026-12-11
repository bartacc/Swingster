// @vitest-environment jsdom
// The Spotify login (Authorization Code with PKCE) and the stored token: the redirect to Spotify, the callback,
// scopes, and refreshing a token that is about to expire. Spotify's token endpoint is a fake fetch.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type Auth = typeof import('./auth');

const TOKEN_KEY = 'swingster.token';

/** Imports auth.ts afresh with the given build-time Client ID. */
async function loadAuth(clientId = 'client-123'): Promise<Auth> {
  vi.resetModules();
  vi.stubGlobal('__SPOTIFY_CLIENT_ID__', clientId);
  return import('./auth');
}

/** The S256 PKCE challenge for a verifier (RFC 7636), worked out independently of auth.ts. */
async function challengeFor(verifier: string): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  return btoa(String.fromCharCode(...digest)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function storeToken(t: { access_token?: string; refresh_token?: string; expires_at: number; scope?: string }): void {
  localStorage.setItem(TOKEN_KEY, JSON.stringify({ access_token: 'access', refresh_token: 'refresh', ...t }));
}

function tokenFetch(response: () => Response) {
  const fn = vi.fn(async (_url: string, _init: RequestInit) => response());
  vi.stubGlobal('fetch', fn);
  return fn;
}

const formBody = (init: RequestInit) => Object.fromEntries(new URLSearchParams(String(init.body)));

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  history.replaceState({}, '', '/');
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('client ID', () => {
  it('is reported as missing when the build has none', async () => {
    expect((await loadAuth('')).hasClientId()).toBe(false);
    expect((await loadAuth('abc')).hasClientId()).toBe(true);
  });
});

describe('your own Spotify app', () => {
  const OWN = 'abcdefabcdefabcdefabcdefabcdef12';

  it('uses the built-in app until you save your own, then logs in and refreshes with yours', async () => {
    const auth = await loadAuth();
    expect(auth.appSource()).toBe('built-in');
    storeToken({ expires_at: 0 });
    auth.setCustomClientId(` ${OWN} `);
    expect(auth.appSource()).toBe('custom');
    expect(auth.getCustomClientId()).toBe(OWN);
    // A login belongs to the app it was made with.
    expect(auth.isLoggedIn()).toBe(false);

    const assign = vi.fn();
    vi.stubGlobal('location', { ...window.location, origin: window.location.origin, assign });
    await auth.login();
    expect(new URL(assign.mock.calls[0][0]).searchParams.get('client_id')).toBe(OWN);

    storeToken({ expires_at: 0 });
    const fetchMock = tokenFetch(() => Response.json({ access_token: 'A2', expires_in: 3600 }));
    await auth.getAccessToken();
    expect(formBody(fetchMock.mock.calls[0][1]).client_id).toBe(OWN);
  });

  it('goes back to the built-in app', async () => {
    const auth = await loadAuth();
    auth.setCustomClientId(OWN);
    auth.setCustomClientId('');
    expect(auth.appSource()).toBe('built-in');
    expect(auth.getCustomClientId()).toBe('');
  });

  it('keeps the login when the same app is saved again', async () => {
    const auth = await loadAuth();
    auth.setCustomClientId(OWN);
    storeToken({ expires_at: Date.now() + 3_600_000 });
    auth.setCustomClientId(OWN);
    expect(auth.isLoggedIn()).toBe(true);
  });

  it('lets a build without a Client ID run on your own app', async () => {
    const auth = await loadAuth('');
    expect(auth.appSource()).toBe('none');
    expect(auth.hasBuiltInClientId()).toBe(false);
    auth.setCustomClientId(OWN);
    expect(auth.hasClientId()).toBe(true);
    expect(auth.appSource()).toBe('custom');
  });

  it('checks the shape of a Client ID', async () => {
    const auth = await loadAuth();
    expect(auth.isValidClientId(OWN)).toBe(true);
    expect(auth.isValidClientId(` ${OWN.toUpperCase()} `)).toBe(true);
    expect(auth.isValidClientId('abc')).toBe(false);
    expect(auth.isValidClientId(`${OWN.slice(0, 31)}g`)).toBe(false);
  });

  it('names the redirect URI to register', async () => {
    expect((await loadAuth()).redirectUri()).toBe(`${window.location.origin}/`);
  });
});

describe('login', () => {
  it('sends the browser to Spotify with a PKCE challenge, state and every scope', async () => {
    const auth = await loadAuth();
    const assign = vi.fn();
    vi.stubGlobal('location', { ...window.location, origin: window.location.origin, assign });
    await auth.login();

    const verifier = sessionStorage.getItem('swingster.pkce_verifier')!;
    const state = sessionStorage.getItem('swingster.pkce_state')!;
    expect(verifier).toMatch(/^[A-Za-z0-9_-]{86}$/);
    expect(state).toMatch(/^[A-Za-z0-9_-]{22}$/);

    const url = new URL(assign.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe('https://accounts.spotify.com/authorize');
    const q = Object.fromEntries(url.searchParams);
    expect(q).toMatchObject({
      client_id: 'client-123',
      response_type: 'code',
      redirect_uri: 'http://localhost:3000/',
      code_challenge_method: 'S256',
      code_challenge: await challengeFor(verifier),
      state,
    });
    expect(q.scope.split(' ')).toEqual(
      expect.arrayContaining(['streaming', 'user-read-email', 'user-read-private', 'user-modify-playback-state', 'user-read-playback-state']),
    );
  });
});

describe('handleCallback', () => {
  it('does nothing on a normal page load', async () => {
    const auth = await loadAuth();
    const fetchMock = tokenFetch(() => new Response('{}'));
    expect(await auth.handleCallback()).toBeNull();
    history.replaceState({}, '', '/?code=abc'); // no state: not a Spotify callback
    expect(await auth.handleCallback()).toBeNull();
    history.replaceState({}, '', '/?state=abc'); // neither code nor error
    expect(await auth.handleCallback()).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('reports a cancelled login and cleans the URL', async () => {
    const auth = await loadAuth();
    history.replaceState({}, '', '/?error=access_denied&state=s');
    expect(await auth.handleCallback()).toBe('Spotify login was cancelled or failed: access_denied');
    expect(location.search).toBe('');
  });

  it('refuses a callback whose state does not match', async () => {
    const auth = await loadAuth();
    sessionStorage.setItem('swingster.pkce_state', 'expected');
    const fetchMock = tokenFetch(() => new Response('{}'));
    history.replaceState({}, '', '/?code=abc&state=forged');
    expect(await auth.handleCallback()).toMatch(/state mismatch/);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(auth.isLoggedIn()).toBe(false);
  });

  it('exchanges the code for a token and stores it', async () => {
    const auth = await loadAuth();
    sessionStorage.setItem('swingster.pkce_state', 's');
    sessionStorage.setItem('swingster.pkce_verifier', 'verifier');
    const fetchMock = tokenFetch(
      () => new Response(JSON.stringify({ access_token: 'A', refresh_token: 'R', expires_in: 3600, scope: 'streaming user-read-playback-state' })),
    );
    history.replaceState({}, '', '/?code=abc&state=s');
    const before = Date.now();
    expect(await auth.handleCallback()).toBeNull();

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://accounts.spotify.com/api/token');
    expect(init.method).toBe('POST');
    expect(formBody(init)).toEqual({
      client_id: 'client-123',
      grant_type: 'authorization_code',
      code: 'abc',
      redirect_uri: 'http://localhost:3000/',
      code_verifier: 'verifier',
    });
    const stored = JSON.parse(localStorage.getItem(TOKEN_KEY)!);
    expect(stored).toMatchObject({ access_token: 'A', refresh_token: 'R', scope: 'streaming user-read-playback-state' });
    expect(stored.expires_at).toBeGreaterThanOrEqual(before + 3600_000);
    // The one-time PKCE values are gone, and so are the query parameters.
    expect(sessionStorage.getItem('swingster.pkce_verifier')).toBeNull();
    expect(sessionStorage.getItem('swingster.pkce_state')).toBeNull();
    expect(location.search).toBe('');
    expect(auth.isLoggedIn()).toBe(true);
    expect(auth.hasScope('user-read-playback-state')).toBe(true);
  });

  it('stores an empty refresh token when Spotify sends none', async () => {
    const auth = await loadAuth();
    sessionStorage.setItem('swingster.pkce_state', 's');
    tokenFetch(() => new Response(JSON.stringify({ access_token: 'A', expires_in: 3600 })));
    history.replaceState({}, '', '/?code=abc&state=s');
    expect(await auth.handleCallback()).toBeNull();
    expect(JSON.parse(localStorage.getItem(TOKEN_KEY)!)).toMatchObject({ access_token: 'A', refresh_token: '' });
  });

  it('returns the error when Spotify refuses the code', async () => {
    const auth = await loadAuth();
    sessionStorage.setItem('swingster.pkce_state', 's');
    tokenFetch(() => new Response('invalid_grant', { status: 400 }));
    history.replaceState({}, '', '/?code=abc&state=s');
    expect(await auth.handleCallback()).toBe('Spotify token request failed (400): invalid_grant');
    expect(auth.isLoggedIn()).toBe(false);
  });
});

describe('stored token', () => {
  it('is logged out with no token or a corrupt one', async () => {
    const auth = await loadAuth();
    expect(auth.isLoggedIn()).toBe(false);
    localStorage.setItem(TOKEN_KEY, '{oops');
    expect(auth.isLoggedIn()).toBe(false);
    expect(auth.hasScope('streaming')).toBe(false);
  });

  it('logs out by forgetting the token', async () => {
    const auth = await loadAuth();
    storeToken({ expires_at: Date.now() + 3600_000 });
    expect(auth.isLoggedIn()).toBe(true);
    auth.logout();
    expect(auth.isLoggedIn()).toBe(false);
  });

  it('knows which scopes were granted; logins from before scopes were stored have none', async () => {
    const auth = await loadAuth();
    storeToken({ expires_at: 0, scope: 'streaming user-read-email' });
    expect(auth.hasScope('streaming')).toBe(true);
    expect(auth.hasScope('user-read-playback-state')).toBe(false);
    storeToken({ expires_at: 0 });
    expect(auth.hasScope('streaming')).toBe(false);
  });
});

describe('getAccessToken', () => {
  it('throws when not logged in', async () => {
    const auth = await loadAuth();
    await expect(auth.getAccessToken()).rejects.toThrow('Not logged in');
  });

  it('returns a token that is still valid without asking Spotify', async () => {
    const auth = await loadAuth();
    const fetchMock = tokenFetch(() => new Response('{}'));
    storeToken({ access_token: 'fresh', expires_at: Date.now() + 120_000 });
    expect(await auth.getAccessToken()).toBe('fresh');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('refreshes a token that expires within a minute, keeping the refresh token and scopes', async () => {
    const auth = await loadAuth();
    const fetchMock = tokenFetch(() => new Response(JSON.stringify({ access_token: 'new', expires_in: 3600 })));
    storeToken({ access_token: 'old', refresh_token: 'R1', expires_at: Date.now() + 30_000, scope: 'streaming' });
    expect(await auth.getAccessToken()).toBe('new');
    expect(formBody(fetchMock.mock.calls[0][1])).toEqual({ client_id: 'client-123', grant_type: 'refresh_token', refresh_token: 'R1' });
    expect(JSON.parse(localStorage.getItem(TOKEN_KEY)!)).toMatchObject({ access_token: 'new', refresh_token: 'R1', scope: 'streaming' });
  });

  it('takes a new refresh token and scopes when Spotify sends them', async () => {
    const auth = await loadAuth();
    tokenFetch(() => new Response(JSON.stringify({ access_token: 'new', refresh_token: 'R2', expires_in: 3600, scope: 'streaming user-read-email' })));
    storeToken({ refresh_token: 'R1', expires_at: 0, scope: 'streaming' });
    await auth.getAccessToken();
    expect(JSON.parse(localStorage.getItem(TOKEN_KEY)!)).toMatchObject({ refresh_token: 'R2', scope: 'streaming user-read-email' });
  });

  it('logs out when the refresh fails', async () => {
    const auth = await loadAuth();
    tokenFetch(() => new Response('revoked', { status: 400 }));
    storeToken({ expires_at: 0 });
    await expect(auth.getAccessToken()).rejects.toThrow('Spotify token request failed (400): revoked');
    expect(auth.isLoggedIn()).toBe(false);
  });
});
