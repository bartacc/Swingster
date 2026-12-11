import { songs as rawSongs } from './data/songs.ts';

/**
 * The fixed set of genres a recording can belong to, roughly in chronological order (the order the genre
 * picker shows them in). To add a genre, add it here; the picker lists every genre that has at least one
 * playable recording, so nothing else needs to change.
 */
export const GENRES = [
  'Early jazz',
  'Swing',
  'Swing (modern)',
  'Jump blues',
  'Rhythm and blues',
  'Bebop',
  'Latin jazz',
  'Cool jazz',
  'Hard bop',
  'Soul jazz',
  'Modal & post-bop',
  'Mainstream jazz',
  'Avant-garde & free jazz',
  'Contemporary jazz',
  'Vocal jazz',
  'Other',
] as const;

export type Genre = (typeof GENRES)[number];

export interface Recording {
  /** Stable id, unique across the catalog. */
  id: string;
  spotifyId: string;
  performer: string;
  /** Key sidemen / featured players, optional. */
  personnel?: string;
  /** Original recording date: "YYYY-MM-DD", "YYYY-MM" or "YYYY", as precisely as it's documented. */
  recorded: string;
  /**
   * True when no session date is known and `recorded` holds the date the recording was first released
   * (its original issue, never a reissue). Shown as "Released" instead of "Recorded".
   */
  dateIsRelease?: boolean;
  location?: string;
  /** Record or album the recording was first issued on (not a later reissue). */
  originalRelease?: string;
  /** One of GENRES; used by the genre filter. Classified by the band's style, even when there's a vocal. */
  genre: Genre;
  /** Free-text description of the style, more detailed than the genre (e.g. "Hard bop (live)"). */
  style: string;
  isFirstRecording?: boolean;
  note?: string;
  /** Where the recording date/details come from. */
  sources: string[];
}

export interface Source {
  label: string;
  url: string;
}

export interface FirstRecording {
  performer: string;
  recorded: string;
  /** "documented": sources name it as the first recording. "earliest-known": the earliest dated one we found. */
  certainty: 'documented' | 'earliest-known';
  note?: string;
}

export interface Song {
  id: string;
  /** Position on JazzStandards.com's list (1–1000); 1001 and up for tunes added from outside that list. */
  rank: number;
  title: string;
  /** Year of composition; null for traditional tunes ("Trad." on JazzStandards.com). */
  year: number | null;
  music: string[];
  lyrics: string[];
  origin?: string;
  /** Missing for tunes that aren't on JazzStandards.com (rank 1001 and up). */
  jazzStandardsUrl?: string;
  /** null when no source dates the first recording; the reveal card then says it's unknown. */
  firstRecording: FirstRecording | null;
  facts: string[];
  sources: Source[];
  recordings: Recording[];
}

export const songs: Song[] = rawSongs;

export interface Pick {
  song: Song;
  recording: Recording;
}

/** A recording the game can play (it has a matched Spotify track). */
export function isPlayable(r: Recording): boolean {
  return Boolean(r.spotifyId);
}

/** Year a recording was made, from its `recorded` date ("YYYY…"). */
export function recordingYear(r: Recording): number {
  return Number(r.recorded.slice(0, 4));
}

export interface YearBounds {
  min: number;
  max: number;
}

let bounds: YearBounds | null | undefined;

/**
 * Earliest and latest recording year among playable recordings, derived from the catalog so the year
 * filter's limits follow whatever songs are added. null when nothing is playable.
 */
export function yearBounds(): YearBounds | null {
  if (bounds !== undefined) return bounds;
  let min = Infinity;
  let max = -Infinity;
  for (const song of songs) {
    for (const r of song.recordings) {
      if (!isPlayable(r)) continue;
      const y = recordingYear(r);
      if (!Number.isFinite(y)) continue;
      min = Math.min(min, y);
      max = Math.max(max, y);
    }
  }
  bounds = Number.isFinite(min) ? { min, max } : null;
  return bounds;
}

export interface GenreStat {
  genre: string;
  /** Tunes with at least one playable recording in this genre (a tune can count in several genres). */
  songs: number;
  recordings: number;
}

/**
 * Every genre that has at least one playable recording (and passes `include`, if given), in GENRES order. Derived from the catalog, so new
 * songs and genres show up without changes here. A genre missing from GENRES (only possible if the type
 * check is bypassed) is listed last rather than dropped.
 */
export function genreStats(include: (r: Recording) => boolean = () => true): GenreStat[] {
  const stats = new Map<string, { songs: Set<string>; recordings: number }>();
  for (const song of songs) {
    for (const r of song.recordings) {
      if (!isPlayable(r) || !include(r)) continue;
      const s = stats.get(r.genre) ?? { songs: new Set(), recordings: 0 };
      s.songs.add(song.id);
      s.recordings++;
      stats.set(r.genre, s);
    }
  }
  const order = (g: string) => {
    const i = (GENRES as readonly string[]).indexOf(g);
    return i === -1 ? GENRES.length : i;
  };
  return [...stats]
    .map(([genre, s]) => ({ genre, songs: s.songs.size, recordings: s.recordings }))
    .sort((a, b) => order(a.genre) - order(b.genre) || a.genre.localeCompare(b.genre));
}

const PLAYED_KEY = 'swingster.played';
/** Recordings Spotify refused to play this session: they stay played (so they aren't tried again) but unheard. */
const UNPLAYABLE_KEY = 'swingster.unplayable';
/** Genres the player switched off. Stored as exclusions so genres added later are on by default. */
const EXCLUDED_GENRES_KEY = 'swingster.excludedGenres';
/**
 * Year range as {from, to}; either end is null when it's at the catalog's limit, so a range left open
 * at an end keeps covering recordings added later outside the current bounds.
 */
const YEAR_RANGE_KEY = 'swingster.yearRange';

interface StoredYearRange {
  from: number | null;
  to: number | null;
}

/**
 * Recordings already played in this browser session (survives reloads, not new tabs),
 * plus the genre and year filters (remembered across sessions).
 */
export class Session {
  private played: Set<string>;
  private unplayable: Set<string>;
  private excluded: Set<string>;
  private yearRange: StoredYearRange;
  private lastSongId: string | null = null;

  constructor() {
    this.played = new Set(readJson(() => sessionStorage, PLAYED_KEY));
    this.unplayable = new Set(readJson(() => sessionStorage, UNPLAYABLE_KEY));
    this.excluded = new Set(readJson(() => localStorage, EXCLUDED_GENRES_KEY));
    this.yearRange = readYearRange();
  }

  private persist(): void {
    writeJson(() => sessionStorage, PLAYED_KEY, [...this.played]);
    writeJson(() => sessionStorage, UNPLAYABLE_KEY, [...this.unplayable]);
  }

  /** Whether a recording passes the current filters (playable, in a selected genre and in the year range). */
  matches(r: Recording): boolean {
    return isPlayable(r) && !this.excluded.has(r.genre) && this.inYearRange(r);
  }

  /** Whether a recording was made within the selected years (ignores the genre filter). */
  inYearRange(r: Recording): boolean {
    const y = recordingYear(r);
    const { from, to } = this.yearRange;
    return (from === null || y >= from) && (to === null || y <= to);
  }

  /** First year of the selected range, clamped to the catalog's bounds. */
  get yearFrom(): number {
    const b = yearBounds();
    if (!b) return NaN;
    return clamp(this.yearRange.from ?? b.min, b.min, b.max);
  }

  /** Last year of the selected range, clamped to the catalog's bounds. */
  get yearTo(): number {
    const b = yearBounds();
    if (!b) return NaN;
    return clamp(this.yearRange.to ?? b.max, b.min, b.max);
  }

  /** Whether the year range excludes any year of the catalog. */
  get isYearFiltered(): boolean {
    const b = yearBounds();
    return b !== null && (this.yearFrom > b.min || this.yearTo < b.max);
  }

  /** Sets the year range (inclusive). An end at the catalog's limit is stored as open. */
  setYearRange(from: number, to: number): void {
    const b = yearBounds();
    if (!b) return;
    if (from > to) [from, to] = [to, from];
    from = clamp(Math.round(from), b.min, b.max);
    to = clamp(Math.round(to), b.min, b.max);
    this.yearRange = { from: from <= b.min ? null : from, to: to >= b.max ? null : to };
    try {
      localStorage.setItem(YEAR_RANGE_KEY, JSON.stringify(this.yearRange));
    } catch {
      /* ignore */
    }
  }

  isGenreSelected(genre: string): boolean {
    return !this.excluded.has(genre);
  }

  setGenreSelected(genre: string, selected: boolean): void {
    if (selected) this.excluded.delete(genre);
    else this.excluded.add(genre);
    writeJson(() => localStorage, EXCLUDED_GENRES_KEY, [...this.excluded]);
  }

  markPlayed(recordingId: string): void {
    this.played.add(recordingId);
    this.persist();
  }

  /** A played recording Spotify wouldn't play: it isn't tried again, and isn't listed as heard. */
  markUnplayable(recordingId: string): void {
    this.unplayable.add(recordingId);
    this.persist();
  }

  /** The recordings heard this session, oldest first: the order they were played in. */
  history(): Pick[] {
    const picks = pickIndex();
    return [...this.played].flatMap((id) => {
      const p = picks.get(id);
      return p && !this.unplayable.has(id) ? [p] : [];
    });
  }

  private selected(): Recording[] {
    return songs.flatMap((s) => s.recordings.filter((r) => this.matches(r)));
  }

  /** Recordings heard this session, across all genres (what Reset session clears). */
  get playedCount(): number {
    return this.played.size;
  }

  /** Recordings matching the filters. */
  get totalCount(): number {
    return this.selected().length;
  }

  /** Recordings matching the filters that have been heard this session. */
  get playedSelectedCount(): number {
    return this.selected().filter((r) => this.played.has(r.id)).length;
  }

  /** Tunes with at least one recording matching the filters. */
  get selectedSongCount(): number {
    return songs.filter((s) => s.recordings.some((r) => this.matches(r))).length;
  }

  reset(): void {
    this.played.clear();
    this.unplayable.clear();
    this.persist();
  }

  /**
   * Picks a song uniformly at random (so tunes with many versions don't dominate),
   * then one of its unplayed recordings matching the filters. Avoids the same song twice in a row when possible.
   */
  next(): Pick | null {
    const candidates = songs
      .map((song) => ({ song, left: song.recordings.filter((r) => this.matches(r) && !this.played.has(r.id)) }))
      .filter((c) => c.left.length > 0);
    if (candidates.length === 0) return null;
    const pool = candidates.length > 1 ? candidates.filter((c) => c.song.id !== this.lastSongId) : candidates;
    const { song, left } = pool[Math.floor(Math.random() * pool.length)];
    const recording = left[Math.floor(Math.random() * left.length)];
    this.lastSongId = song.id;
    return { song, recording };
  }
}

let index: Map<string, Pick> | undefined;

/** Every recording in the catalog by id, with its tune. */
function pickIndex(): Map<string, Pick> {
  index ??= new Map(songs.flatMap((song) => song.recordings.map((recording) => [recording.id, { song, recording }] as const)));
  return index;
}

function readJson(storage: () => Storage, key: string): string[] {
  try {
    const v: unknown = JSON.parse(storage().getItem(key) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function readYearRange(): StoredYearRange {
  const end = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
  try {
    const v: unknown = JSON.parse(localStorage.getItem(YEAR_RANGE_KEY) ?? 'null');
    if (v && typeof v === 'object') {
      const { from, to } = v as Record<string, unknown>;
      return { from: end(from), to: end(to) };
    }
  } catch {
    /* ignore */
  }
  return { from: null, to: null };
}

function writeJson(storage: () => Storage, key: string, value: string[]): void {
  try {
    storage().setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function formatDate(d: string): string {
  const [y, m, day] = d.split('-');
  if (day) return `${MONTHS[Number(m) - 1]} ${Number(day)}, ${y}`;
  if (m) return `${MONTHS[Number(m) - 1]} ${y}`;
  return y;
}
