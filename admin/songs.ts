// The Songs tab: how many recordings each song has, which songs have their original recording on Spotify, and
// for any one song when its recordings were made.
//
// The two charts filter each other and the table: picking a recording count shows how many of those songs have
// their original on Spotify, and picking a first-recording status shows how many recordings those songs have.

import { recordingYear } from '../src/catalog.ts';
import { columnChart, rowChart, type Bar } from './charts.ts';
import { normalize } from './credits.ts';
import { ORIG_LABEL, ORIG_SHORT, songInfos, yearBars, type OrigStatus, type SongInfo } from './data.ts';
import { chip, esc, plural } from './format.ts';
import { saveUrl, state } from './state.ts';

const PAGE = 100;
const withRecs = songInfos.filter((s) => s.recordings.length > 0);
const counts = withRecs.map((s) => s.recordings.length).sort((a, b) => a - b);
const median = counts.length ? counts[Math.floor((counts.length - 1) / 2)] : 0;
const maxCount = counts.at(-1) ?? 0;
const origOnSpotify = withRecs.filter((s) => s.orig === 'spotify').length;

const countMatches = (s: SongInfo, c: string) => (c === 'all' ? true : c === '' ? s.recordings.length > 0 : s.recordings.length === Number(c));
const countLabel = (c: string) => (c === 'all' ? 'all songs' : c === '' ? 'songs with recordings' : c === '0' ? 'songs with no recordings' : `songs with ${plural(Number(c), 'recording')}`);

export function mountSongs(el: HTMLElement): { update(): void } {
  el.innerHTML = `
    <section class="cards">
      <button type="button" class="card" data-count="">
        <b>${withRecs.length}</b><span>songs with recordings</span><small>of the ${songInfos.length} in the catalog</small>
      </button>
      <button type="button" class="card" data-count="0">
        <b>${songInfos.length - withRecs.length}</b><span>songs with no recordings yet</span><small>not matched on Spotify</small>
      </button>
      <button type="button" class="card" data-orig="spotify">
        <b>${origOnSpotify}</b><span>songs with the original recording on Spotify</span>
        <small>${withRecs.length ? Math.round((origOnSpotify / withRecs.length) * 100) : 0}% of songs with recordings</small>
      </button>
      <div class="card">
        <b>${median}</b><span>recordings per song (median)</span><small>${counts.length ? `${counts[0]}–${maxCount} per song` : '—'}</small>
      </div>
    </section>
    <section class="charts two">
      <figure>
        <figcaption>Songs by number of recordings <span id="hist-scope" class="muted"></span></figcaption>
        <div id="hist"></div>
      </figure>
      <figure>
        <figcaption>First recording <span id="orig-scope" class="muted"></span></figcaption>
        <div id="orig"></div>
        <p class="hint">Click a column or a bar to list those songs below. “Original” is the tune’s first recording,
          marked <em>documented</em> or <em>earliest known</em> in the research notes.</p>
      </figure>
    </section>
    <section class="controls">
      <label class="search"><span class="sr">Search songs</span>
        <input id="sq" type="search" placeholder="Search a song title" autocomplete="off" spellcheck="false" /></label>
      <div class="seg" role="radiogroup" aria-label="Sort songs">
        <button type="button" data-sort="most" role="radio">Most recordings</button>
        <button type="button" data-sort="fewest" role="radio">Fewest</button>
        <button type="button" data-sort="rank" role="radio">Rank</button>
      </div>
    </section>
    <div id="song-filters" class="chips"></div>
    <section id="song-list"></section>`;

  const histEl = el.querySelector<HTMLElement>('#hist')!;
  const origEl = el.querySelector<HTMLElement>('#orig')!;
  const listEl = el.querySelector<HTMLElement>('#song-list')!;
  const filtersEl = el.querySelector<HTMLElement>('#song-filters')!;
  const input = el.querySelector<HTMLInputElement>('#sq')!;
  input.value = state.songQuery;

  const changed = () => {
    state.showAllSongs = false;
    update();
  };
  input.addEventListener('input', () => {
    state.songQuery = input.value;
    changed();
  });
  el.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const card = t.closest<HTMLElement>('.card[data-count], .card[data-orig]');
    if (card) {
      if (card.dataset.count !== undefined) {
        state.count = card.dataset.count;
        state.orig = '';
      } else {
        state.count = '';
        state.orig = state.orig === card.dataset.orig ? '' : (card.dataset.orig as OrigStatus);
      }
      changed();
      listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const col = t.closest<HTMLElement>('#hist [data-key]');
    if (col) {
      state.count = state.count === col.dataset.key ? '' : col.dataset.key!;
      return changed();
    }
    const bar = t.closest<HTMLElement>('#orig [data-key]');
    if (bar) {
      state.orig = state.orig === bar.dataset.key ? '' : (bar.dataset.key as OrigStatus);
      return changed();
    }
    const sort = t.closest<HTMLElement>('[data-sort]');
    if (sort) {
      state.sort = sort.dataset.sort as typeof state.sort;
      return changed();
    }
    const clear = t.closest<HTMLElement>('[data-clear]');
    if (clear) {
      const k = clear.dataset.clear;
      if (k === 'count') state.count = '';
      if (k === 'orig') state.orig = '';
      if (k === 'sq') state.songQuery = input.value = '';
      if (k === 'all-songs') state.count = 'all';
      return changed();
    }
    if (t.closest('#show-all-songs')) {
      state.showAllSongs = true;
      renderList(current);
    }
  });
  // A song's chart and recordings are built only when its row is opened.
  listEl.addEventListener(
    'toggle',
    (e) => {
      const d = e.target as HTMLDetailsElement;
      if (!d.open || d.dataset.filled) return;
      const info = songInfos.find((s) => s.song.id === d.dataset.id);
      if (!info) return;
      d.querySelector('.detail')!.innerHTML = songDetail(info);
      d.dataset.filled = '1';
    },
    true,
  );

  let current: SongInfo[] = [];

  function update(): void {
    saveUrl();
    el.querySelectorAll<HTMLElement>('[data-sort]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.sort === state.sort)));
    el.querySelectorAll<HTMLElement>('.card[data-count]').forEach((b) => b.classList.toggle('on', !state.orig && state.count === b.dataset.count));
    el.querySelectorAll<HTMLElement>('.card[data-orig]').forEach((b) => b.classList.toggle('on', state.orig === b.dataset.orig && state.count === ''));

    const q = normalize(state.songQuery);
    const byTitle = songInfos.filter((s) => !q || normalize(s.song.title).includes(q));

    // Histogram: songs with recordings (and the chosen first-recording status) by recording count.
    const histItems = byTitle.filter((s) => s.recordings.length > 0 && (!state.orig || s.orig === state.orig));
    const histBars: Bar[] = [];
    for (let n = 1; n <= maxCount; n++) {
      const k = histItems.filter((s) => s.recordings.length === n).length;
      histBars.push({ key: String(n), label: plural(n, 'recording'), tick: String(n), value: k, tip: `${plural(n, 'recording')}: ${plural(k, 'song')}` });
    }
    el.querySelector('#hist-scope')!.textContent = `· ${plural(histItems.length, 'song')}${state.orig ? `, ${ORIG_LABEL[state.orig].toLowerCase()}` : ''}`;
    histEl.innerHTML = maxCount ? columnChart(histBars, true, { selectable: true, values: true, selected: new Set(state.count ? [state.count] : []) }) : '<p class="muted empty">No recordings yet.</p>';

    // First-recording status of the songs with the chosen recording count.
    const origItems = byTitle.filter((s) => countMatches(s, state.count));
    const origBars: Bar[] = (['spotify', 'missing', 'unknown'] as const).map((o) => {
      const k = origItems.filter((s) => s.orig === o).length;
      const share = origItems.length ? Math.round((k / origItems.length) * 100) : 0;
      return { key: o, label: ORIG_SHORT[o], tick: '', value: k, tip: `${ORIG_LABEL[o]}: ${plural(k, 'song')} (${share}%)` };
    });
    el.querySelector('#orig-scope')!.textContent = `· ${countLabel(state.count)} (${origItems.length})`;
    origEl.innerHTML = rowChart(origBars, { selectable: true, selected: new Set(state.orig ? [state.orig] : []) });

    current = origItems.filter((s) => !state.orig || s.orig === state.orig);
    const dir = state.sort === 'fewest' ? 1 : -1;
    current.sort((a, b) => (state.sort === 'rank' ? 0 : dir * (a.recordings.length - b.recordings.length)) || a.song.rank - b.song.rank);

    const chips: string[] = [];
    if (state.count) chips.push(chip('count', countLabel(state.count)));
    if (state.orig) chips.push(chip('orig', ORIG_LABEL[state.orig]));
    if (state.songQuery.trim()) chips.push(chip('sq', `“${state.songQuery.trim()}”`));
    filtersEl.innerHTML = `<span class="muted">${plural(current.length, 'song')}${chips.length ? '' : ` with recordings · <button type="button" class="link" data-clear="all-songs">show all ${songInfos.length}</button>`}</span>${chips.join('')}`;
    renderList(current);
  }

  function renderList(rows: SongInfo[]): void {
    if (!rows.length) {
      listEl.innerHTML = '<p class="muted">No songs match.</p>';
      return;
    }
    const shown = state.showAllSongs ? rows : rows.slice(0, PAGE);
    listEl.innerHTML = `
      <div class="row songrow head"><span class="pos">Rank</span><span>Song</span><span class="num">Recs</span><span class="num span">Recorded</span><span class="orig">Original</span></div>
      ${shown
        .map(
          (s) => `
        <details data-id="${esc(s.song.id)}">
          <summary class="row songrow">
            <span class="pos">#${s.song.rank}</span>
            <span class="name">${esc(s.song.title)}<small>${s.song.year ?? 'Trad.'}${s.song.music.length ? ` · ${esc(s.song.music.join(', '))}` : ''}</small></span>
            <span class="num">${s.recordings.length || '<span class="muted">0</span>'}</span>
            <span class="num span muted">${s.first === undefined ? '' : s.first === s.last ? s.first : `${s.first}–${s.last}`}</span>
            <span class="orig"><span class="status ${s.orig}">${s.orig === 'spotify' ? 'On Spotify' : s.orig === 'missing' ? 'Not on Spotify' : 'Unknown'}</span></span>
          </summary>
          <div class="detail"></div>
        </details>`,
        )
        .join('')}
      ${rows.length > shown.length ? `<button id="show-all-songs" class="more" type="button">Show all ${rows.length} songs</button>` : ''}`;
  }

  input.addEventListener('keydown', (e) => e.key === 'Escape' && ((input.value = state.songQuery = ''), changed()));
  return { update };
}

/** One song's recording years on the catalog-wide decade axis, its first recording and its recordings. */
function songDetail(s: SongInfo): string {
  const fr = s.song.firstRecording;
  const first = fr
    ? `<p class="first"><b>First recording:</b> ${esc(fr.performer)}, ${esc(fr.recorded)} <span class="muted">(${fr.certainty === 'documented' ? 'documented' : 'earliest known'})</span> ·
        <span class="status ${s.orig}">${s.orig === 'spotify' ? 'On Spotify' : 'Not on Spotify'}</span></p>`
    : '<p class="first muted">No source dates the first recording.</p>';
  if (!s.recordings.length) return `${first}<p class="muted">No recordings matched on Spotify yet.</p>`;
  const items = s.recordings.map((recording) => ({ song: s.song, recording }));
  return `
    ${first}
    <figure class="song-years"><figcaption>${plural(s.recordings.length, 'recording')} by decade recorded</figcaption>${columnChart(yearBars(items, 'decade'), true)}</figure>
    <ul class="recs">${s.recordings
      .map(
        (r) => `
      <li>
        <span class="yr">${recordingYear(r)}</span>
        <span>${esc(r.performer)}${r.isFirstRecording ? ' <span class="status spotify">first recording</span>' : ''}${r.live ? ' <span class="status live">live</span>' : ''}${r.danceable ? ' <span class="status dance">danceable</span>' : ''}${r.christmas ? ' <span class="status xmas">Christmas</span>' : ''}</span>
        <span class="meta">${esc(r.genre)} · <a href="https://open.spotify.com/track/${esc(r.spotifyId)}" target="_blank" rel="noreferrer">Spotify</a></span>
      </li>`,
      )
      .join('')}</ul>
    ${s.song.jazzStandardsUrl ? `<p class="muted small"><a href="${esc(s.song.jazzStandardsUrl)}" target="_blank" rel="noreferrer">JazzStandards.com page</a></p>` : ''}`;
}
