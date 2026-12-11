// Catalog data the dashboard's views share: every playable recording, per-song summaries and year buckets.

import { recordingYear, songs, type Recording, type Song } from '../src/catalog.ts';
import { recordingBars, type Bar, type SongRecording } from './charts.ts';
import { inScope } from './scope.ts';
import type { Bucket } from './state.ts';

/** Every playable recording in the catalog (live ones only when the live switch is on), with its song. */
export const allPlayable: SongRecording[] = songs.flatMap((song) => song.recordings.filter(inScope).map((recording) => ({ song, recording })));

const years = allPlayable.map(({ recording }) => recordingYear(recording));
export const minYear = Math.min(...years);
export const maxYear = Math.max(...years);

/** First year of the bucket a year falls in: 1937 → 1930 by decade, 1937 by year. */
export const bucketOf = (year: number, bucket: Bucket) => (bucket === 'decade' ? Math.floor(year / 10) * 10 : year);
export const bucketLabel = (start: number, bucket: Bucket) => (bucket === 'decade' ? `${start}s` : String(start));

/** Every bucket from the catalog's earliest to its latest recording, so the axis is the same in every view. */
export function yearKeys(bucket: Bucket): string[] {
  const keys: string[] = [];
  for (let y = bucketOf(minYear, bucket); y <= maxYear; y += bucket === 'decade' ? 10 : 1) keys.push(String(y));
  return keys;
}

/** Recordings per year bucket, on the catalog-wide axis. */
export function yearBars(items: SongRecording[], bucket: Bucket): Bar[] {
  const decade = bucket === 'decade';
  return recordingBars(
    items,
    yearKeys(bucket),
    (r) => String(bucketOf(recordingYear(r), bucket)),
    (k) => (decade ? k : Number(k) % 10 === 0 ? k : ''),
    (k) => bucketLabel(Number(k), bucket),
  );
}

export type OrigStatus = 'spotify' | 'missing' | 'unknown';

export interface SongInfo {
  song: Song;
  /** Playable recordings, oldest first. */
  recordings: Recording[];
  /** Whether the song's first recording is one of its playable recordings, known but missing, or not known. */
  orig: OrigStatus;
  first?: number;
  last?: number;
}

export const songInfos: SongInfo[] = songs.map((song) => {
  const recordings = song.recordings.filter(inScope).sort((a, b) => a.recorded.localeCompare(b.recorded));
  const orig: OrigStatus = recordings.some((r) => r.isFirstRecording) ? 'spotify' : song.firstRecording ? 'missing' : 'unknown';
  const ys = recordings.map(recordingYear);
  return { song, recordings, orig, first: ys.length ? Math.min(...ys) : undefined, last: ys.length ? Math.max(...ys) : undefined };
});

export const ORIG_LABEL: Record<OrigStatus, string> = {
  spotify: 'Original on Spotify',
  missing: 'Original known, not on Spotify',
  unknown: 'Original not known',
};

/** Labels for the first-recording chart, whose caption already says "First recording". */
export const ORIG_SHORT: Record<OrigStatus, string> = { spotify: 'On Spotify', missing: 'Known, not on Spotify', unknown: 'Not known' };
