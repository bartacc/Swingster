import { songs as rawSongs } from './data/songs.ts';

/**
 * The fixed set of genres a recording can belong to, roughly in chronological order (the order the genre
 * picker shows them in). To add a genre, add it here; the picker lists every genre that has at least one
 * playable recording, so nothing else needs to change.
 */
export const GENRES = [
  'Early jazz',
  'Swing',
  'Bebop',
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
  rank: number;
  title: string;
  /** Year of composition; null for traditional tunes ("Trad." on JazzStandards.com). */
  year: number | null;
  music: string[];
  lyrics: string[];
  origin?: string;
  jazzStandardsUrl: string;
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

export interface GenreStat {
  genre: string;
  /** Tunes with at least one playable recording in this genre (a tune can count in several genres). */
  songs: number;
  recordings: number;
}

/**
 * Every genre that has at least one playable recording, in GENRES order. Derived from the catalog, so new
 * songs and genres show up without changes here. A genre missing from GENRES (only possible if the type
 * check is bypassed) is listed last rather than dropped.
 */
export function genreStats(): GenreStat[] {
  const stats = new Map<string, { songs: Set<string>; recordings: number }>();
  for (const song of songs) {
    for (const r of song.recordings) {
      if (!isPlayable(r)) continue;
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
/** Genres the player switched off. Stored as exclusions so genres added later are on by default. */
const EXCLUDED_GENRES_KEY = 'swingster.excludedGenres';

/**
 * Recordings already played in this browser session (survives reloads, not new tabs),
 * plus the genre filter (remembered across sessions).
 */
export class Session {
  private played: Set<string>;
  private excluded: Set<string>;
  private lastSongId: string | null = null;

  constructor() {
    this.played = new Set(readJson(() => sessionStorage, PLAYED_KEY));
    this.excluded = new Set(readJson(() => localStorage, EXCLUDED_GENRES_KEY));
  }

  private persist(): void {
    writeJson(() => sessionStorage, PLAYED_KEY, [...this.played]);
  }

  /** Whether a recording passes the current filter (playable and in a selected genre). */
  matches(r: Recording): boolean {
    return isPlayable(r) && !this.excluded.has(r.genre);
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

  private selected(): Recording[] {
    return songs.flatMap((s) => s.recordings.filter((r) => this.matches(r)));
  }

  /** Recordings heard this session, across all genres (what Reset session clears). */
  get playedCount(): number {
    return this.played.size;
  }

  /** Recordings in the selected genres. */
  get totalCount(): number {
    return this.selected().length;
  }

  /** Recordings in the selected genres that have been heard this session. */
  get playedSelectedCount(): number {
    return this.selected().filter((r) => this.played.has(r.id)).length;
  }

  /** Tunes with at least one recording in the selected genres. */
  get selectedSongCount(): number {
    return songs.filter((s) => s.recordings.some((r) => this.matches(r))).length;
  }

  reset(): void {
    this.played.clear();
    this.persist();
  }

  /**
   * Picks a song uniformly at random (so tunes with many versions don't dominate),
   * then one of its unplayed recordings in the selected genres. Avoids the same song twice in a row when possible.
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

function readJson(storage: () => Storage, key: string): string[] {
  try {
    const v: unknown = JSON.parse(storage().getItem(key) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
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
