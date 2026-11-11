// Read-only admin dashboard: how many supported songs each artist is credited on. Served by its own Vite
// config (vite.admin.config.ts); the player app neither links to it nor serves it.

import './style.css';
import { isPlayable, songs, recordingYear, type Recording, type Song } from '../src/catalog.ts';
import { buildArtists, matchesQuery, normalize, tally, type Artist, type Credit } from './credits.ts';

type Mode = 'billed' | 'all';

const PAGE = 100;
const artists = buildArtists();
const params = new URLSearchParams(location.search);
const state = {
  query: params.get('q') ?? '',
  mode: (params.get('mode') === 'all' ? 'all' : 'billed') as Mode,
  showAll: false,
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function creditsFor(a: Artist): Credit[] {
  return state.mode === 'billed' ? a.credits.filter((c) => c.kind === 'billed') : a.credits;
}

const root = document.querySelector<HTMLDivElement>('#admin')!;
const playable = songs.flatMap((s) => s.recordings.filter(isPlayable));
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
      <button type="button" data-mode="billed" role="radio" title="Artists named in the performer credit, e.g. both Ella Fitzgerald and Count Basie in “Ella Fitzgerald with Count Basie and His Orchestra”">Billed</button>
      <button type="button" data-mode="all" role="radio" title="Also counts singers and sidemen named in parentheses or in the personnel list, e.g. Billie Holiday in “Artie Shaw and His Orchestra (Billie Holiday, vocal)”">Billed + featured</button>
    </div>
  </section>
  <section class="explain" aria-live="polite">
    <p data-mode="billed"><b>Billed</b> counts only the artists named in a recording’s main credit.
      “Ella Fitzgerald with Count Basie and His Orchestra” counts for Ella Fitzgerald and for Count Basie.
      A singer or sideman named only in brackets or in the band line-up doesn’t count.</p>
    <p data-mode="all"><b>Billed + featured</b> also counts singers and sidemen who aren’t in the main credit.
      Billie Holiday counts for “Artie Shaw and His Orchestra (Billie Holiday, vocal)”, and Teddy Wilson counts for a
      Benny Goodman Trio record whose line-up lists “Teddy Wilson, piano”. Use it to find everything someone plays or
      sings on; the artist rows mark those recordings “featured”.</p>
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
root.querySelectorAll<HTMLButtonElement>('.seg button').forEach((b) =>
  b.addEventListener('click', () => {
    state.mode = b.dataset.mode as Mode;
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
  if (state.mode === 'all') url.searchParams.set('mode', 'all');
  history.replaceState(null, '', url);

  root.querySelectorAll<HTMLButtonElement>('.seg button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.mode === state.mode)));
  root.querySelectorAll<HTMLElement>('.explain p').forEach((p) => (p.hidden = p.dataset.mode !== state.mode));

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

  renderSummary(q, currentRows);
  renderList(currentRows);
}

/**
 * Everything matching the search, counted once per recording: credits of every matching artist, plus any
 * recording whose credit text mentions the query (in case a name wasn't recognised as an artist).
 */
function renderSummary(q: string, rows: Row[]): void {
  if (!q) {
    summaryEl.innerHTML = '';
    return;
  }
  const byRecording = new Map<string, Credit>();
  for (const r of rows) for (const c of r.credits) if (!byRecording.has(c.recording.id) || c.kind === 'billed') byRecording.set(c.recording.id, c);
  for (const song of songs) {
    for (const recording of song.recordings) {
      if (!isPlayable(recording) || byRecording.has(recording.id)) continue;
      const text = state.mode === 'billed' ? recording.performer.replace(/\([^)]*\)/g, '') : `${recording.performer} ${recording.personnel ?? ''}`;
      if (matchesQuery(text, q)) byRecording.set(recording.id, { song, recording, kind: 'billed' });
    }
  }
  const credits = [...byRecording.values()];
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

update();
