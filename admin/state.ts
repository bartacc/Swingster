// The dashboard's state, shared by all tabs and kept in the URL so every view can be bookmarked or shared.

import type { Mode } from './credits.ts';
import { christmasOnly, danceableOnly, liveOnly } from './scope.ts';

export type View = 'songs' | 'dist' | 'artists' | 'albums';
export type Bucket = 'decade' | 'year';
export type SongSort = 'most' | 'fewest' | 'rank';
export type AlbumSort = 'songs' | 'title' | 'year';
/** Which songs the Songs table lists: '' = songs with recordings, 'all', or an exact recording count ('0', '5'…). */
export type CountFilter = string;
/** Songs by the status of their first recording: on Spotify, known but not on Spotify, or not known. */
export type OrigFilter = '' | 'spotify' | 'missing' | 'unknown';

const p = new URLSearchParams(location.search);
const list = (k: string) => (p.get(k) ?? '').split(',').filter(Boolean);
const oneOf = <T extends string>(v: string | null, options: readonly T[], fallback: T): T => (options.includes(v as T) ? (v as T) : fallback);

export const state = {
  view: oneOf(p.get('view'), ['songs', 'dist', 'artists', 'albums'] as const, 'songs') as View,
  // Artists (also filters Years & genres)
  query: p.get('q') ?? '',
  mode: (p.get('mode') === 'all' ? 'all' : 'billed') as Mode,
  showAllArtists: false,
  // Years & genres
  bucket: (p.get('by') === 'year' ? 'year' : 'decade') as Bucket,
  genres: new Set(list('g')),
  /** Selected years, as the first year of each selected bucket (1930 = the 1930s in decade mode). */
  years: new Set(list('y').map(Number).filter(Number.isFinite)),
  // Songs
  songQuery: p.get('sq') ?? '',
  sort: oneOf(p.get('sort'), ['most', 'fewest', 'rank'] as const, 'most') as SongSort,
  count: (p.get('n') ?? '') as CountFilter,
  orig: oneOf(p.get('orig'), ['', 'spotify', 'missing', 'unknown'] as const, '') as OrigFilter,
  showAllSongs: false,
  // Albums
  albumQuery: p.get('aq') ?? '',
  albumSort: oneOf(p.get('asort'), ['songs', 'title', 'year'] as const, 'songs') as AlbumSort,
  showAllAlbums: false,
  /** Every tab counts live recordings only (set from the header; changing it reloads the page). */
  live: liveOnly,
  /** Every tab counts danceable recordings only (set from the header; changing it reloads the page). */
  dance: danceableOnly,
  /** Every tab counts Christmas recordings only (set from the header; changing it reloads the page). */
  xmas: christmasOnly,
};

/** Writes the state into the URL, leaving defaults out. */
export function saveUrl(): void {
  const url = new URL(location.href);
  const set = (k: string, v: string, def = '') => (v && v !== def ? url.searchParams.set(k, v) : url.searchParams.delete(k));
  set('view', state.view, 'songs');
  set('q', state.query.trim());
  set('mode', state.mode, 'billed');
  set('by', state.bucket, 'decade');
  set('g', [...state.genres].join(','));
  set('y', [...state.years].sort((a, b) => a - b).join(','));
  set('sq', state.songQuery.trim());
  set('sort', state.sort, 'most');
  set('n', state.count);
  set('orig', state.orig);
  set('aq', state.albumQuery.trim());
  set('asort', state.albumSort, 'songs');
  set('live', state.live ? '1' : '');
  set('dance', state.dance ? '1' : '');
  set('xmas', state.xmas ? '1' : '');
  history.replaceState(null, '', url);
}
