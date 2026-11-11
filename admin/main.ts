// Read-only admin dashboard: how many supported songs each artist is credited on. Served by its own Vite
// config (vite.admin.config.ts); the player app neither links to it nor serves it.

import './style.css';
import { GENRES, isPlayable, songs, recordingYear, type Recording, type Song } from '../src/catalog.ts';
import { buildArtists, matchesQuery, normalize, tally, type Artist, type Credit } from './credits.ts';

type Mode = 'billed' | 'all';
type Bucket = 'decade' | 'year';

const PAGE = 100;
const artists = buildArtists();
const params = new URLSearchParams(location.search);
const state = {
  query: params.get('q') ?? '',
  mode: (params.get('mode') === 'all' ? 'all' : 'billed') as Mode,
  showAll: false,
  bucket: (params.get('by') === 'year' ? 'year' : 'decade') as Bucket,
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function creditsFor(a: Artist): Credit[] {
  return state.mode === 'billed' ? a.credits.filter((c) => c.kind === 'billed') : a.credits;
}

const root = document.querySelector<HTMLDivElement>('#admin')!;
const playable = songs.flatMap((s) => s.recordings.filter(isPlayable));
const allPlayable = songs.flatMap((song) => song.recordings.filter(isPlayable).map((recording) => ({ song, recording })));
const playableSongs = songs.filter((s) => s.recordings.some(isPlayable)).length;

root.innerHTML = `
  <header class="top">
    <div class="brand">Swingster <span>admin</span></div>
    <span class="badge">Read-only</span>
  </header>
  <section class="stats">
    <div><b>${playableSongs}</b><span>supported songs</span></div>
    <div><b>${playable.length}</b><span>playable recordings</span></div>
    <div><b id="artist-count"></b><span>credited artists</span></div>
  </section>
  <section class="controls">
    <label class="search">
      <span class="sr">Search artists</span>
      <input id="q" type="search" placeholder="Search an artist, e.g. Count Basie" autocomplete="off" spellcheck="false" />
    </label>
    <div class="seg" role="radiogroup" aria-label="Which credits count">
      <button type="button" data-mode="billed" role="radio">Billed</button>
      <button type="button" data-mode="all" role="radio">Billed + featured</button>
    </div>
    <div class="help">
      <button type="button" class="help-btn" aria-label="What do Billed and Billed + featured mean?" aria-describedby="explain">?</button>
      <div id="explain" class="explain" role="tooltip">
        <p><b>Billed</b> counts only the artists named in a recording’s main credit.
          “Ella Fitzgerald with Count Basie and His Orchestra” counts for Ella Fitzgerald and for Count Basie.
          A singer or sideman named only in brackets or in the band line-up doesn’t count.</p>
        <p><b>Billed + featured</b> also counts singers and sidemen who aren’t in the main credit.
          Billie Holiday counts for “Artie Shaw and His Orchestra (Billie Holiday, vocal)”, and Teddy Wilson counts for a
          Benny Goodman Trio record whose line-up lists “Teddy Wilson, piano”. Use it to find everything someone plays or
          sings on; the artist rows mark those recordings “featured”.</p>
      </div>
    </div>
  </section>
  <section class="dist" aria-labelledby="dist-title">
    <div class="dist-head">
      <h2 id="dist-title">Distribution <span id="dist-scope" class="muted"></span></h2>
      <div class="seg small" role="radiogroup" aria-label="Group years by">
        <button type="button" data-bucket="decade" role="radio">Decade</button>
        <button type="button" data-bucket="year" role="radio">Year</button>
      </div>
    </div>
    <div class="charts">
      <figure><figcaption>By year recorded</figcaption><div id="by-year"></div></figure>
      <figure><figcaption>By genre</figcaption><div id="by-genre"></div></figure>
    </div>
  </section>
  <section id="summary"></section>
  <section id="list"></section>
  <footer class="foot">Counts include only recordings the game can play (matched on Spotify). Band names are grouped under their leader: “Count Basie and His Orchestra” and “Count Basie’s Kansas City Seven” both count for Count Basie.</footer>
`;

const input = root.querySelector<HTMLInputElement>('#q')!;
input.value = state.query;
input.focus();
input.addEventListener('input', () => {
  state.query = input.value;
  state.showAll = false;
  update();
});
root.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((b) =>
  b.addEventListener('click', () => {
    state.mode = b.dataset.mode as Mode;
    update();
  }),
);
root.querySelectorAll<HTMLButtonElement>('[data-bucket]').forEach((b) =>
  b.addEventListener('click', () => {
    state.bucket = b.dataset.bucket as Bucket;
    update();
  }),
);
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== input) {
    e.preventDefault();
    input.focus();
    input.select();
  }
});

const summaryEl = root.querySelector<HTMLElement>('#summary')!;
const listEl = root.querySelector<HTMLElement>('#list')!;

listEl.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('#show-all')) {
    state.showAll = true;
    renderList(currentRows);
  }
});
// Row details are built only when a row is opened.
listEl.addEventListener(
  'toggle',
  (e) => {
    const d = e.target as HTMLDetailsElement;
    if (!d.open || d.dataset.filled) return;
    const a = artists.find((x) => x.key === d.dataset.key);
    if (!a) return;
    d.querySelector('.detail')!.innerHTML = songList(creditsFor(a));
    d.dataset.filled = '1';
  },
  true,
);

interface Row {
  artist: Artist;
  credits: Credit[];
  songs: number;
  recordings: number;
}

let currentRows: Row[] = [];

function update(): void {
  const q = normalize(state.query);
  const url = new URL(location.href);
  url.searchParams.delete('q');
  url.searchParams.delete('mode');
  if (state.query.trim()) url.searchParams.set('q', state.query.trim());
  url.searchParams.delete('by');
  if (state.mode === 'all') url.searchParams.set('mode', 'all');
  if (state.bucket === 'year') url.searchParams.set('by', 'year');
  history.replaceState(null, '', url);

  root.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.mode === state.mode)));
  root.querySelectorAll<HTMLButtonElement>('[data-bucket]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.bucket === state.bucket)));

  const rows: Row[] = artists
    .map((artist) => {
      const credits = creditsFor(artist);
      return { artist, credits, ...tally(credits) };
    })
    .filter((r) => r.recordings > 0);
  root.querySelector('#artist-count')!.textContent = String(rows.length);

  currentRows = rows
    .filter((r) => matchesQuery(r.artist.name, q))
    .sort((a, b) => b.songs - a.songs || b.recordings - a.recordings || a.artist.name.localeCompare(b.artist.name));

  const matched = q ? matchedCredits(q, currentRows) : null;
  renderSummary(q, currentRows, matched ?? []);
  renderDistribution(matched ? matched.map((c) => ({ song: c.song, recording: c.recording })) : allPlayable);
  renderList(currentRows);
}

/**
 * Everything matching the search, counted once per recording: credits of every matching artist, plus any
 * recording whose credit text mentions the query (in case a name wasn't recognised as an artist).
 */
function matchedCredits(q: string, rows: Row[]): Credit[] {
  const byRecording = new Map<string, Credit>();
  for (const r of rows) for (const c of r.credits) if (!byRecording.has(c.recording.id) || c.kind === 'billed') byRecording.set(c.recording.id, c);
  for (const song of songs) {
    for (const recording of song.recordings) {
      if (!isPlayable(recording) || byRecording.has(recording.id)) continue;
      const text = state.mode === 'billed' ? recording.performer.replace(/\([^)]*\)/g, '') : `${recording.performer} ${recording.personnel ?? ''}`;
      if (matchesQuery(text, q)) byRecording.set(recording.id, { song, recording, kind: 'billed' });
    }
  }
  return [...byRecording.values()];
}

function renderSummary(q: string, rows: Row[], credits: Credit[]): void {
  if (!q) {
    summaryEl.innerHTML = '';
    return;
  }
  const t = tally(credits);
  const names = rows.map((r) => r.artist.name);
  summaryEl.innerHTML = `
    <div class="summary">
      <div class="answer">
        <b>${t.songs}</b> ${t.songs === 1 ? 'song' : 'songs'} <span class="muted">· ${plural(t.recordings, 'recording')}</span>
      </div>
      <p class="muted">${
        credits.length === 0
          ? `Nothing credited to “${esc(state.query.trim())}”.`
          : `Credited to ${names.length ? names.slice(0, 6).map((n) => `<b>${esc(n)}</b>`).join(', ') + (names.length > 6 ? ` and ${names.length - 6} more` : '') : `“${esc(state.query.trim())}”`}${
              state.mode === 'billed' ? '. Switch to “Billed + featured” to include vocal and sideman credits.' : '.'
            }`
      }</p>
      ${credits.length ? `<details class="all-songs"><summary>Show the ${plural(t.songs, 'song')}</summary>${songList(credits)}</details>` : ''}
    </div>`;
}

function renderList(rows: Row[]): void {
  if (rows.length === 0) {
    listEl.innerHTML = state.query.trim() ? '' : '<p class="muted">No playable recordings yet.</p>';
    return;
  }
  const shown = state.showAll ? rows : rows.slice(0, PAGE);
  listEl.innerHTML = `
    <div class="row head"><span class="pos">#</span><span>Artist</span><span class="num">Songs</span><span class="num">Recordings</span></div>
    ${shown
      .map((r, i) => {
        const featured = r.credits.filter((c) => c.kind === 'featured').length;
        const variants = new Set(r.credits.map((c) => c.recording.performer)).size;
        return `
      <details data-key="${esc(r.artist.key)}">
        <summary class="row">
          <span class="pos">${i + 1}</span>
          <span class="name">${esc(r.artist.name)}
            <small>${plural(variants, 'credit line')}${featured ? ` · ${featured} featured` : ''}</small></span>
          <span class="num">${r.songs}</span>
          <span class="num muted">${r.recordings}</span>
        </summary>
        <div class="detail"></div>
      </details>`;
      })
      .join('')}
    ${rows.length > shown.length ? `<button id="show-all" class="more" type="button">Show all ${rows.length} artists</button>` : ''}`;
}

/** Songs of a set of credits, by catalog rank, with every matching recording under each. */
function songList(credits: Credit[]): string {
  const bySong = new Map<string, { song: Song; recs: { recording: Recording; kind: Credit['kind'] }[] }>();
  for (const c of credits) {
    const e = bySong.get(c.song.id) ?? { song: c.song, recs: [] };
    if (!e.recs.some((r) => r.recording.id === c.recording.id)) e.recs.push({ recording: c.recording, kind: c.kind });
    bySong.set(c.song.id, e);
  }
  return `<ol class="songs">${[...bySong.values()]
    .sort((a, b) => a.song.rank - b.song.rank)
    .map(
      ({ song, recs }) => `
      <li>
        <div class="song"><span class="rank">#${song.rank}</span> <a href="${esc(song.jazzStandardsUrl)}" target="_blank" rel="noreferrer">${esc(song.title)}</a></div>
        <ul>${recs
          .sort((a, b) => a.recording.recorded.localeCompare(b.recording.recorded))
          .map(
            ({ recording: r, kind }) => `
          <li>
            <span>${esc(r.performer)}${r.personnel && kind === 'featured' ? ` <span class="muted">(${esc(r.personnel)})</span>` : ''}</span>
            <span class="meta">${recordingYear(r)} · ${esc(r.genre)}${kind === 'featured' ? ' · <em>featured</em>' : ''}
              · <a href="https://open.spotify.com/track/${esc(r.spotifyId)}" target="_blank" rel="noreferrer">Spotify</a></span>
          </li>`,
          )
          .join('')}</ul>
      </li>`,
    )
    .join('')}</ol>`;
}

interface Bar {
  label: string;
  /** Shown under the axis; '' leaves the tick unlabelled. */
  tick: string;
  recordings: number;
  songs: number;
}

/** Counts recordings (and the distinct songs among them) per bucket, keeping empty buckets so gaps show. */
function bars(items: { song: Song; recording: Recording }[], keys: string[], keyOf: (r: Recording) => string, tickOf: (k: string, i: number) => string, labelOf = (k: string) => k): Bar[] {
  const recs = new Map<string, number>();
  const songIds = new Map<string, Set<string>>();
  for (const { song, recording } of items) {
    const k = keyOf(recording);
    recs.set(k, (recs.get(k) ?? 0) + 1);
    if (!songIds.has(k)) songIds.set(k, new Set());
    songIds.get(k)!.add(song.id);
  }
  return keys.map((k, i) => ({ label: labelOf(k), tick: tickOf(k, i), recordings: recs.get(k) ?? 0, songs: songIds.get(k)?.size ?? 0 }));
}

const years = allPlayable.map(({ recording }) => recordingYear(recording));
const minYear = Math.min(...years);
const maxYear = Math.max(...years);

function renderDistribution(items: { song: Song; recording: Recording }[]): void {
  const nSongs = new Set(items.map((i) => i.song.id)).size;
  root.querySelector('#dist-scope')!.textContent = `· ${plural(items.length, 'recording')} of ${plural(nSongs, 'song')}${state.query.trim() ? ` matching “${state.query.trim()}”` : ''}`;
  const yearEl = root.querySelector<HTMLElement>('#by-year')!;
  const genreEl = root.querySelector<HTMLElement>('#by-genre')!;
  if (items.length === 0) {
    yearEl.innerHTML = genreEl.innerHTML = '<p class="muted empty">No matching recordings.</p>';
    return;
  }

  // Years: the axis always spans the whole catalog, so a search shows where its recordings sit in jazz history.
  const decade = state.bucket === 'decade';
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

const tip = (b: Bar) => `${b.label}: ${plural(b.recordings, 'recording')} · ${plural(b.songs, 'song')}`;

/** Vertical columns with a recessive max gridline; each column's full-height hit area carries the tooltip. */
function columnChart(data: Bar[], wide: boolean): string {
  const max = Math.max(...data.map((b) => b.recordings), 1);
  return `
    <div class="cols${wide ? ' wide' : ''}" style="--n:${data.length}" role="list">
      <span class="max">${max}</span>
      ${data
        .map(
          (b) => `
        <div class="col" role="listitem" tabindex="0" aria-label="${esc(tip(b))}" data-tip="${esc(tip(b))}">
          <i style="height:${(b.recordings / max) * 100}%"></i>
          <span class="tick">${esc(b.tick)}</span>
        </div>`,
        )
        .join('')}
    </div>`;
}

/** Horizontal bars with the count as a direct label: genre names are too long for a column axis. */
function rowChart(data: Bar[]): string {
  const max = Math.max(...data.map((b) => b.recordings), 1);
  return `<div class="hbars" role="list">${data
    .map(
      (b) => `
      <div class="hbar" role="listitem" tabindex="0" aria-label="${esc(tip(b))}" data-tip="${esc(tip(b))}">
        <span class="lbl">${esc(b.label)}</span>
        <span class="track"><i style="width:${(b.recordings / max) * 100}%"></i></span>
        <span class="val">${b.recordings || '<span class="muted">0</span>'}</span>
      </div>`,
    )
    .join('')}</div>`;
}

// One floating tooltip for every chart mark.
const tipEl = document.createElement('div');
tipEl.className = 'tip';
tipEl.hidden = true;
document.body.append(tipEl);
function showTip(el: HTMLElement): void {
  tipEl.textContent = el.dataset.tip!;
  tipEl.hidden = false;
  const r = el.getBoundingClientRect();
  const w = tipEl.offsetWidth;
  const x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
  tipEl.style.left = `${x}px`;
  tipEl.style.top = `${r.top + scrollY - tipEl.offsetHeight - 8}px`;
}
const charts = root.querySelector<HTMLElement>('.charts')!;
for (const ev of ['mouseover', 'focusin'] as const)
  charts.addEventListener(ev, (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-tip]');
    if (el) showTip(el);
  });
for (const ev of ['mouseleave', 'focusout'] as const) charts.addEventListener(ev, () => (tipEl.hidden = true));

update();
