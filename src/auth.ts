// Spotify Authorization Code flow with PKCE: no client secret in the browser.

/** The Spotify app built into this site. On Spotify's Personal tier it lets in only five listeners besides its owner. */
const BUILT_IN_CLIENT_ID = __SPOTIFY_CLIENT_ID__;
/** A visitor's own Spotify app, saved in this browser; it wins over the built-in one. */
const CUSTOM_CLIENT_KEY = 'swingster.client_id';
// Spotify sends the user back to the app's own start page (static hosts such as GitHub Pages can't serve a
// separate /callback route), so the login is recognised by its query parameters rather than its path.
const APP_URL = `${window.location.origin}${import.meta.env.BASE_URL}`;
const REDIRECT_URI = APP_URL;
const SCOPES = [
  'streaming', // Web Playback SDK
  'user-read-email', // required by the SDK
  'user-read-private', // required by the SDK (Premium check)
  'user-modify-playback-state', // start a track on our SDK device, or control a Spotify Connect device
  'user-read-playback-state', // list Spotify Connect devices and follow their playback (remote mode)
];

const TOKEN_KEY = 'swingster.token';
const VERIFIER_KEY = 'swingster.pkce_verifier';
const STATE_KEY = 'swingster.pkce_state';

interface StoredToken {
  access_token: string;
  refresh_token: string;
  expires_at: number; // epoch ms
  /** Space-separated scopes Spotify granted (missing on logins from before it was stored). */
  scope?: string;
}

export function hasClientId(): boolean {
  return clientId().length > 0;
}

function customClientId(): string {
  return localStorage.getItem(CUSTOM_CLIENT_KEY) ?? '';
}

function clientId(): string {
  return customClientId() || BUILT_IN_CLIENT_ID;
}

/** Which Spotify app logs in: the visitor's own, the one built into the site, or none at all. */
export function appSource(): 'custom' | 'built-in' | 'none' {
  if (customClientId()) return 'custom';
  return BUILT_IN_CLIENT_ID ? 'built-in' : 'none';
}

export function hasBuiltInClientId(): boolean {
  return BUILT_IN_CLIENT_ID.length > 0;
}

/** The visitor's own app's Client ID, or '' when they use the built-in one. */
export function getCustomClientId(): string {
  return customClientId();
}

/** The address Spotify sends the visitor back to; it must be listed in the app's Redirect URIs. */
export function redirectUri(): string {
  return REDIRECT_URI;
}

/** A Spotify Client ID is 32 hexadecimal characters. */
export function isValidClientId(id: string): boolean {
  return /^[0-9a-f]{32}$/i.test(id.trim());
}

/**
 * Use the visitor's own Spotify app (or, with '', go back to the built-in one). A login belongs to the app it
 * was made with, so switching apps logs out.
 */
export function setCustomClientId(id: string): void {
  const next = id.trim();
  if (next === customClientId()) return;
  if (next) localStorage.setItem(CUSTOM_CLIENT_KEY, next);
  else localStorage.removeItem(CUSTOM_CLIENT_KEY);
  logout();
}

function randomString(bytes: number): string {
  const arr = crypto.getRandomValues(new Uint8Array(bytes));
  return base64url(arr);
}

function base64url(bytes: Uint8Array): string {
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function sha256(input: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return new Uint8Array(digest);
}

export async function login(): Promise<void> {
  const verifier = randomString(64);
  const state = randomString(16);
  sessionStorage.setItem(VERIFIER_KEY, verifier);
  sessionStorage.setItem(STATE_KEY, state);
  const challenge = base64url(await sha256(verifier));
  const params = new URLSearchParams({
    client_id: clientId(),
    response_type: 'code',
    redirect_uri: REDIRECT_URI,
    code_challenge_method: 'S256',
    code_challenge: challenge,
    scope: SCOPES.join(' '),
    state,
  });
  window.location.assign(`https://accounts.spotify.com/authorize?${params}`);
}

export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
}

function saveToken(
  json: { access_token: string; refresh_token?: string; expires_in: number; scope?: string },
  previous?: StoredToken,
): StoredToken {
  const token: StoredToken = {
    access_token: json.access_token,
    refresh_token: json.refresh_token ?? previous?.refresh_token ?? '',
    expires_at: Date.now() + json.expires_in * 1000,
    scope: json.scope ?? previous?.scope,
  };
  localStorage.setItem(TOKEN_KEY, JSON.stringify(token));
  return token;
}

async function tokenRequest(body: Record<string, string>) {
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: clientId(), ...body }),
  });
  if (!res.ok) throw new Error(`Spotify token request failed (${res.status}): ${await res.text()}`);
  return res.json();
}

/** If we're on the OAuth callback, exchange the code. Returns an error message, if any. */
export async function handleCallback(): Promise<string | null> {
  const url = new URL(window.location.href);
  const code = url.searchParams.get('code');
  const error = url.searchParams.get('error');
  const state = url.searchParams.get('state');
  // Not a return from Spotify: a plain page load (or a stray parameter).
  if (!state || (!code && !error)) return null;
  window.history.replaceState({}, '', import.meta.env.BASE_URL);
  if (error) return `Spotify login was cancelled or failed: ${error}`;
  if (state !== sessionStorage.getItem(STATE_KEY)) return 'Spotify login failed: state mismatch. Please try again.';
  const verifier = sessionStorage.getItem(VERIFIER_KEY) ?? '';
  sessionStorage.removeItem(VERIFIER_KEY);
  sessionStorage.removeItem(STATE_KEY);
  try {
    // With a state and no error, the checks above leave a code.
    saveToken(await tokenRequest({ grant_type: 'authorization_code', code: code!, redirect_uri: REDIRECT_URI, code_verifier: verifier }));
    return null;
  } catch (e) {
    return (e as Error).message;
  }
}

function readToken(): StoredToken | null {
  try {
    const raw = localStorage.getItem(TOKEN_KEY);
    return raw ? (JSON.parse(raw) as StoredToken) : null;
  } catch {
    return null;
  }
}

export function isLoggedIn(): boolean {
  return readToken() !== null;
}

/** Did the current login grant this scope? Logins from before Swingster asked for it didn't. */
export function hasScope(scope: string): boolean {
  return readToken()?.scope?.split(' ').includes(scope) ?? false;
}

/** Returns a valid access token, refreshing it when it's about to expire. */
export async function getAccessToken(): Promise<string> {
  const token = readToken();
  if (!token) throw new Error('Not logged in');
  if (Date.now() < token.expires_at - 60_000) return token.access_token;
  try {
    const refreshed = saveToken(
      await tokenRequest({ grant_type: 'refresh_token', refresh_token: token.refresh_token }),
      token,
    );
    return refreshed.access_token;
  } catch (e) {
    logout();
    throw e;
  }
}
