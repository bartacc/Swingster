// Read-only admin dashboard. Served by its own Vite config (vite.admin.config.ts); the player app neither links
// to it nor serves it. Four tabs:
// - Songs: recordings per song, first recordings on Spotify, and one song's recording years.
// - Years & genres: recordings by year and by genre, each chart filtering the other.
// - Artists: supported songs per artist.
// - Albums: the albums the recordings come from (live albums when the live switch is on).

import './style.css';
import { mountAlbums } from './albums.ts';
import { mountArtists } from './artists.ts';
import { attachTooltips } from './charts.ts';
import { mountExplore } from './explore.ts';
import { mountSongs } from './songs.ts';
import { saveUrl, state, type View } from './state.ts';

const TABS: { view: View; label: string }[] = [
  { view: 'songs', label: 'Songs' },
  { view: 'dist', label: 'Years & genres' },
  { view: 'artists', label: 'Artists' },
  { view: 'albums', label: [state.live && 'Live', state.xmas && 'Christmas', 'albums'].filter(Boolean).join(' ').replace(/^a/, 'A') },
];

const root = document.querySelector<HTMLDivElement>('#admin')!;

root.innerHTML = `
  <header class="top">
    <div class="brand">Swingster <span>admin</span></div>
    <span class="top-tools">
      <label class="live-switch" title="Count only recordings swing and blues dancers can dance to, in every tab">
        <input type="checkbox" id="dance-only" ${state.dance ? 'checked' : ''} /> Danceable <span class="wide-only">recordings </span>only
      </label>
      <label class="live-switch" title="Count only recordings made in front of an audience, in every tab">
        <input type="checkbox" id="live-only" ${state.live ? 'checked' : ''} /> Live <span class="wide-only">recordings </span>only
      </label>
      <label class="live-switch" title="Count only Christmas recordings (holiday tunes, and anything recorded for a Christmas album or concert), in every tab">
        <input type="checkbox" id="christmas-only" ${state.xmas ? 'checked' : ''} /> Christmas <span class="wide-only">recordings </span>only
      </label>
      <span class="badge">Read-only</span>
    </span>
  </header>
  <nav class="tabs" role="tablist" aria-label="Dashboard views">
    ${TABS.map((t) => `<button type="button" role="tab" id="tab-${t.view}" aria-controls="view-${t.view}" data-view="${t.view}">${t.label}</button>`).join('')}
  </nav>
  ${TABS.map((t) => `<div class="view" role="tabpanel" id="view-${t.view}" aria-labelledby="tab-${t.view}"></div>`).join('')}
  <footer class="foot">${state.dance ? '<b>Danceable recordings only.</b> ' : ''}${state.live ? '<b>Live recordings only.</b> ' : ''}${state.xmas ? '<b>Christmas recordings only.</b> ' : ''}Counts include only recordings the game can play (matched on Spotify). Band names are grouped under their leader: “Count Basie and His Orchestra” and “Count Basie’s Kansas City Seven” both count for Count Basie.</footer>
`;

// The switches change every count on every tab, so they reload the page with the new setting in the URL.
root.querySelector<HTMLInputElement>('#live-only')!.addEventListener('change', (e) => {
  state.live = (e.target as HTMLInputElement).checked;
  saveUrl();
  location.reload();
});
root.querySelector<HTMLInputElement>('#dance-only')!.addEventListener('change', (e) => {
  state.dance = (e.target as HTMLInputElement).checked;
  saveUrl();
  location.reload();
});
root.querySelector<HTMLInputElement>('#christmas-only')!.addEventListener('change', (e) => {
  state.xmas = (e.target as HTMLInputElement).checked;
  saveUrl();
  location.reload();
});

const viewEl = (v: View) => root.querySelector<HTMLElement>(`#view-${v}`)!;

// The artist search is shared by the Artists and Years & genres tabs.
const onSearch = () => {
  artists.update();
  explore.update();
};
const songsView = mountSongs(viewEl('songs'));
const explore = mountExplore(viewEl('dist'), onSearch);
const artists = mountArtists(viewEl('artists'), onSearch);
const albumsView = mountAlbums(viewEl('albums'));
for (const t of TABS) attachTooltips(viewEl(t.view));

function show(view: View): void {
  state.view = view;
  saveUrl();
  for (const t of TABS) {
    root.querySelector(`#tab-${t.view}`)!.setAttribute('aria-selected', String(t.view === view));
    viewEl(t.view).hidden = t.view !== view;
  }
}

root.addEventListener('click', (e) => {
  const link = (e.target as HTMLElement).closest<HTMLElement>('[data-view]');
  if (!link) return;
  e.preventDefault();
  show(link.dataset.view as View);
  if (!link.closest('.tabs')) scrollTo({ top: 0 });
});
root.querySelector('.tabs')!.addEventListener('keydown', (e) => {
  const k = (e as KeyboardEvent).key;
  if (k !== 'ArrowLeft' && k !== 'ArrowRight') return;
  const i = TABS.findIndex((t) => t.view === state.view);
  const next = TABS[(i + (k === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length].view;
  show(next);
  root.querySelector<HTMLElement>(`#tab-${next}`)!.focus();
});
document.addEventListener('keydown', (e) => {
  const a = document.activeElement;
  if (e.key === '/' && !(a instanceof HTMLInputElement)) {
    e.preventDefault();
    const input = viewEl(state.view).querySelector<HTMLInputElement>('input[type=search]');
    input?.focus();
    input?.select();
  }
});

onSearch();
songsView.update();
albumsView.update();
show(state.view);
