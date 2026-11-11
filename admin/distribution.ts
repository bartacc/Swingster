// The Distribution section: playable recordings by year recorded and by genre, for the whole catalog or for
// whatever the artist search matches.

import { GENRES, isPlayable, recordingYear, songs } from '../src/catalog.ts';
import { bars, columnChart, rowChart, type SongRecording } from './charts.ts';
import { plural } from './format.ts';

export type Bucket = 'decade' | 'year';

/** Every playable recording in the catalog, with its song. */
export const allPlayable: SongRecording[] = songs.flatMap((song) => song.recordings.filter(isPlayable).map((recording) => ({ song, recording })));

const years = allPlayable.map(({ recording }) => recordingYear(recording));
const minYear = Math.min(...years);
const maxYear = Math.max(...years);

/**
 * Fills the Distribution section (`#dist-scope`, `#by-year`, `#by-genre` inside `root`) with the given
 * recordings, grouped by decade or by single year.
 */
export function renderDistribution(root: HTMLElement, items: SongRecording[], bucket: Bucket, query: string): void {
  const nSongs = new Set(items.map((i) => i.song.id)).size;
  root.querySelector('#dist-scope')!.textContent = `· ${plural(items.length, 'recording')} of ${plural(nSongs, 'song')}${query.trim() ? ` matching “${query.trim()}”` : ''}`;
  const yearEl = root.querySelector<HTMLElement>('#by-year')!;
  const genreEl = root.querySelector<HTMLElement>('#by-genre')!;
  if (items.length === 0) {
    yearEl.innerHTML = genreEl.innerHTML = '<p class="muted empty">No matching recordings.</p>';
    return;
  }

  // Years: the axis always spans the whole catalog, so a search shows where its recordings sit in jazz history.
  const decade = bucket === 'decade';
  const lo = decade ? Math.floor(minYear / 10) * 10 : minYear;
  const step = decade ? 10 : 1;
  const keys: string[] = [];
  for (let y = lo; y <= maxYear; y += step) keys.push(String(y));
  const yearBars = bars(
    items,
    keys,
    (r) => String(decade ? Math.floor(recordingYear(r) / 10) * 10 : recordingYear(r)),
    (k) => (decade ? k : Number(k) % 10 === 0 ? k : ''),
    (k) => (decade ? `${k}s` : k),
  );
  yearEl.innerHTML = columnChart(yearBars, decade);

  const genreBars = bars(items, [...GENRES], (r) => r.genre, () => '').filter((b, i) => b.recordings > 0 || allPlayable.some((x) => x.recording.genre === GENRES[i]));
  genreEl.innerHTML = rowChart(genreBars);
}

