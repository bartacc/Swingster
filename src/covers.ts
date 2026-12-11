// Album covers for the tunes heard this session, for the wall of sleeves (src/wall.ts).
//
// The cover of the tune playing comes from Spotify's player and is remembered here as it arrives. A cover
// not seen that way (a reload in remote mode, a tune skipped before its cover came) is fetched from Spotify's
// public oEmbed endpoint, but only for sleeves that stay on screen a moment: scrolling fast past a thousand
// sleeves fetches none of them. The newest request goes first, a few at a time.

import { fetchCover } from './theme';

const COVERS_KEY = 'swingster.covers';
/** How long the wall must hold still before covers are fetched. */
export const COVER_DWELL_MS = 150;
const AT_ONCE = 4;

/** Spotify track id → cover URL; survives reloads within the browser session, like the played list. */
const known = new Map<string, string>(readCovers());
/** Covers oEmbed had none for; not asked again until a reload. */
const missing = new Set<string>();
const inflight = new Map<string, Promise<string | null>>();
const queue: { id: string; wanted: () => boolean; done: (url: string | null) => void }[] = [];
let active = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

function readCovers(): [string, string][] {
  try {
    const v: unknown = JSON.parse(sessionStorage.getItem(COVERS_KEY) ?? '{}');
    if (!v || typeof v !== 'object' || Array.isArray(v)) return [];
    return Object.entries(v).filter((e): e is [string, string] => typeof e[1] === 'string');
  } catch {
    return [];
  }
}

export function rememberCover(spotifyId: string, url: string): void {
  if (known.get(spotifyId) === url) return;
  known.set(spotifyId, url);
  try {
    sessionStorage.setItem(COVERS_KEY, JSON.stringify(Object.fromEntries(known)));
  } catch {
    /* full or unavailable: the covers are still known until a reload */
  }
}

/**
 * Calls `done` with the track's cover URL, or null when there is none. A known cover comes back at once;
 * otherwise the request waits until no new one has come for COVER_DWELL_MS, and is dropped (`done(null)`)
 * if by then `wanted()` says the sleeve is gone.
 */
export function loadCover(spotifyId: string, wanted: () => boolean, done: (url: string | null) => void): void {
  const url = known.get(spotifyId);
  if (url || missing.has(spotifyId)) return done(url ?? null);
  queue.push({ id: spotifyId, wanted, done });
  clearTimeout(timer);
  timer = setTimeout(pump, COVER_DWELL_MS);
}

function pump(): void {
  while (active < AT_ONCE && queue.length) {
    const job = queue.pop()!;
    if (!job.wanted()) {
      job.done(null);
      continue;
    }
    active++;
    fetchOnce(job.id).then((url) => {
      active--;
      job.done(url);
      pump();
    });
  }
}

function fetchOnce(id: string): Promise<string | null> {
  let p = inflight.get(id);
  if (!p) {
    p = fetchCover(id).then((url) => {
      inflight.delete(id);
      if (url) rememberCover(id, url);
      else missing.add(id);
      return url;
    });
    inflight.set(id, p);
  }
  return p;
}
