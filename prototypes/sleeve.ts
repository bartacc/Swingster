import { formatDate } from '../src/catalog';
import { iconSvg } from './icons';
import { parseLineup } from './lineup';
import { contrast, esc, startPrototype, type Game, type Track } from './shared';

const stage = document.querySelector<HTMLElement>('#stage')!;
const MYSTERY = { bg: '#2a2420', ink: '#efe4cc', accent: '#d9a54a', accent2: '#8a6a3c' };

/** "1956-09-10" → "September 10"; "1956-09" → "September"; "1956" → "". */
function dayAndMonth(recorded: string): string {
  const [y, m, d] = recorded.split('-').map(Number);
  if (!m) return '';
  const date = new Date(Date.UTC(y, m - 1, d || 1));
  return date.toLocaleDateString('en-US', { month: 'long', ...(d ? { day: 'numeric' } : {}), timeZone: 'UTC' });
}

/**
 * Before Reveal the page can't depend on the recording, so it uses a fixed sleeve colour. After Reveal the background is the cover's dominant colour (the era's, for black-and-white
 * covers), text is black or white, whichever reads better, and the inks are the cover colours that still
 * read on that background.
 */
function colors(g: Game) {
  if (!g.revealed) return MYSTERY;
  const era = g.track.era.colors;
  const p = g.palette;
  const bg = p && !p.mono ? p.dominant : era.bg;
  const ink = contrast('#ffffff', bg) >= contrast('#141414', bg) ? '#ffffff' : '#141414';
  const coverInks = p && !p.mono ? [p.vibrant, p.vibrant2, p.light, p.dark] : [];
  const readable = [...coverInks, era.accent, era.accent2].filter((c) => contrast(c, bg) >= 3);
  const accent = readable[0] ?? ink;
  const accent2 = readable.find((c) => c !== accent) ?? (p && !p.mono ? p.vibrant2 : era.accent2);
  return { bg, ink, accent, accent2 };
}

const pack = (front: string, label: string) => `
  <div class="pack">
    <div class="disc"><div class="label">${label}</div></div>
    ${front}
  </div>`;

/** Was this the first recording of the tune? The answer the game cares most about after the title. */
function firstVerdict({ song, recording: r }: Track): { kind: 'yes' | 'no' | 'unknown'; label: string; detail: string } {
  const fr = song.firstRecording;
  if (!fr) return { kind: 'unknown', label: 'First recording unknown', detail: 'No source we checked dates the first recording.' };
  if (r.isFirstRecording)
    return fr.certainty === 'documented'
      ? { kind: 'yes', label: 'The first recording', detail: 'Nobody recorded this tune before this session.' }
      : { kind: 'yes', label: 'Earliest known recording', detail: 'No earlier recording turned up in our sources.' };
  return {
    kind: 'no',
    label: 'Not the first recording',
    detail: `${fr.certainty === 'documented' ? 'First' : 'Earliest known'}: ${fr.performer}, ${formatDate(fr.recorded)}`,
  };
}

const list = (names: string[]) => (names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`);

function host(url: string): string {
  try {
    const h = new URL(url).hostname.replace(/^www\./, '');
    return h.endsWith('wikipedia.org') ? 'Wikipedia' : h;
  } catch {
    return url;
  }
}

// ---------- the More info drawer ----------

const drawer = document.createElement('aside');
drawer.className = 'drawer';
drawer.setAttribute('aria-label', 'About this recording');
drawer.hidden = true;
const scrim = document.createElement('div');
scrim.className = 'scrim';
scrim.hidden = true;
document.body.append(scrim, drawer);

function lineupHtml(t: Track): string {
  const { members, notes } = parseLineup(t.recording.personnel);
  if (!members.length && !notes.length) return `<p class="muted">Our sources don't list the musicians on this recording.</p>`;
  // One row per player: a swinging instrument badge, the name, and the instrument (blank when unknown).
  const rows = members
    .map(
      (m) => `<li class="player">
          <span class="badge ${m.icon ? '' : 'none'}">${m.icon ? iconSvg(m.icon) : ''}</span>
          <b>${esc(m.name)}</b>
          <span class="inst">${esc(m.instruments.join(', '))}</span>
        </li>`,
    )
    .join('');
  return `${rows ? `<ul class="players">${rows}</ul>` : ''}${notes.length ? `<p class="muted small">${notes.map(esc).join(' · ')}</p>` : ''}`;
}

function drawerHtml(t: Track): string {
  const { song, recording: r } = t;
  const v = firstVerdict(t);
  const fr = song.firstRecording;
  const writers = song.lyrics.length
    ? `Music by <b>${esc(list(song.music))}</b>, lyrics by <b>${esc(list(song.lyrics))}</b>`
    : `Written by <b>${esc(list(song.music))}</b>`;
  return `
    <header class="d-head">
      <div><p class="eyebrow">#${song.rank} on JazzStandards.com · ${song.year ?? 'Traditional'}</p><h2>${esc(song.title)}</h2></div>
      <button class="close" id="close" aria-label="Close">✕</button>
    </header>

    <section>
      <h3>This recording</h3>
      <dl>
        <dt>Billed as</dt><dd><b>${esc(r.performer)}</b></dd>
        <dt>Recorded</dt><dd>${esc(formatDate(r.recorded))}${r.location ? `, ${esc(r.location)}` : ''}</dd>
        ${r.originalRelease ? `<dt>First released on</dt><dd>${esc(r.originalRelease)}</dd>` : ''}
        <dt>Style</dt><dd>${esc(r.genre)}${r.style !== r.genre ? ` · ${esc(r.style)}` : ''}</dd>
      </dl>
      ${r.note ? `<p class="note">${esc(r.note)}</p>` : ''}
    </section>

    <section>
      <h3>The band</h3>
      ${lineupHtml(t)}
    </section>

    <section>
      <h3>First recording?</h3>
      <p><span class="verdict ${v.kind}">${esc(v.label)}</span></p>
      ${v.kind === 'no' ? `<p>${esc(v.detail)}</p>` : ''}
      ${fr?.note ? `<p class="muted small">${esc(fr.note)}</p>` : ''}
    </section>

    <section>
      <h3>The tune</h3>
      <p>${writers}</p>
      ${song.origin ? `<p class="muted">${esc(song.origin)}</p>` : ''}
      ${song.facts.length ? `<ul class="facts">${song.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
    </section>

    <section>
      <h3>Sources</h3>
      <p class="small">Recording: ${r.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(host(u))}</a>`).join(', ')}</p>
      <ul class="small">${song.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul>
      <p class="links">
        <a href="${esc(song.jazzStandardsUrl)}" target="_blank" rel="noopener">JazzStandards.com ↗</a>
        <a href="https://open.spotify.com/track/${esc(r.spotifyId)}" target="_blank" rel="noopener">Open in Spotify ↗</a>
      </p>
    </section>
    <button class="big wide" id="d-next">Next tune <kbd>N</kbd></button>`;
}

let opener: HTMLElement | null = null;
function openDrawer(t: Track) {
  opener = document.activeElement as HTMLElement | null;
  drawer.innerHTML = drawerHtml(t);
  drawer.hidden = scrim.hidden = false;
  drawer.scrollTop = 0;
  requestAnimationFrame(() => document.documentElement.classList.add('drawer-open'));
  drawer.querySelector<HTMLButtonElement>('#close')!.addEventListener('click', closeDrawer);
  drawer.querySelector<HTMLButtonElement>('#d-next')!.addEventListener('click', () => game.act('next'));
  drawer.querySelector<HTMLButtonElement>('#close')!.focus();
}
function closeDrawer() {
  if (drawer.hidden) return;
  document.documentElement.classList.remove('drawer-open');
  drawer.hidden = scrim.hidden = true;
  opener?.focus();
}
scrim.addEventListener('click', closeDrawer);

// ---------- page ----------

let lastState = '';
const game = startPrototype({
  render(g) {
    const c = colors(g);
    const s = document.documentElement.style;
    s.setProperty('--c-bg', c.bg);
    s.setProperty('--c-ink', c.ink);
    s.setProperty('--c-accent', c.accent);
    s.setProperty('--c-accent2', c.accent2);
    s.setProperty('--spin', g.clock.playing ? 'running' : 'paused');

    const { song, recording: r, year } = g.track;
    const state = g.revealed ? 'revealed' : 'mystery';
    if (!g.revealed) {
      closeDrawer();
      stage.innerHTML = `
        ${pack('<div class="front paper"></div>', '?')}
        <div class="info mystery">
          <h1 class="title">Name that standard.</h1>
          <p class="lede">Listen. Guess the tune, the band and the year. Then reveal.</p>
          <div class="actions">
            <button class="big" id="reveal">Reveal <kbd>R</kbd></button>
            <button class="play" id="play"><span class="icon">${g.clock.playing ? '■' : '▶'}</span>${g.clock.playing ? 'Stop' : 'Play'}</button>
          </div>
        </div>`;
      document.querySelector('#play')!.addEventListener('click', () => g.act('play'));
      document.querySelector('#reveal')!.addEventListener('click', () => g.act('reveal'));
    } else {
      const day = dayAndMonth(r.recorded);
      const v = firstVerdict(g.track);
      const cover = g.cover
        ? `<div class="front cover"><img src="${esc(g.cover)}" alt="" crossorigin="anonymous" /></div>`
        : '<div class="front paper"></div>';
      stage.innerHTML = `
        ${pack(cover, g.cover ? `<img src="${esc(g.cover)}" alt="" />` : '♪')}
        <div class="info">
          <p class="eyebrow">${esc(r.genre)}</p>
          <h1 class="title ${song.title.length > 22 ? 'long' : ''}">${esc(song.title)}</h1>
          <p class="performer">${esc(r.performer)}</p>
          <div class="date">
            <span class="year">${year}</span>
            <span class="day">${day ? esc(day) : 'Recorded'}${r.location ? `<small>${esc(r.location)}</small>` : ''}</span>
          </div>
          <div class="first ${v.kind}">
            <span class="verdict ${v.kind}">${v.kind === 'yes' ? '✓' : v.kind === 'no' ? '✗' : '?'} ${esc(v.label)}</span>
          </div>
          <div class="actions">
            <button class="big" id="next">Next tune <kbd>N</kbd></button>
            <button class="more" id="more">More about the tune &amp; band <kbd>I</kbd></button>
          </div>
        </div>`;
      document.querySelector('#more')!.addEventListener('click', () => openDrawer(g.track));
      document.querySelector('#next')!.addEventListener('click', () => g.act('next'));
    }
    if (state !== lastState) stage.querySelector('.info')?.classList.add('in');
    lastState = state;
  },
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
  else if ((e.key === 'i' || e.key === 'I') && game.revealed && !e.metaKey && !e.ctrlKey && !e.altKey) {
    if (drawer.hidden) openDrawer(game.track);
    else closeDrawer();
  }
});
