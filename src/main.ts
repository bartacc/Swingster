import './style.css';
import { handleCallback, hasClientId, isLoggedIn, login, logout } from './auth';
import { formatDate, genreStats, Session, songs, yearBounds, type Pick } from './catalog';
import { SwingPlayer, type PlaybackInfo } from './player';

const app = document.querySelector<HTMLDivElement>('#app')!;
const session = new Session();
const player = new SwingPlayer();

let current: Pick | null = null;
let revealed = false;
let busy = false;
let coverUrl: string | null = null;

// ---------- helpers ----------

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function list(names: string[]): string {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`;
}

function hostLabel(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    if (host.endsWith('wikipedia.org')) return 'Wikipedia';
    if (host === 'classicjazzstandards.com') return 'ClassicJazzStandards.com';
    if (host === 'jazzstandards.com') return 'JazzStandards.com';
    if (host.includes('library.ucsb.edu')) return 'UCSB Discography of American Historical Recordings';
    return host;
  } catch {
    return url;
  }
}

function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}

function mmss(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function shell(inner: string): void {
  app.innerHTML = `
    <header class="top">
      <div class="brand"><span class="disc-icon" aria-hidden="true"></span>Swingster</div>
      <div class="top-right" id="top-right"></div>
    </header>
    <main class="stage">${inner}</main>
    <footer class="foot">
      Song facts from <a href="https://www.jazzstandards.com/" target="_blank" rel="noopener">JazzStandards.com</a>.
      Playback by Spotify.
    </footer>`;
}

function showError(msg: string): void {
  const el = document.querySelector('#error');
  if (el) {
    el.textContent = msg;
    el.removeAttribute('hidden');
  } else {
    shell(`<div class="card center"><h1 class="display">Hmm.</h1><p class="error">${esc(msg)}</p>
      <button class="btn" id="retry">Try again</button></div>`);
    document.querySelector('#retry')!.addEventListener('click', () => location.reload());
  }
}

// ---------- screens ----------

function setupScreen(): void {
  shell(`
    <div class="card center">
      <h1 class="display">Almost ready</h1>
      <p>Swingster needs a Spotify app Client ID.</p>
      <ol class="steps">
        <li>Create an app at <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>
          with <b>Web Playback SDK</b> and <b>Web API</b>.</li>
        <li>Add the redirect URI <code>${esc(location.origin)}/callback</code>.</li>
        <li>Put <code>SPOTIFY_CLIENT_ID=…</code> in <code>.env</code> and restart <code>npm run dev</code>.</li>
      </ol>
    </div>`);
}

function loginScreen(): void {
  shell(`
    <div class="card center hero">
      <div class="vinyl idle" aria-hidden="true"><div class="label">?</div></div>
      <h1 class="display">Name that standard.</h1>
      <p class="lede">A random jazz standard starts playing. No title, no artist, no hints. Listen, guess, then reveal the story behind the recording.</p>
      <button class="btn primary" id="login">Connect Spotify</button>
      <p class="fine">Requires Spotify Premium. ${songs.length} standards · ${genreStats().reduce((n, g) => n + g.recordings, 0)} recordings.</p>
    </div>`);
  document.querySelector('#login')!.addEventListener('click', () => login());
}

function genrePicker(): string {
  const stats = genreStats();
  const chips = stats
    .map(
      (g) => `
        <label class="genre-chip" title="${plural(g.recordings, 'recording')}">
          <input type="checkbox" value="${esc(g.genre)}" ${session.isGenreSelected(g.genre) ? 'checked' : ''} />
          <span class="genre-name">${esc(g.genre)}</span>
          <span class="genre-count">${plural(g.songs, 'tune')}</span>
        </label>`,
    )
    .join('');
  return `
    <fieldset class="genres">
      <legend class="sub">Genres</legend>
      <div class="genre-tools">
        <button type="button" class="link-btn" id="genres-all">All</button>
        <button type="button" class="link-btn" id="genres-none">None</button>
      </div>
      <div class="genre-list">${chips}</div>
    </fieldset>`;
}

function yearPicker(): string {
  const b = yearBounds();
  if (!b || b.min === b.max) return '';
  return `
    <fieldset class="years">
      <legend class="sub">Recorded</legend>
      <div class="year-readout">
        <span id="year-label"></span>
        <button type="button" class="link-btn" id="years-all">Any year</button>
      </div>
      <div class="year-slider">
        <input type="range" id="year-from" min="${b.min}" max="${b.max}" step="1" value="${session.yearFrom}" aria-label="Earliest recording year" />
        <input type="range" id="year-to" min="${b.min}" max="${b.max}" step="1" value="${session.yearTo}" aria-label="Latest recording year" />
      </div>
      <div class="year-ends"><span>${b.min}</span><span>${b.max}</span></div>
    </fieldset>`;
}

function startScreen(): void {
  shell(`
    <div class="card center hero">
      <div class="vinyl idle" aria-hidden="true"><div class="label">?</div></div>
      <h1 class="display">Ready when you are.</h1>
      <p class="lede" id="left"></p>
      ${genrePicker()}
      ${yearPicker()}
      <button class="btn primary" id="start">Drop the needle</button>
      <p class="error" id="error" hidden></p>
    </div>`);
  renderTopRight();
  const boxes = [...document.querySelectorAll<HTMLInputElement>('.genre-chip input')];
  const fromInput = document.querySelector<HTMLInputElement>('#year-from');
  const toInput = document.querySelector<HTMLInputElement>('#year-to');
  const update = () => {
    const left = session.totalCount - session.playedSelectedCount;
    const anyGenre = boxes.some((b) => b.checked);
    document.querySelector('#left')!.textContent = !anyGenre
      ? 'Pick at least one genre.'
      : session.totalCount === 0
        ? 'No recordings in these genres from those years. Widen the range or pick more genres.'
        : left === 0
          ? `You've heard all ${plural(session.totalCount, 'recording')} that match. Widen your filters or reset the session.`
          : `${plural(left, 'recording')} of ${plural(session.selectedSongCount, 'tune')} left in this session.`;
    // Genre counts follow the year range, so players see what each genre holds in the years they picked.
    const counts = new Map(genreStats((r) => session.inYearRange(r)).map((g) => [g.genre, g]));
    for (const box of boxes) {
      const g = counts.get(box.value);
      const chip = box.closest<HTMLElement>('.genre-chip')!;
      chip.querySelector('.genre-count')!.textContent = plural(g?.songs ?? 0, 'tune');
      chip.title = plural(g?.recordings ?? 0, 'recording');
      chip.classList.toggle('empty', !g);
    }
    if (fromInput && toInput) {
      const from = session.yearFrom;
      const to = session.yearTo;
      fromInput.value = String(from);
      toInput.value = String(to);
      document.querySelector('#year-label')!.textContent = !session.isYearFiltered
        ? 'Any year'
        : from === to
          ? `In ${from}`
          : `${from} – ${to}`;
      document.querySelector<HTMLButtonElement>('#years-all')!.hidden = !session.isYearFiltered;
      const min = Number(fromInput.min);
      const span = Number(fromInput.max) - min;
      // When the thumbs meet, put the one that can still move on top: "from" near the right end, "to" elsewhere.
      fromInput.style.zIndex = from - min > span / 2 ? '2' : '1';
      const slider = document.querySelector<HTMLElement>('.year-slider')!;
      slider.style.setProperty('--from', `${((from - min) / span) * 100}%`);
      slider.style.setProperty('--to', `${((to - min) / span) * 100}%`);
    }
    document.querySelector<HTMLButtonElement>('#start')!.disabled = left === 0;
    renderTopRight();
  };
  const setAll = (on: boolean) => {
    for (const box of boxes) {
      box.checked = on;
      session.setGenreSelected(box.value, on);
    }
    update();
  };
  for (const box of boxes) {
    box.addEventListener('change', () => {
      session.setGenreSelected(box.value, box.checked);
      update();
    });
  }
  if (fromInput && toInput) {
    // Moving one thumb past the other pushes it along, so the range never inverts.
    fromInput.addEventListener('input', () => {
      const from = Number(fromInput.value);
      session.setYearRange(from, Math.max(from, session.yearTo));
      update();
    });
    toInput.addEventListener('input', () => {
      const to = Number(toInput.value);
      session.setYearRange(Math.min(to, session.yearFrom), to);
      update();
    });
    document.querySelector('#years-all')!.addEventListener('click', () => {
      const b = yearBounds()!;
      session.setYearRange(b.min, b.max);
      update();
    });
  }
  document.querySelector('#genres-all')!.addEventListener('click', () => setAll(true));
  document.querySelector('#genres-none')!.addEventListener('click', () => setAll(false));
  document.querySelector('#start')!.addEventListener('click', () => nextTune());
  update();
}

function doneScreen(): void {
  const filtered = session.isYearFiltered || genreStats().some((g) => !session.isGenreSelected(g.genre));
  shell(`
    <div class="card center hero">
      <h1 class="display">That's the whole crate.</h1>
      <p class="lede">You've heard all ${plural(session.totalCount, 'recording')}${filtered ? ' that match your filters' : ''} this session.</p>
      <div class="actions">
        <button class="btn primary" id="again">Start over</button>
        ${filtered ? '<button class="btn" id="genres">Change filters</button>' : ''}
      </div>
    </div>`);
  renderTopRight();
  document.querySelector('#again')!.addEventListener('click', () => {
    session.reset();
    nextTune();
  });
  document.querySelector('#genres')?.addEventListener('click', () => startScreen());
}

function renderTopRight(): void {
  const el = document.querySelector('#top-right');
  if (!el) return;
  el.innerHTML = `<span class="counter">${session.playedSelectedCount} / ${session.totalCount} heard</span>
    <button class="link-btn" id="reset-session" ${session.playedCount === 0 ? 'disabled' : ''}
      title="Forget which recordings you've heard and start a fresh session">Reset session</button>
    <button class="link-btn" id="logout">Log out</button>`;
  el.querySelector('#reset-session')!.addEventListener('click', resetSession);
  el.querySelector('#logout')!.addEventListener('click', async () => {
    await player.pause().catch(() => {});
    logout();
    location.reload();
  });
}

function playingScreen(): void {
  const p = current!;
  shell(`
    <section class="deck">
      <div class="turntable">
        <div class="vinyl" id="vinyl">
          ${revealed && coverUrl ? `<img class="label-img" src="${esc(coverUrl)}" alt="" />` : '<div class="label">?</div>'}
        </div>
      </div>
      <div class="controls">
        <button class="round" id="toggle" aria-label="Play/pause">❚❚</button>
        <div class="progress">
          <input type="range" id="seek" min="0" max="1000" value="0" aria-label="Seek" />
          <div class="times"><span id="pos">0:00</span><span id="dur">0:00</span></div>
        </div>
        <input type="range" id="volume" class="volume" min="0" max="100" value="80" aria-label="Volume" />
      </div>
      <p class="error" id="error" hidden></p>
      <div class="actions">
        ${
          revealed
            ? `<button class="btn primary" id="next">Next tune <kbd>N</kbd></button>`
            : `<button class="btn primary" id="reveal">Reveal <kbd>R</kbd></button>`
        }
      </div>
    </section>
    ${revealed ? revealCard(p) : `<p class="hint">Who's playing? What's the tune? When was it cut?</p>`}
  `);
  renderTopRight();

  document.querySelector('#toggle')!.addEventListener('click', () => player.togglePlay());
  document.querySelector('#reveal')?.addEventListener('click', reveal);
  document.querySelector('#next')?.addEventListener('click', () => nextTune());
  const seek = document.querySelector<HTMLInputElement>('#seek')!;
  seek.addEventListener('change', () => {
    const info = player.info();
    player.seek((Number(seek.value) / 1000) * info.duration);
  });
  const vol = document.querySelector<HTMLInputElement>('#volume')!;
  vol.addEventListener('input', () => player.setVolume(Number(vol.value) / 100));
  updateTransport(player.info());
}

function revealCard({ song, recording: r }: Pick): string {
  const fr = song.firstRecording;
  const firstLine = !fr
    ? `<span class="badge no">Unknown</span> No source we checked dates the tune's first recording.`
    : r.isFirstRecording
      ? fr.certainty === 'documented'
        ? `<span class="badge yes">Yes, this is the first recording</span>`
        : `<span class="badge yes">Yes, the earliest known recording</span>`
      : `<span class="badge no">No</span> The ${fr.certainty === 'documented' ? 'first' : 'earliest known'} recording was by <b>${esc(fr.performer)}</b> (${esc(formatDate(fr.recorded))}).`;
  const recSources = r.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(hostLabel(u))}</a>`).join(', ');
  const songSources = song.sources
    .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`)
    .join('');
  const writers =
    song.lyrics.length > 0
      ? `Music by <b>${esc(list(song.music))}</b>, lyrics by <b>${esc(list(song.lyrics))}</b>`
      : `Written by <b>${esc(list(song.music))}</b>`;
  return `
    <article class="card reveal">
      <p class="kicker">#${song.rank} on JazzStandards.com · ${song.year ?? 'Traditional'}</p>
      <h2 class="display title">${esc(song.title)}</h2>
      <dl class="facts-grid">
        <dt>Performed by</dt>
        <dd><b>${esc(r.performer)}</b>${r.personnel ? `<span class="muted"> (${esc(r.personnel)})</span>` : ''}</dd>
        <dt>Recorded</dt>
        <dd>${esc(formatDate(r.recorded))}${r.location ? `<span class="muted">, ${esc(r.location)}</span>` : ''}</dd>
        ${r.originalRelease ? `<dt>First released on</dt><dd>${esc(r.originalRelease)}</dd>` : ''}
        <dt>Genre</dt>
        <dd><span class="tag">${esc(r.genre)}</span>${r.style !== r.genre ? `<span class="muted"> · ${esc(r.style)}</span>` : ''}</dd>
        <dt>First version?</dt>
        <dd>${firstLine}${fr?.note ? `<div class="muted small">${esc(fr.note)}</div>` : ''}</dd>
        <dt>Written by</dt>
        <dd>${writers}${song.origin ? `<div class="muted small">${esc(song.origin)}</div>` : ''}</dd>
      </dl>
      ${r.note ? `<p class="rec-note">${esc(r.note)}</p>` : ''}
      ${song.facts.length ? `<h3 class="sub">About the tune</h3>
      <ul class="trivia">${song.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
      <h3 class="sub">Sources</h3>
      <p class="sources small">Recording details: ${recSources}</p>
      <p class="sources small">Song history &amp; first recording:</p>
      <ul class="sources small">${songSources}</ul>
      <div class="links">
        <a class="btn ghost" href="${esc(song.jazzStandardsUrl)}" target="_blank" rel="noopener">Learn more on JazzStandards.com ↗</a>
        <a class="btn ghost" href="https://open.spotify.com/track/${esc(r.spotifyId)}" target="_blank" rel="noopener">Open in Spotify ↗</a>
      </div>
    </article>`;
}

function updateTransport(info: PlaybackInfo): void {
  coverUrl = info.coverUrl ?? coverUrl;
  const toggle = document.querySelector('#toggle');
  if (!toggle) return;
  toggle.textContent = info.paused ? '▶' : '❚❚';
  document.querySelector('#vinyl')?.classList.toggle('spinning', !info.paused);
  const seek = document.querySelector<HTMLInputElement>('#seek')!;
  if (document.activeElement !== seek && info.duration > 0) seek.value = String(Math.round((info.position / info.duration) * 1000));
  document.querySelector('#pos')!.textContent = mmss(info.position);
  document.querySelector('#dur')!.textContent = mmss(info.duration);
}

// ---------- actions ----------

async function resetSession(): Promise<void> {
  if (busy || session.playedCount === 0) return;
  if (!confirm(`Reset this session? The ${session.playedCount} recordings you've heard can come up again.`)) return;
  await player.pause().catch(() => {});
  session.reset();
  current = null;
  revealed = false;
  coverUrl = null;
  startScreen();
}

function reveal(): void {
  if (!current || revealed) return;
  revealed = true;
  playingScreen();
  document.querySelector('.reveal')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function nextTune(): Promise<void> {
  if (busy) return;
  busy = true;
  try {
    // Try picks until one plays; recordings Spotify refuses (e.g. region locks) are skipped silently.
    for (let attempt = 0; attempt < 5; attempt++) {
      const pick = session.next();
      if (!pick) {
        current = null;
        doneScreen();
        return;
      }
      session.markPlayed(pick.recording.id);
      current = pick;
      revealed = false;
      coverUrl = null;
      playingScreen();
      if (await player.play(pick.recording.spotifyId)) return;
      console.warn('Skipping unplayable recording', pick.recording.id);
    }
    showError('Spotify could not play several recordings in a row. Check your connection and try again.');
  } catch (e) {
    showError((e as Error).message);
  } finally {
    busy = false;
  }
}

document.addEventListener('keydown', (e) => {
  if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey || !current) return;
  if (e.key === 'r' || e.key === 'R') reveal();
  else if ((e.key === 'n' || e.key === 'N') && revealed) nextTune();
  else if (e.key === ' ') {
    e.preventDefault();
    player.togglePlay();
  }
});

// ---------- boot ----------

async function boot(): Promise<void> {
  document.title = 'Swingster';
  // Dev-only layout preview without Spotify: /?preview (optionally &song=<id>&reveal), or /?preview=start
  const params = new URLSearchParams(location.search);
  if (import.meta.env.DEV && params.get('preview') === 'start') return startScreen();
  if (import.meta.env.DEV && params.has('preview')) {
    const song = songs.find((s) => s.id === params.get('song')) ?? songs[Math.floor(Math.random() * songs.length)];
    current = { song, recording: song.recordings[Number(params.get('rec') ?? 0)] ?? song.recordings[0] };
    revealed = params.has('reveal');
    return playingScreen();
  }
  if (!hasClientId()) return setupScreen();
  const err = await handleCallback();
  if (err) return showError(err);
  if (!isLoggedIn()) return loginScreen();

  shell(`<div class="card center"><div class="vinyl spinning small" aria-hidden="true"><div class="label">?</div></div><p>Warming up the turntable…</p></div>`);
  player.onChange(updateTransport);
  try {
    await player.connect(showError);
  } catch (e) {
    return showError((e as Error).message);
  }
  // Smoothly advance the progress bar between SDK state events.
  setInterval(() => current && updateTransport(player.info()), 500);
  startScreen();
}

boot();
