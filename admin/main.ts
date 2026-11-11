// Read-only admin dashboard: how many supported songs each artist is credited on. Served by its own Vite
// config (vite.admin.config.ts); the player app neither links to it nor serves it.

import './style.css';
import { isPlayable, songs } from '../src/catalog.ts';
import { attachTooltips } from './charts.ts';
import { buildArtists, matchedCredits, matchesQuery, normalize, tally, type Artist, type Credit, type Mode } from './credits.ts';
import { allPlayable, renderDistribution, type Bucket } from './distribution.ts';
import { esc, plural } from './format.ts';
import { songList } from './song-list.ts';

const PAGE = 100;
const artists = buildArtists();
const params = new URLSearchParams(location.search);
const state = {
  query: params.get('q') ?? '',
  mode: (params.get('mode') === 'all' ? 'all' : 'billed') as Mode,
  showAll: false,
  bucket: (params.get('by') === 'year' ? 'year' : 'decade') as Bucket,
};


function creditsFor(a: Artist): Credit[] {
  return state.mode === 'billed' ? a.credits.filter((c) => c.kind === 'billed') : a.credits;
}

const root = document.querySelector<HTMLDivElement>('#admin')!;
const playableSongs = songs.filter((s) => s.recordings.some(isPlayable)).length;

root.innerHTML = `
  <header class="top">
    <div class="brand">Swingster <span>admin</span></div>
    <span class="badge">Read-only</span>
  </header>
  <section class="stats">
    <div><b>${playableSongs}</b><span>supported songs</span></div>
    <div><b>${allPlayable.length}</b><span>playable recordings</span></div>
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

attachTooltips(root.querySelector<HTMLElement>('.charts')!);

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

  const matched = q ? matchedCredits(q, currentRows.flatMap((r) => r.credits), state.mode) : null;
  renderSummary(q, currentRows, matched ?? []);
  renderDistribution(root, matched ?? allPlayable, state.bucket, state.query);
  renderList(currentRows);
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

update();
