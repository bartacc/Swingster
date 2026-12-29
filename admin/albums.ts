// The Albums tab: every album the playable recordings were first issued on, with how many songs and recordings
// each holds. With the header's live switch on it lists live albums only, since every tab then counts live
// recordings only. The album of a recording is read from its `originalRelease` (see albums-data.ts).

import tagsText from '../src/data/album-tags.txt?raw';
import { parseTags } from '../scripts/album-tags.ts';
import { buildAlbums, type Album } from './albums-data.ts';
import { normalize } from './credits.ts';
import { allPlayable } from './data.ts';
import { esc, plural } from './format.ts';
import { saveUrl, state } from './state.ts';

const PAGE = 100;
const { albums, noTitle, noRelease } = buildAlbums(allPlayable, new Map([...parseTags(tagsText)].map(([id, t]) => [id, t.title])));

const span = (a: Album) => {
  const first = a.first.slice(0, 4);
  const last = a.last.slice(0, 4);
  return first === last ? first : `${first}–${last}`;
};

/** Everything the search looks at: title, release, artists, venues and song titles. */
const haystacks = new Map(
  albums.map((a) => [a.key, normalize([a.title, ...a.releases, ...a.artists, ...a.locations, ...a.items.map((i) => i.song.title)].join(' | '))]),
);

const SORTS: Record<typeof state.albumSort, (a: Album, b: Album) => number> = {
  songs: (a, b) => b.songs - a.songs || b.items.length - a.items.length || a.title.localeCompare(b.title),
  title: (a, b) => a.title.localeCompare(b.title),
  year: (a, b) => a.first.localeCompare(b.first) || a.title.localeCompare(b.title),
};

export function mountAlbums(el: HTMLElement): { update(): void } {
  el.innerHTML = `
    <section class="controls">
      <label class="search"><span class="sr">Search albums</span>
        <input id="aq" type="search" placeholder="Search an album, artist, venue or song" autocomplete="off" spellcheck="false" /></label>
      <div class="seg" role="radiogroup" aria-label="Sort albums">
        <button type="button" data-asort="songs" role="radio">Most songs</button>
        <button type="button" data-asort="title" role="radio">A–Z</button>
        <button type="button" data-asort="year" role="radio">Oldest</button>
      </div>
    </section>
    <p id="album-count" class="muted small"></p>
    <section id="album-list" class="list"></section>`;

  const input = el.querySelector<HTMLInputElement>('#aq')!;
  const countEl = el.querySelector<HTMLElement>('#album-count')!;
  const listEl = el.querySelector<HTMLElement>('#album-list')!;
  input.value = state.albumQuery;
  input.addEventListener('input', () => {
    state.albumQuery = input.value;
    state.showAllAlbums = false;
    update();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    input.value = state.albumQuery = '';
    update();
  });
  el.querySelectorAll<HTMLButtonElement>('[data-asort]').forEach((b) =>
    b.addEventListener('click', () => {
      state.albumSort = b.dataset.asort as typeof state.albumSort;
      update();
    }),
  );
  listEl.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('#show-all-albums')) {
      state.showAllAlbums = true;
      renderList(current);
    }
  });
  // An album's tracks are built only when its row is opened.
  listEl.addEventListener(
    'toggle',
    (e) => {
      const d = e.target as HTMLDetailsElement;
      if (!d.open || d.dataset.filled) return;
      const a = albums.find((x) => x.key === d.dataset.key);
      if (!a) return;
      d.querySelector('.detail')!.innerHTML = albumDetail(a);
      d.dataset.filled = '1';
    },
    true,
  );

  let current: Album[] = [];

  function update(): void {
    saveUrl();
    el.querySelectorAll<HTMLElement>('[data-asort]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.asort === state.albumSort)));
    const q = normalize(state.albumQuery);
    current = albums.filter((a) => !q || haystacks.get(a.key)!.includes(q)).sort(SORTS[state.albumSort]);
    const kind = state.live ? 'live album' : 'album';
    const left = [
      noTitle ? `${plural(noTitle, 'recording')} from singles or label-only releases` : '',
      noRelease ? `${plural(noRelease, 'recording')} with no release named` : '',
    ].filter(Boolean);
    countEl.textContent = q
      ? `${plural(current.length, kind)} match “${state.albumQuery.trim()}”`
      : `${plural(albums.length, kind)} with playable recordings${left.length ? `. Not listed: ${left.join(', ')}.` : ''}`;
    renderList(current);
  }

  function renderList(rows: Album[]): void {
    if (!rows.length) {
      listEl.innerHTML = '<p class="muted">No albums match.</p>';
      return;
    }
    const shown = state.showAllAlbums ? rows : rows.slice(0, PAGE);
    listEl.innerHTML = `
      <div class="row albumrow head"><span class="pos">#</span><span>Album</span><span class="num">Songs</span><span class="num">Recs</span><span class="num span">Recorded</span></div>
      ${shown
        .map(
          (a, i) => `
        <details data-key="${esc(a.key)}">
          <summary class="row albumrow">
            <span class="pos">${i + 1}</span>
            <span class="name">${esc(a.title)}<small>${esc(artistLine(a))}</small></span>
            <span class="num">${a.songs}</span>
            <span class="num muted">${a.items.length}</span>
            <span class="num span muted">${span(a)}</span>
          </summary>
          <div class="detail"></div>
        </details>`,
        )
        .join('')}
      ${rows.length > shown.length ? `<button id="show-all-albums" class="more" type="button">Show all ${rows.length} albums</button>` : ''}`;
  }

  return { update };
}

function artistLine(a: Album): string {
  const names = a.artists.slice(0, 3).join(', ');
  return a.artists.length > 3 ? `${names} and ${a.artists.length - 3} more` : names;
}

/** An album's release as the catalog writes it, where it was recorded, and its tracks in recording order. */
function albumDetail(a: Album): string {
  return `
    <p class="muted small">Released as ${a.releases.map((r) => `<b>${esc(r)}</b>`).join(' · ')}${
      a.locations.length ? `<br />Recorded at ${a.locations.map(esc).join(' · ')}` : ''
    }</p>
    <ul class="recs">${a.items
      .map(
        ({ song, recording: r }) => `
      <li>
        <span class="yr">${esc(r.recorded.slice(0, 4))}</span>
        <span><b>${esc(song.title)}</b> <span class="muted">· ${esc(r.performer)}</span>${r.live ? ' <span class="status live">live</span>' : ''}${r.danceable ? ' <span class="status dance">danceable</span>' : ''}${r.christmas ? ' <span class="status xmas">Christmas</span>' : ''}</span>
        <span class="meta">${esc(r.genre)} · <a href="https://open.spotify.com/track/${esc(r.spotifyId)}" target="_blank" rel="noreferrer">Spotify</a></span>
      </li>`,
      )
      .join('')}</ul>`;
}
