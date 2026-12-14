// The Years & genres tab: playable recordings by year recorded and by genre, as two charts that filter each
// other. Picking genres shows when they were recorded; picking decades (or years) shows their genres. The
// artist search narrows both to one artist's recordings.

import { GENRES, recordingYear } from '../src/catalog.ts';
import { searchedCredits } from './artists.ts';
import { columnChart, recordingBars, rowChart, type SongRecording } from './charts.ts';
import { allPlayable, bucketLabel, bucketOf, maxYear, minYear, yearBars } from './data.ts';
import { chip, esc, plural } from './format.ts';
import { songList } from './song-list.ts';
import { saveUrl, state, type Bucket } from './state.ts';

/** Genres with at least one playable recording, in GENRES order. */
const usedGenres = GENRES.filter((g) => allPlayable.some((x) => x.recording.genre === g));

/** "1930s–1950s", "1937, 1941", or the single bucket. Consecutive buckets are joined into ranges. */
function yearsText(years: number[], bucket: Bucket): string {
  const step = bucket === 'decade' ? 10 : 1;
  const runs: [number, number][] = [];
  for (const y of [...years].sort((a, b) => a - b)) {
    const last = runs.at(-1);
    if (last && y === last[1] + step) last[1] = y;
    else runs.push([y, y]);
  }
  return runs.map(([a, b]) => (a === b ? bucketLabel(a, bucket) : `${bucketLabel(a, bucket)}–${bucketLabel(b, bucket)}`)).join(', ');
}

export function mountExplore(el: HTMLElement, onSearch: () => void): { update(): void } {
  el.innerHTML = `
    <section class="controls">
      <label class="search"><span class="sr">Only recordings by an artist</span>
        <input id="dq" type="search" placeholder="All artists, or type one: Count Basie" autocomplete="off" spellcheck="false" /></label>
      <div class="seg" role="radiogroup" aria-label="Group years by">
        <button type="button" data-bucket="decade" role="radio">Decade</button>
        <button type="button" data-bucket="year" role="radio">Year</button>
      </div>
    </section>
    <div id="dist-chips" class="chips"></div>
    <section id="dist-answer" class="summary slim"></section>
    <section class="charts">
      <figure>
        <figcaption>By year recorded <span id="year-scope" class="muted"></span></figcaption>
        <div id="by-year"></div>
      </figure>
      <figure>
        <figcaption>By genre <span id="genre-scope" class="muted"></span></figcaption>
        <div id="by-genre"></div>
      </figure>
    </section>
    <p class="hint">Click genres to see when they were recorded, and decades or years to see their genres. Click again to
      deselect<span class="pointer-only">; shift-click a column to select a range</span>.</p>
    <section id="dist-songs"></section>`;

  const input = el.querySelector<HTMLInputElement>('#dq')!;
  const yearEl = el.querySelector<HTMLElement>('#by-year')!;
  const genreEl = el.querySelector<HTMLElement>('#by-genre')!;
  let anchor: number | null = null;

  input.addEventListener('input', () => {
    state.query = input.value;
    onSearch();
  });
  el.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const bucket = t.closest<HTMLElement>('[data-bucket]');
    if (bucket && bucket.dataset.bucket !== state.bucket) {
      // Carry the selection over: a decade becomes its years, years become the decades they fall in.
      const next = bucket.dataset.bucket as Bucket;
      const sel = [...state.years];
      state.years =
        next === 'decade'
          ? new Set(sel.map((y) => bucketOf(y, 'decade')))
          : new Set(sel.flatMap((d) => Array.from({ length: 10 }, (_, i) => d + i)).filter((y) => y >= minYear && y <= maxYear));
      state.bucket = next;
      anchor = null;
      return update();
    }
    const col = t.closest<HTMLElement>('#by-year [data-key]');
    if (col) {
      const y = Number(col.dataset.key);
      if ((e as MouseEvent).shiftKey && anchor !== null) {
        const step = state.bucket === 'decade' ? 10 : 1;
        for (let v = Math.min(anchor, y); v <= Math.max(anchor, y); v += step) state.years.add(v);
      } else if (state.years.has(y)) state.years.delete(y);
      else state.years.add(y);
      anchor = y;
      return update();
    }
    const bar = t.closest<HTMLElement>('#by-genre [data-key]');
    if (bar) {
      const g = bar.dataset.key!;
      if (state.genres.has(g)) state.genres.delete(g);
      else state.genres.add(g);
      return update();
    }
    const clear = t.closest<HTMLElement>('[data-clear]')?.dataset.clear;
    if (clear === 'genres' || clear === 'all') state.genres.clear();
    if (clear === 'years' || clear === 'all') state.years.clear();
    if (clear === 'artist' || clear === 'all') {
      state.query = input.value = '';
      return onSearch();
    }
    if (clear) update();
  });
  // Shift-click would otherwise select the page's text.
  el.addEventListener('mousedown', (e) => e.shiftKey && (e.target as HTMLElement).closest('#by-year') && e.preventDefault());

  function update(): void {
    saveUrl();
    if (input.value !== state.query) input.value = state.query;
    el.querySelectorAll<HTMLButtonElement>('[data-bucket]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.bucket === state.bucket)));

    const credits = searchedCredits();
    const base: SongRecording[] = credits ?? allPlayable;
    const inYears = (x: SongRecording) => !state.years.size || state.years.has(bucketOf(recordingYear(x.recording), state.bucket));
    const inGenres = (x: SongRecording) => !state.genres.size || state.genres.has(x.recording.genre);
    const byGenre = base.filter(inGenres);
    const byYear = base.filter(inYears);
    const both = byGenre.filter(inYears);

    const genres = usedGenres.filter((g) => state.genres.has(g));
    const yrs = yearsText([...state.years], state.bucket);
    const who = state.query.trim();

    const chips: string[] = [];
    if (who) chips.push(chip('artist', `Artist: ${who}`));
    if (genres.length) chips.push(chip('genres', genres.join(', ')));
    if (state.years.size) chips.push(chip('years', yrs));
    if (chips.length > 1) chips.push(`<button type="button" class="link" data-clear="all">Clear all</button>`);
    el.querySelector('#dist-chips')!.innerHTML = chips.length ? chips.join('') : '<span class="muted">Whole catalog · nothing selected</span>';

    const nSongs = new Set(both.map((x) => x.song.id)).size;
    const desc = [genres.length ? genres.join(', ') : '', state.years.size ? `recorded in ${yrs}` : '', who ? `by “${who}”` : ''].filter(Boolean).join(' · ');
    el.querySelector('#dist-answer')!.innerHTML = `
      <div class="answer"><b>${both.length}</b> ${both.length === 1 ? 'recording' : 'recordings'} <span class="muted">· ${plural(nSongs, 'song')}</span></div>
      <p class="muted">${desc ? `${esc(desc)}.` : 'All playable recordings in the catalog.'}${
        both.length && base.length !== both.length ? ` That is ${Math.round((both.length / base.length) * 100)}% of ${plural(base.length, 'recording')}${who ? ' by this artist' : ''}.` : ''
      }</p>`;

    el.querySelector('#year-scope')!.textContent = genres.length ? `· ${genres.join(', ')}` : '· all genres';
    el.querySelector('#genre-scope')!.textContent = state.years.size ? `· ${yrs}` : '· all years';
    const years = new Set([...state.years].map(String));
    yearEl.innerHTML = base.length
      ? columnChart(yearBars(byGenre, state.bucket), state.bucket === 'decade', { selectable: true, selected: years })
      : '<p class="muted empty">No matching recordings.</p>';
    genreEl.innerHTML = base.length
      ? rowChart(recordingBars(byYear, [...usedGenres], (r) => r.genre), { selectable: true, selected: state.genres })
      : '<p class="muted empty">No matching recordings.</p>';

    const songsEl = el.querySelector('#dist-songs')!;
    const selected = credits ? credits.filter((c) => inYears(c) && inGenres(c)) : both.map((x) => ({ ...x, kind: 'billed' as const }));
    songsEl.innerHTML = selected.length
      ? `<details class="all-songs"><summary>Show the ${plural(nSongs, 'song')} and ${plural(selected.length, 'recording')}</summary>${songList(selected)}</details>`
      : '';
  }
  return { update };
}

