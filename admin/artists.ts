// The Artists tab: how many supported songs each artist is credited on, with a search that totals every
// credit line matching a name. The search also filters the Years & genres tab.

import { buildArtists, matchedCredits, matchesQuery, normalize, tally, type Artist, type Credit } from './credits.ts';
import { esc, plural } from './format.ts';
import { songList } from './song-list.ts';
import { saveUrl, state } from './state.ts';

const PAGE = 100;
export const artists = buildArtists();

function creditsFor(a: Artist): Credit[] {
  return state.mode === 'billed' ? a.credits.filter((c) => c.kind === 'billed') : a.credits;
}

interface Row {
  artist: Artist;
  credits: Credit[];
  songs: number;
  recordings: number;
}

function rows(): Row[] {
  return artists
    .map((artist) => {
      const credits = creditsFor(artist);
      return { artist, credits, ...tally(credits) };
    })
    .filter((r) => r.recordings > 0);
}

/** Every recording the artist search matches, or null when there's no search. */
export function searchedCredits(): Credit[] | null {
  const q = normalize(state.query);
  if (!q) return null;
  return matchedCredits(q, rows().filter((r) => matchesQuery(r.artist.name, q)).flatMap((r) => r.credits), state.mode);
}

export const MODE_HELP = `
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
  </div>`;

export function mountArtists(el: HTMLElement, onSearch: () => void): { update(): void } {
  el.innerHTML = `
    <section class="controls">
      <label class="search">
        <span class="sr">Search artists</span>
        <input id="q" type="search" placeholder="Search an artist, e.g. Count Basie" autocomplete="off" spellcheck="false" />
      </label>
      <div class="seg" role="radiogroup" aria-label="Which credits count">
        <button type="button" data-mode="billed" role="radio">Billed</button>
        <button type="button" data-mode="all" role="radio">Billed + featured</button>
      </div>
      ${MODE_HELP}
    </section>
    <p id="artist-count" class="muted small"></p>
    <section id="summary"></section>
    <section id="list"></section>`;

  const input = el.querySelector<HTMLInputElement>('#q')!;
  const summaryEl = el.querySelector<HTMLElement>('#summary')!;
  const listEl = el.querySelector<HTMLElement>('#list')!;
  const countEl = el.querySelector<HTMLElement>('#artist-count')!;
  input.value = state.query;
  input.addEventListener('input', () => {
    state.query = input.value;
    state.showAllArtists = false;
    onSearch();
  });
  el.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((b) =>
    b.addEventListener('click', () => {
      state.mode = b.dataset.mode as typeof state.mode;
      onSearch();
    }),
  );
  listEl.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('#show-all')) {
      state.showAllArtists = true;
      renderList(current);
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

  let current: Row[] = [];

  function update(): void {
    saveUrl();
    if (input.value !== state.query) input.value = state.query;
    el.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.mode === state.mode)));
    const q = normalize(state.query);
    current = rows()
      .filter((r) => matchesQuery(r.artist.name, q))
      .sort((a, b) => b.songs - a.songs || b.recordings - a.recordings || a.artist.name.localeCompare(b.artist.name));
    renderSummary(q, current, q ? matchedCredits(q, current.flatMap((r) => r.credits), state.mode) : []);
    renderList(current);
    countEl.textContent = q ? '' : `${plural(current.length, 'artist')} credited on playable recordings, most songs first`;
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
        ${
          credits.length
            ? `<div class="summary-links"><a href="?view=dist" data-view="dist">See their years &amp; genres →</a></div>
               <details class="all-songs"><summary>Show the ${plural(t.songs, 'song')}</summary>${songList(credits)}</details>`
            : ''
        }
      </div>`;
  }

  function renderList(rows: Row[]): void {
    if (rows.length === 0) {
      listEl.innerHTML = state.query.trim() ? '' : '<p class="muted">No playable recordings yet.</p>';
      return;
    }
    const shown = state.showAllArtists ? rows : rows.slice(0, PAGE);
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

  return { update };
}
