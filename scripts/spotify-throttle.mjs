// Shared, cross-process throttle for every Spotify Web API call made by the catalog scripts.
//
// Spotify bans an account for about a day when it sees bursts of requests (this happened once while
// several researchers searched at the same time). So every request, from any process, goes through here:
//  - a lock directory serializes requests across processes;
//  - a shared timestamp enforces a minimum gap between ANY two requests (SPOTIFY_GAP_MS, default 30000 ms,
//    i.e. at most 120 requests an hour in total, however many scripts are running);
//  - a 429 response is written to a shared "ban" file that every process honours; a ban longer than two
//    minutes stops the script (retrying during a long ban only extends it);
//  - a daily cap (SPOTIFY_DAILY_CAP, default 800) on requests in any rolling 24 hours, counted from the shared
//    request log. When the cap is reached the script stops and says when the next request is allowed.
//
// Why these numbers: Spotify documents a daily-ish quota for Development Mode apps, shared by every app of the
// developer account, but publishes no figures. Day-long bans followed 773 requests in 28 minutes (2 s gap)
// and 1,059 requests in 3.5 hours (12 s gap). A fixed daily count can't explain both, so the allowance
// evidently refills over time and the pace matters too: at a 30 s gap, 1,000 requests take about 8 hours.
//
// Tracks returned by any request are also kept in a shared cache (tracks-cache.jsonl), so verifying a
// track found by a search needs no extra request.
//
// State lives in the OS temp dir (swingster-spotify/), not in the repo.

import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync, appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

// Node's built-in fetch ignores HTTPS_PROXY unless NODE_USE_ENV_PROXY=1 is set at startup (Node 22.21+).
// Where a proxy is configured (for example a sandbox that adds the Spotify credentials to proxied requests),
// run the script again with it set, so every request goes through the proxy. Without a proxy nothing changes.
if ((process.env.HTTPS_PROXY || process.env.https_proxy) && !process.env.NODE_USE_ENV_PROXY) {
  const r = spawnSync(process.execPath, [...process.execArgv, ...process.argv.slice(1)], {
    stdio: 'inherit',
    env: { ...process.env, NODE_USE_ENV_PROXY: '1' },
  });
  process.exit(r.status ?? 1);
}

const DIR = join(tmpdir(), 'swingster-spotify');
const LOCK = join(DIR, 'lock');
const LAST = join(DIR, 'last-request');
const BAN = join(DIR, 'banned-until');
const LOG = join(DIR, 'requests.log'); // one line per request sent (the daily count reads this)
const STATUS_LOG = join(DIR, 'responses.log'); // one line per response, with status and path
const CACHE = join(DIR, 'tracks-cache.jsonl');
const GAP_MS = Number(process.env.SPOTIFY_GAP_MS || 30000);
const DAILY_CAP = Number(process.env.SPOTIFY_DAILY_CAP || 800);
const DAY_MS = 24 * 3600 * 1000;
const MAX_WAIT_S = 120;

mkdirSync(DIR, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const readNum = (f) => {
  try {
    return Number(readFileSync(f, 'utf8')) || 0;
  } catch {
    return 0;
  }
};

function stopForBan(untilMs, reason = '') {
  const s = Math.round((untilMs - Date.now()) / 1000);
  console.error(
    `RATE LIMITED${reason ? ` (${reason})` : ''}: Spotify asked to wait ${s}s (~${(s / 3600).toFixed(1)}h, until ${new Date(untilMs).toLocaleString()}). Stopping.`,
  );
  process.exit(2);
}

async function acquire() {
  for (;;) {
    try {
      mkdirSync(LOCK);
      return;
    } catch {
      // A crashed process can leave the lock behind; nothing legitimately holds it for more than a few seconds.
      try {
        if (Date.now() - statSync(LOCK).mtimeMs > GAP_MS + (MAX_WAIT_S + 30) * 1000) rmSync(LOCK, { recursive: true, force: true });
      } catch {
        /* already gone */
      }
      await sleep(50 + Math.random() * 100);
    }
  }
}

/** Times (ms) of the requests logged in the last 24 hours, oldest first. */
function requestsLastDay() {
  let text = '';
  try {
    text = readFileSync(LOG, 'utf8');
  } catch {
    return [];
  }
  const since = Date.now() - DAY_MS;
  return text
    .split('\n')
    .map((l) => Date.parse(l.slice(0, 24)))
    .filter((t) => t > since);
}

function stopForCap(times) {
  // The next request is allowed once enough of the oldest requests have left the 24-hour window.
  const next = times[times.length - DAILY_CAP] + DAY_MS;
  console.error(
    `DAILY CAP: ${times.length} Spotify requests in the last 24 h (cap ${DAILY_CAP}). Next request allowed at ${new Date(next).toLocaleString()}. Stopping.`,
  );
  process.exit(3);
}

/** Waits for this process's turn, then returns. Call right before each Spotify API request. */
async function turn() {
  await acquire();
  try {
    const times = requestsLastDay();
    if (times.length >= DAILY_CAP) stopForCap(times);
    const ban = readNum(BAN);
    if (ban > Date.now()) {
      if (ban - Date.now() > MAX_WAIT_S * 1000) stopForBan(ban);
      await sleep(ban - Date.now());
    }
    const wait = readNum(LAST) + GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    writeFileSync(LAST, String(Date.now()));
    // Log the request while holding the lock, so the daily count can't be overrun by parallel processes.
    appendFileSync(LOG, `${new Date().toISOString()} request\n`);
  } finally {
    rmSync(LOCK, { recursive: true, force: true });
  }
}

/**
 * Client-credentials token source. Tokens expire after an hour, and at a 12 s gap a long run outlives one,
 * so this returns a function that fetches a token, caches it, and fetches a new one shortly before it
 * expires (or when called with `true` after a 401). Token requests go to accounts.spotify.com, not the Web API.
 */
export function clientCredentials(id, secret) {
  let token = null;
  let expires = 0;
  return async (refresh = false) => {
    if (!refresh && token && Date.now() < expires) return token;
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
      },
      body: 'grant_type=client_credentials',
    });
    if (!res.ok) throw new Error(`token: ${res.status} ${await res.text()}`);
    const j = await res.json();
    token = j.access_token;
    expires = Date.now() + (j.expires_in - 300) * 1000;
    return token;
  };
}

/**
 * GET https://api.spotify.com/v1<path>, throttled. `token` is a token string or a clientCredentials()
 * function (preferred: it renews expired tokens). Returns parsed JSON, or { err } for non-429 failures.
 */
export async function spotifyGet(path, token) {
  for (let attempt = 0; attempt < 5; attempt++) {
    await turn();
    let res;
    try {
      const bearer = typeof token === 'function' ? await token() : token;
      res = await fetch(`https://api.spotify.com/v1${path}`, { headers: { Authorization: `Bearer ${bearer}` } });
    } catch (e) {
      // A dropped connection (timeout, network down) never reached Spotify: wait a minute and retry
      // instead of losing the rest of a long batch.
      const why = e.cause?.code ?? e.message;
      console.error(`Network error (${why}); retrying in 60 s.`);
      try {
        appendFileSync(STATUS_LOG, `${new Date().toISOString()} NETWORK ${path.slice(0, 80)} | ${why}\n`);
      } catch {
        /* logging is best-effort */
      }
      await sleep(60000);
      continue;
    }
    // For a refused request, log Spotify's stated reason too (e.g. QUOTA_EXCEEDED vs a plain rate limit),
    // with the Retry-After header and the start of the response body.
    let body = '';
    let reason = '';
    if (!res.ok) {
      body = await res.text();
      try {
        const e = JSON.parse(body);
        reason = e.reason ?? e.error?.reason ?? e.error?.message ?? '';
      } catch {
        /* not JSON */
      }
    }
    try {
      const detail = res.ok
        ? ''
        : ` | reason=${reason || '-'} retry-after=${res.headers.get('retry-after') ?? '-'} body=${body.replace(/\s+/g, ' ').slice(0, 300)}`;
      appendFileSync(STATUS_LOG, `${new Date().toISOString()} ${res.status} ${path.slice(0, 80)}${detail}\n`);
    } catch {
      /* logging is best-effort */
    }
    if (res.status === 429) {
      const s = Number(res.headers.get('retry-after') ?? 5);
      const until = Date.now() + (s + 1) * 1000;
      writeFileSync(BAN, String(until));
      if (s > MAX_WAIT_S) stopForBan(until, reason);
      continue; // turn() waits out the short ban for every process
    }
    if (res.status === 401 && typeof token === 'function') {
      await token(true); // expired token: renew and retry (the retry waits its turn like any request)
      continue;
    }
    if (!res.ok) return { err: `${res.status} ${body}` };
    const j = await res.json();
    // An album's own tracks come without their album: attach it, so a cached track looks like one from /tracks.
    if (j.type === 'album') cacheAlbumTracks(j, j.tracks?.items ?? []);
    else cacheTracks(j.tracks?.items ?? (j.type === 'track' ? [j] : []));
    return j;
  }
  return { err: 'too many retries' };
}

let cache;

/** Caches tracks listed on an album page (which leaves the album out of each track) with their album attached. */
export function cacheAlbumTracks(album, tracks) {
  const { tracks: _, ...bare } = album;
  cacheTracks(tracks.map((t) => ({ ...t, album: bare, is_playable: t.is_playable })));
}

function cacheTracks(tracks) {
  if (!tracks.length) return;
  try {
    appendFileSync(CACHE, tracks.map((t) => JSON.stringify({ at: Date.now(), track: t })).join('\n') + '\n');
  } catch {
    /* the cache is best-effort */
  }
  cache?.clear();
  cache = undefined;
}

/**
 * A track from the shared cache (latest copy, fetched with the same market setting as every script uses),
 * or undefined. Set SPOTIFY_NO_CACHE=1 to always ask Spotify.
 */
export function cachedTrack(id) {
  if (process.env.SPOTIFY_NO_CACHE) return undefined;
  if (!cache) {
    cache = new Map();
    let text = '';
    try {
      text = readFileSync(CACHE, 'utf8');
    } catch {
      /* no cache yet */
    }
    for (const line of text.split('\n')) {
      if (!line) continue;
      try {
        const { track } = JSON.parse(line);
        cache.set(track.id, track);
      } catch {
        /* skip a torn line */
      }
    }
  }
  return cache.get(id);
}
