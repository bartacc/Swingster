import { songs as rawSongs } from './data/songs.ts';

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

const PLAYED_KEY = 'swingster.played';

/** Recordings already played in this browser session (survives reloads, not new tabs). */
export class Session {
  private played: Set<string>;
  private lastSongId: string | null = null;

  constructor() {
    let ids: string[] = [];
    try {
      ids = JSON.parse(sessionStorage.getItem(PLAYED_KEY) ?? '[]');
    } catch {
      /* ignore */
    }
    this.played = new Set(ids);
  }

  private persist(): void {
    try {
      sessionStorage.setItem(PLAYED_KEY, JSON.stringify([...this.played]));
    } catch {
      /* ignore */
    }
  }

  markPlayed(recordingId: string): void {
    this.played.add(recordingId);
    this.persist();
  }

  get playedCount(): number {
    return this.played.size;
  }

  get totalCount(): number {
    return songs.reduce((n, s) => n + s.recordings.filter((r) => r.spotifyId).length, 0);
  }

  reset(): void {
    this.played.clear();
    this.persist();
  }

  /**
   * Picks a song uniformly at random (so tunes with many versions don't dominate),
   * then one of its unplayed recordings. Avoids the same song twice in a row when possible.
   */
  next(): Pick | null {
    const candidates = songs
      .map((song) => ({ song, left: song.recordings.filter((r) => r.spotifyId && !this.played.has(r.id)) }))
      .filter((c) => c.left.length > 0);
    if (candidates.length === 0) return null;
    const pool = candidates.length > 1 ? candidates.filter((c) => c.song.id !== this.lastSongId) : candidates;
    const { song, left } = pool[Math.floor(Math.random() * pool.length)];
    const recording = left[Math.floor(Math.random() * left.length)];
    this.lastSongId = song.id;
    return { song, recording };
  }
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function formatDate(d: string): string {
  const [y, m, day] = d.split('-');
  if (day) return `${MONTHS[Number(m) - 1]} ${Number(day)}, ${y}`;
  if (m) return `${MONTHS[Number(m) - 1]} ${y}`;
  return y;
}
