// Shared, cross-process throttle for every Spotify Web API call made by the catalog scripts.
//
// Spotify bans an account for about a day when it sees bursts of requests (this happened once while
// several researchers searched at the same time). So every request, from any process, goes through here:
//  - a lock directory serializes requests across processes;
//  - a shared timestamp enforces a minimum gap between ANY two requests (SPOTIFY_GAP_MS, default 12000 ms,
//    i.e. at most 300 requests an hour in total, however many scripts are running). A 2 s gap was not
//    enough: about 770 requests in 30 minutes led to a second day-long ban, so Spotify evidently limits
//    total volume over a long window, not just bursts;
//  - a 429 response is written to a shared "ban" file that every process honours; a ban longer than two
//    minutes stops the script (retrying during a long ban only extends it).
//
// State lives in the OS temp dir (swingster-spotify/), not in the repo.

import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync, appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const DIR = join(tmpdir(), 'swingster-spotify');
const LOCK = join(DIR, 'lock');
const LAST = join(DIR, 'last-request');
const BAN = join(DIR, 'banned-until');
const LOG = join(DIR, 'requests.log');
const GAP_MS = Number(process.env.SPOTIFY_GAP_MS || 12000);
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

function stopForBan(untilMs) {
  const s = Math.round((untilMs - Date.now()) / 1000);
  console.error(
    `RATE LIMITED: Spotify asked to wait ${s}s (~${(s / 3600).toFixed(1)}h, until ${new Date(untilMs).toLocaleString()}). Stopping.`,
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

/** Waits for this process's turn, then returns. Call right before each Spotify API request. */
async function turn() {
  await acquire();
  try {
    const ban = readNum(BAN);
    if (ban > Date.now()) {
      if (ban - Date.now() > MAX_WAIT_S * 1000) stopForBan(ban);
      await sleep(ban - Date.now());
    }
    const wait = readNum(LAST) + GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    writeFileSync(LAST, String(Date.now()));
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
    const bearer = typeof token === 'function' ? await token() : token;
    const res = await fetch(`https://api.spotify.com/v1${path}`, { headers: { Authorization: `Bearer ${bearer}` } });
    try {
      appendFileSync(LOG, `${new Date().toISOString()} ${res.status} ${path.slice(0, 80)}\n`);
    } catch {
      /* logging is best-effort */
    }
    if (res.status === 429) {
      const s = Number(res.headers.get('retry-after') ?? 5);
      const until = Date.now() + (s + 1) * 1000;
      writeFileSync(BAN, String(until));
      if (s > MAX_WAIT_S) stopForBan(until);
      continue; // turn() waits out the short ban for every process
    }
    if (res.status === 401 && typeof token === 'function') {
      await token(true); // expired token: renew and retry (the retry waits its turn like any request)
      continue;
    }
    if (!res.ok) return { err: `${res.status} ${await res.text()}` };
    return res.json();
  }
  return { err: 'too many retries' };
}
