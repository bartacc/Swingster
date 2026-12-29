// The explore page (/explore/): four questions about mood and plans, then one album at a time to listen to on
// Spotify. It needs no login. It only reads albums.json, not the song catalog, so it stays light.

import '../style.css';
import './explore.css';
import rawAlbums from '../data/albums.json';
import { esc } from '../html';
import { SLEEVE, applyColors, coverColors, extractPalette, fetchCover } from '../theme';
import { QUESTIONS, spotifyUrl, suggest, type Answers, type ExploreAlbum, type LinkedAlbum, type Match } from './match';

// Only albums whose Spotify page is known: the link must open an album.
const albums = (rawAlbums as unknown as ExploreAlbum[]).filter((a): a is LinkedAlbum => Boolean(a.spotifyAlbumId));
const app = document.querySelector<HTMLDivElement>('#app')!;

let answers: Partial<Answers> = {};
/** Albums already suggested for these answers. */
let shown = new Set<string>();

app.innerHTML = `
  <header class="top">
    <a class="brand" href="${import.meta.env.BASE_URL}" aria-label="Swingster, back to the game"><span class="disc-icon" aria-hidden="true"></span><span class="brand-name">Swingster</span></a>
    <a class="pill-btn" href="${import.meta.env.BASE_URL}">Back to the game</a>
  </header>
  <main class="stage" id="stage"></main>
  <footer class="foot">Album covers and links from Spotify.</footer>`;
const stage = app.querySelector<HTMLElement>('#stage')!;

/** Counts the screens shown, so a cover that arrives late doesn't recolour the next one. */
let screen = 0;

/** Shows a screen and moves focus to its heading, so a screen reader reads it out. */
function show(html: string): void {
  // The plain sleeve colours, until a cover brings its own.
  applyColors(SLEEVE);
  screen++;
  stage.innerHTML = html;
  window.scrollTo(0, 0);
  stage.querySelector<HTMLElement>('h1')?.focus();
}

function ask(step: number): void {
  const q = QUESTIONS[step];
  show(`
    <div class="panel center">
      <p class="sub">Question ${step + 1} of ${QUESTIONS.length}</p>
      <h1 class="display" tabindex="-1">${esc(q.text)}</h1>
      <div class="answers">
        ${q.options
          .map(
            (o, i) => `<button class="answer ${answers[q.key] === o.value ? 'chosen' : ''}" data-i="${i}">${esc(o.label)}${o.hint ? ` <span>${esc(o.hint)}</span>` : ''}</button>`,
          )
          .join('')}
      </div>
      ${step > 0 ? '<button class="link-btn" id="back">Back</button>' : ''}
    </div>`);
  stage.querySelectorAll<HTMLButtonElement>('.answer').forEach((btn) =>
    btn.addEventListener('click', () => {
      answers = { ...answers, [q.key]: q.options[Number(btn.dataset.i)].value };
      if (step + 1 < QUESTIONS.length) return ask(step + 1);
      shown = new Set();
      next();
    }),
  );
  stage.querySelector('#back')?.addEventListener('click', () => ask(step - 1));
}

function restart(): void {
  answers = {};
  shown = new Set();
  ask(0);
}

function next(): void {
  const match = suggest(albums, answers as Answers, shown);
  if (!match) {
    show(`
      <div class="panel center">
        <h1 class="display" tabindex="-1">That’s every album we have.</h1>
        <p class="lede">You’ve seen everything that could fit these answers.</p>
        <button class="big" id="restart">Start over</button>
      </div>`);
    stage.querySelector('#restart')!.addEventListener('click', restart);
    return;
  }
  shown.add(match.album.id);
  result(match);
}

const label = (key: keyof Answers) => QUESTIONS.find((q) => q.key === key)!.options.find((o) => o.value === answers[key])!.label;

/** Says so when the album misses some of the answers. */
function closest({ misses }: Match<LinkedAlbum>): string {
  if (!misses.length) return '';
  const list = misses.map((k) => `“${label(k)}”`).join(' and ');
  return `<p class="fine closest">Not a perfect match for ${esc(list)}, but the closest we have left.</p>`;
}

function result(match: Match<LinkedAlbum>): void {
  const a = match.album;
  show(`
    <div class="album">
      <div class="album-cover" id="cover"><span class="album-print" aria-hidden="true">${esc(a.title)}</span></div>
      <div class="album-text">
        <p class="sub">Your album</p>
        <h1 class="display" tabindex="-1">${esc(a.title)}</h1>
        <p class="album-artist">${esc(a.artist)}</p>
        <p class="album-meta">${a.released ? 'Released' : 'Recorded'} ${esc(a.years)} · ${esc(a.genre)}${a.live ? ' · Live' : ''}${a.compilation ? ' · Compilation' : ''}</p>
        <p class="fine">Includes ${a.tunes.map((t) => `“${esc(t)}”`).join(', ')}</p>
        ${a.spotifyTitle ? `<p class="fine">On Spotify it’s part of “${esc(a.spotifyTitle)}”.</p>` : ''}
        ${closest(match)}
        <a class="big" href="${esc(spotifyUrl(a))}" target="_blank" rel="noopener">Listen on Spotify</a>
        <div class="actions">
          <button class="more" id="another">Show another album</button>
          <button class="more" id="restart">Start over</button>
        </div>
      </div>
    </div>`);
  stage.querySelector('#another')!.addEventListener('click', next);
  stage.querySelector('#restart')!.addEventListener('click', restart);
  // Spotify's public oEmbed endpoint gives the cover without a login. Without one, the blank sleeve and its colours stay.
  const shownOn = screen;
  const cover = stage.querySelector('#cover')!;
  fetchCover(a.spotifyAlbumId, 'album').then((url) => {
    if (!url || screen !== shownOn) return;
    const img = new Image();
    img.alt = `Cover of ${a.title}`;
    img.addEventListener('load', () => cover.replaceChildren(img));
    img.src = url;
    extractPalette(url)
      .then((p) => {
        if (screen === shownOn) applyColors(coverColors(p));
      })
      .catch(() => {});
  });
}

ask(0);
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('ready')));
