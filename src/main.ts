import './style.css';
import {
  appSource,
  getCustomClientId,
  handleCallback,
  hasBuiltInClientId,
  hasClientId,
  hasScope,
  isLoggedIn,
  isValidClientId,
  login,
  logout,
  redirectUri,
  setCustomClientId,
} from './auth';
import { formatDate, genreStats, isPlayable, recordingYear, Session, songs, yearBounds, type Pick, type Recording } from './catalog';
import { rememberCover } from './covers';
import { esc } from './html';
import { iconImg } from './icons';
import { parseLineup } from './lineup';
import { DeviceGoneError, hasWidevine, listDevices, mediaActions, RemotePlayer, SwingPlayer, type Device, type PlaybackInfo, type Player } from './player';
import { contrast, extractPalette, fetchCover, type Palette } from './theme';
import { createWall, sleeve, type Wall } from './wall';

const app = document.querySelector<HTMLDivElement>('#app')!;
const session = new Session();
/** Plays in this tab, or (remote mode) on a Spotify app or speaker; chosen in boot(). */
let player: Player = new SwingPlayer();
/** This browser has no Widevine, so it can't play Spotify itself (every browser on iPhone and iPad). */
let noDrm = false;
/** `?remote` forces remote mode in a browser that could play itself, e.g. to play through the desktop app. */
const REMOTE_KEY = 'swingster.remote';
/** The Spotify Connect device picked last, chosen again automatically while Spotify still lists it. */
const DEVICE_KEY = 'swingster.device';
/** Big-screen mode for parties: a TV or projector across the room. `?party` turns it on, `?party=0` off. */
const PARTY_KEY = 'swingster.party';

let current: Pick | null = null;
let revealed = false;
let busy = false;
let coverUrl: string | null = null;
let palette: Palette | null = null;
/** Dev-only layout preview without Spotify (see boot()). */
let preview = false;
let previewPaused = false;

// ---------- helpers ----------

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

/** 1234 → "1,234". */
function num(n: number): string {
  return n.toLocaleString('en-US');
}

function mmss(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** "1956-09-10" → "September 10"; "1956-09" → "September"; "1956" → "". */
function dayAndMonth(recorded: string): string {
  const [y, m, d] = recorded.split('-').map(Number);
  if (!m) return '';
  const date = new Date(Date.UTC(y, m - 1, d || 1));
  return date.toLocaleDateString('en-US', { month: 'long', ...(d ? { day: 'numeric' } : {}), timeZone: 'UTC' });
}

// ---------- big screen (parties) ----------

/**
 * Big-screen mode: everything sized to the window so it reads from across a room, the footer and header
 * extras gone, the screen kept awake and the cursor hidden while the mouse rests. Purely a matter of layout,
 * so it can be switched at any time without redrawing the screen.
 */
let party = false;
let wakeLock: WakeLockSentinel | null = null;
let idleTimer: ReturnType<typeof setTimeout> | undefined;

/** `fullscreen`: also fill the screen (only allowed from a click or key press). */
function setParty(on: boolean, fullscreen = true): void {
  party = on;
  sessionStorage.setItem(PARTY_KEY, on ? '1' : '0');
  document.documentElement.classList.toggle('party', on);
  fitTv();
  fitDrawer();
  document.querySelector('#party')?.replaceWith(partyButton());
  if (on) {
    if (fullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    keepAwake();
    wake();
  } else {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    wakeLock?.release().catch(() => {});
    wakeLock = null;
    clearTimeout(idleTimer);
    document.documentElement.classList.remove('idle');
  }
}

function toggleParty(): void {
  setParty(!party);
}

/** The header button that switches big-screen mode. */
function partyButton(): HTMLButtonElement {
  const b = document.createElement('button');
  b.className = 'pill-btn tv-btn';
  b.id = 'party';
  b.setAttribute('aria-pressed', String(party));
  b.title = party ? 'Back to the normal layout (B)' : 'Big-screen mode for a TV or projector at a party (B)';
  b.innerHTML = party ? 'Exit big screen' : '<span class="tv-icon" aria-hidden="true"></span>Big screen';
  b.addEventListener('click', toggleParty);
  return b;
}

/**
 * Start and form screens are laid out in pixels: on a big screen they grow with the window (--tv, 1× up to
 * 2.5×). What's there to be read from the sofa (the tune's story, the wall of sleeves) grows more (--tv-read,
 * 2× on a 1080p TV, at most 3×).
 */
function fitTv(): void {
  const clamp = (k: number, max: number) => (party ? Math.min(max, Math.max(1, k)) : 1).toFixed(3);
  const s = document.documentElement.style;
  s.setProperty('--tv', clamp(Math.min(innerHeight / 760, innerWidth / 1100), 2.5));
  s.setProperty('--tv-read', clamp(Math.min(innerHeight / 540, innerWidth / 900), 3));
}

/** The browsers built into smart TVs, TV sticks and game consoles: these are always the big screen. */
const TV_BROWSER = /SMART-TV|SmartTV|Tizen|Web0S|webOS|NetCast|HbbTV|BRAVIA|GoogleTV|Android TV|AFT[A-Z]|CrKey|Roku|VIDAA|PhilipsTV|Opera TV|Xbox|PlayStation/i;

/** Keep a TV or laptop from dimming mid-party. The lock is dropped whenever the tab is hidden, so ask again. */
async function keepAwake(): Promise<void> {
  if (!party || wakeLock || document.hidden || !navigator.wakeLock) return;
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (!party) return void lock.release().catch(() => {});
    wakeLock = lock;
    lock.addEventListener('release', () => {
      if (wakeLock === lock) wakeLock = null;
    });
  } catch {
    // Refused (battery saver, an insecure page): the screen may dim, nothing else changes.
  }
}

/** The mouse moved: show the cursor and header, and hide them again after three quiet seconds. */
function wake(): void {
  if (!party) return;
  document.documentElement.classList.remove('idle');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => document.documentElement.classList.add('idle'), 3000);
}

document.addEventListener('pointermove', wake);
document.addEventListener('pointerdown', wake);
addEventListener('resize', () => {
  fitTv();
  fitDrawer();
});

// ---------- colours ----------

interface Colors {
  bg: string;
  ink: string;
  accent: string;
}

/** The plain paper-sleeve colours: every screen before Reveal, and after it until the cover's colours load. */
const SLEEVE: Colors = { bg: '#2a2420', ink: '#efe4cc', accent: '#d9a54a' };

/**
 * After Reveal the background is the cover's main colour, text is black or white, whichever reads better,
 * and the accent is the first cover colour that still reads on it (else the text colour). A black-and-white
 * cover stays black and white: its accent is its lightest or darkest tone, never a colour pushed out of a
 * grey. Before Reveal nothing may depend on the recording, so it's the sleeve (also while the cover loads).
 */
function themeColors(): Colors {
  const p = palette;
  if (!revealed || !current || !p) return SLEEVE;
  const bg = p.dominant;
  const ink = contrast('#ffffff', bg) >= contrast('#141414', bg) ? '#ffffff' : '#141414';
  const inks = p.mono ? [p.light, p.dark] : [p.vibrant, p.vibrant2, p.light, p.dark];
  return { bg, ink, accent: inks.find((c) => contrast(c, bg) >= 3) ?? ink };
}

function applyTheme(): void {
  const c = themeColors();
  const s = document.documentElement.style;
  s.setProperty('--c-bg', c.bg);
  s.setProperty('--c-ink', c.ink);
  s.setProperty('--c-accent', c.accent);
}

/** Remember the cover and work out its palette in the background. Nothing shows it until Reveal. */
function setCover(url: string | null): void {
  if (!url || url === coverUrl) return;
  coverUrl = url;
  // Kept for the wall of sleeves; nothing shows it there before Reveal.
  if (current) rememberCover(current.recording.spotifyId, url);
  palette = null;
  extractPalette(url)
    .then((p) => {
      if (coverUrl !== url) return;
      palette = p;
      if (revealed) applyTheme();
    })
    .catch(() => {});
  // A cover arriving after Reveal replaces the blank sleeve.
  if (revealed && document.querySelector('.front.paper')) playingScreen();
}

// ---------- layout ----------

/** `fit`: the screen is sized to the window and never scrolls (the playing screen). */
function shell(inner: string, fit = false): void {
  closeDrawer();
  document.documentElement.classList.toggle('fit', fit);
  applyTheme();
  app.innerHTML = `
    <header class="top">
      <div class="brand" aria-label="Swingster"><span class="disc-icon" aria-hidden="true"></span><span class="brand-name">Swingster</span></div>
      <div class="top-right" id="top-right"></div>
    </header>
    <main class="stage">${inner}</main>
    <footer class="foot">
      Song facts from <a href="https://www.jazzstandards.com/" target="_blank" rel="noopener">JazzStandards.com</a>.
      Playback by Spotify${appNote()}.
    </footer>`;
  app.querySelector('#app-change')?.addEventListener('click', () => appScreen());
  // Big screen can be switched on every screen, the login and setup ones too (renderTopRight adds the rest).
  app.querySelector('#top-right')!.append(partyButton());
  // Every screen starts at the top, not where the previous one was scrolled to.
  window.scrollTo(0, 0);
}

/** The blank record label: a band across it, the name, a ring of small text and a big "?". */
const LABEL_ART = `<svg class="label-art" viewBox="0 0 100 100" aria-hidden="true">
  <defs><path id="label-ring" d="M 14 50 A 36 36 0 0 0 86 50" /></defs>
  <circle class="ground" cx="50" cy="50" r="50" />
  <rect class="band" x="0" y="20" width="100" height="17" />
  <text class="word" x="50" y="32.5" text-anchor="middle">SWINGSTER</text>
  <text class="q" x="34" y="66" text-anchor="middle">?</text>
  <text class="ring"><textPath href="#label-ring" startOffset="50%" text-anchor="middle">NAME THAT STANDARD</textPath></text>
</svg>`;

/** The sleeve with the record sliding out of it: a blank paper sleeve, or the album cover. */
function pack(cover: string | null, small = false): string {
  const front = cover ? `<div class="front cover"><img src="${esc(cover)}" alt="" /></div>` : '<div class="front paper"></div>';
  const label = cover ? `<img src="${esc(cover)}" alt="" />` : LABEL_ART;
  return `<div class="pack ${small ? 'small' : ''}" aria-hidden="true"><div class="disc" id="disc"><div class="label">${label}</div></div>${front}</div>`;
}

/** `chooseDevice`: in remote mode, offer the device screen (the device went to sleep or vanished). */
function showError(msg: string, chooseDevice = false): void {
  const el = document.querySelector('#error');
  // A listener the shared app doesn't let in sees Spotify refuse them (the Personal tier allows five).
  const ownApp =
    appSource() === 'built-in' && /refused|premium|authenticat|login|token request failed/i.test(msg)
      ? '<span class="own-app-hint"> Not one of the shared app’s five listeners? <button class="link-btn" id="error-own-app">Use your own Spotify app</button></span>'
      : '';
  const deviceBtn = (chooseDevice ? ' <button class="link-btn" id="error-device">Choose a device</button>' : '') + ownApp;
  if (el) {
    el.innerHTML = esc(msg) + deviceBtn;
    el.removeAttribute('hidden');
  } else {
    shell(`<div class="panel center"><h1 class="display">Hmm.</h1><p class="error">${esc(msg)}${deviceBtn}</p>
      <button class="big" id="retry">Try again</button></div>`);
    document.querySelector('#retry')!.addEventListener('click', () => location.reload());
  }
  document.querySelector('#error-device')?.addEventListener('click', () => deviceScreen());
  document.querySelector('#error-own-app')?.addEventListener('click', () => appScreen());
}

/** Errors from the play/pause/seek controls; in remote mode the device may have gone to sleep. */
function controlError(e: unknown): void {
  showError((e as Error).message, e instanceof DeviceGoneError);
}

// ---------- screens ----------

/** Which Spotify app the login goes through, with a way to change it (left out in the dev-only preview). */
function appNote(): string {
  if (preview) return '';
  const src = appSource();
  if (src === 'none') return '';
  const which = src === 'custom' ? `your own Spotify app (${esc(getCustomClientId().slice(0, 6))}…)` : 'Swingster’s shared Spotify app';
  return ` through <span id="app-which">${which}</span> · <button class="link-btn" id="app-change">Change</button>`;
}

/** The site was built without a Spotify app of its own: each visitor connects their own. */
/** The way to the explore page (src/explore/), which works without a login. */
const EXPLORE_LINK = `<p class="explore-link">Not in the mood to guess? <a href="${import.meta.env.BASE_URL}explore/">Find an album to listen to</a></p>`;

function setupScreen(): void {
  shell(`
    <div class="panel center">
      ${pack(null, true)}
      <h1 class="display">Almost ready</h1>
      <p class="lede">This copy of Swingster has no Spotify app built in. Create your own (free, about five minutes)
        and connect it here.</p>
      <button class="big" id="own-app">Set up your Spotify app</button>
      <p class="fine">Running it yourself? Put <code>SPOTIFY_CLIENT_ID=…</code> in <code>.env</code> and restart
        <code>npm run dev</code> instead.</p>
      ${EXPLORE_LINK}
    </div>`);
  document.querySelector('#own-app')!.addEventListener('click', () => appScreen());
}

/**
 * Connect your own Spotify app: Swingster's shared one is on Spotify's Personal tier (once Development Mode), which lets in only
 * five listeners. Step-by-step for someone who has never seen Spotify's developer dashboard.
 */
function appScreen(): void {
  const src = appSource();
  const custom = getCustomClientId();
  const uri = redirectUri();
  shell(`
    <div class="panel center app-setup">
      <h1 class="display">Your own Spotify app</h1>
      <p class="lede">${
        src === 'custom'
          ? 'Swingster is using <b>your own Spotify app</b>.'
          : src === 'built-in'
            ? 'Swingster is using its <b>shared Spotify app</b>, which Spotify lets only five listeners use. If you can’t log in, make your own: it’s free and takes about five minutes.'
            : 'Swingster needs a Spotify app to log you in. Making one is free and takes about five minutes.'
      }</p>
      <ol class="steps guide">
        <li>Open the <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">Spotify
          developer dashboard</a> and log in with the Spotify account you listen with. It must be a <b>Premium</b>
          account.</li>
        <li>Click <b>Create app</b> and fill in the form:
          <ul>
            <li><b>App name</b> and <b>App description</b>: anything, such as <i>My Swingster</i> and <i>Jazz quiz</i>.</li>
            <li><b>Redirect URI</b>: paste this address exactly, then click <b>Add</b>:
              <span class="copy-row"><code id="uri">${esc(uri)}</code><button class="pill-btn" id="copy-uri">Copy</button></span></li>
            <li>Tick the box to agree to Spotify’s <b>Developer Terms of Service</b>.</li>
          </ul>
          Click <b>Save</b>.</li>
        <li>Your app’s page opens. Copy its <b>Client ID</b>, a long code of letters and numbers. Leave
          <b>View client secret</b> alone: Swingster never needs the secret, so never paste it anywhere.</li>
        <li>Paste the Client ID below and click <b>Save and connect</b>. You can log in straight away: as the app’s
          owner you don’t need to add yourself.</li>
        <li><i>Optional:</i> to let up to five friends play through your app, open the <b>User Management</b> tab
          (next to <b>Basic Information</b>), enter each person’s <b>Full name</b> and the <b>Email</b> of their
          Spotify account, exactly as Spotify has it, and click <b>Add user</b>. Each of them needs Premium too.</li>
      </ol>
      <p class="fine">Stuck, or the dashboard looks different? Spotify explains each step in its guide,
        <a href="https://developer.spotify.com/documentation/web-api/concepts/apps" target="_blank" rel="noopener">Apps</a>,
        and adding friends in
        <a href="https://developer.spotify.com/documentation/web-api/concepts/user-management" target="_blank" rel="noopener">User Management</a>.</p>
      <form class="client-form" id="client-form" novalidate>
        <label for="client-id">Client ID</label>
        <input id="client-id" name="client-id" type="text" inputmode="latin" autocomplete="off" autocapitalize="off"
          spellcheck="false" maxlength="64" placeholder="e.g. 0123456789abcdef0123456789abcdef" value="${esc(custom)}" />
        <p class="error" id="client-error" hidden></p>
        <div class="actions">
          <button class="big" type="submit">Save and connect</button>
          ${src === 'custom' && hasBuiltInClientId() ? '<button class="more" type="button" id="use-built-in">Use Swingster’s app instead</button>' : ''}
          ${src !== 'none' ? '<button class="more" type="button" id="app-back">Back</button>' : ''}
        </div>
      </form>
      <p class="fine">The Client ID is saved only in this browser. Changing apps logs you out of Spotify here.</p>
    </div>`);
  const input = document.querySelector<HTMLInputElement>('#client-id')!;
  const errorEl = document.querySelector<HTMLElement>('#client-error')!;
  document.querySelector('#copy-uri')!.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    try {
      await navigator.clipboard.writeText(uri);
      btn.textContent = 'Copied';
    } catch {
      // No clipboard access (an insecure page, or the permission refused): select the text to copy by hand.
      getSelection()?.selectAllChildren(document.querySelector('#uri')!);
      btn.textContent = 'Press Ctrl+C';
    }
  });
  const switchTo = async (id: string) => {
    await player.pause().catch(() => {});
    setCustomClientId(id);
    // Straight on to Spotify's login with the new app.
    login();
  };
  document.querySelector('#client-form')!.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = input.value.trim();
    if (!isValidClientId(id)) {
      errorEl.textContent = id
        ? 'That doesn’t look like a Client ID: it should be 32 letters (a–f) and numbers. Make sure you copied the Client ID, not the Client secret.'
        : 'Paste your app’s Client ID first.';
      errorEl.removeAttribute('hidden');
      input.focus();
      return;
    }
    switchTo(id);
  });
  document.querySelector('#use-built-in')?.addEventListener('click', () => switchTo(''));
  document.querySelector('#app-back')?.addEventListener('click', () => location.reload());
}

/** `again`: logged in, but from before Swingster asked for the permission remote mode needs. */
function loginScreen(again = false): void {
  shell(`
    <div class="panel center">
      ${pack(null, true)}
      <h1 class="display">Name that standard.</h1>
      <p class="lede">A random jazz standard starts playing. No title, no artist, no hints. Listen, guess, then reveal the story behind the recording.</p>
      ${
        again
          ? '<p>This browser can’t play Spotify itself, so Swingster will play through your Spotify app instead. Connect Spotify once more to let it see your devices.</p>'
          : ''
      }
      <button class="big" id="login">Connect Spotify</button>
      ${EXPLORE_LINK}
      ${
        appSource() === 'custom'
          ? `<div class="app-callout mine">
              <p>Logging in through <b>your own Spotify app</b>.</p>
              <button class="more" id="own-app">Change app</button>
            </div>`
          : `<div class="app-callout" role="note">
              <p class="app-callout-title"><span class="app-callout-badge" aria-hidden="true">5</span>Only five listeners can log in here</p>
              <p>Swingster’s shared Spotify app lets in only five people. If Spotify refuses you, connect your own
                Spotify app: it’s free and takes about five minutes.</p>
              <button class="more" id="own-app">Use your own Spotify app</button>
            </div>`
      }
      <p class="fine">Requires Spotify Premium. ${songs.length} standards · ${genreStats().reduce((n, g) => n + g.recordings, 0)} recordings.</p>
    </div>`);
  document.querySelector('#login')!.addEventListener('click', () => login());
  document.querySelector('#own-app')!.addEventListener('click', () => appScreen());
}

function deviceLabel(d: Device): string {
  const type = d.type === 'Smartphone' ? 'phone' : d.type === 'Computer' ? 'computer' : d.type.toLowerCase();
  return `<span class="device-name">${esc(d.name)}</span><span class="device-type">${esc(type)}${d.is_active ? ' · active' : ''}</span>`;
}

/**
 * Remote mode: pick the Spotify app or speaker to play on. With `auto`, the device picked last time is chosen
 * straight away when Spotify still lists it.
 */
async function deviceScreen(auto = false, fetchDevices = listDevices): Promise<void> {
  const remote = player as RemotePlayer;
  await player.pause().catch(() => {});
  shell(`
    <div class="panel center">
      <h1 class="display">Where should it play?</h1>
      <p class="lede">${
        noDrm
          ? 'This browser can’t play Spotify itself: it has no Widevine DRM, like every browser on iPhone and iPad. '
          : ''
      }Swingster can play the tunes through a Spotify app or speaker and be the remote.</p>
      <ol class="steps">
        <li>Open the Spotify app on this phone, or on the computer or speaker you want to hear it on.</li>
        <li>On a phone, play any song for a second so the app stays awake, then come back here.</li>
        <li>Pick it below. Not listed? Tap Refresh.</li>
      </ol>
      <p class="warn"><b>Spoiler alert:</b> the Spotify app shows each tune’s name and cover, on the lock screen too.
        Put the phone face down, or play through a speaker.</p>
      <div class="devices" id="devices"><p class="fine">Looking for your devices…</p></div>
      <button class="more" id="refresh">Refresh</button>
      <p class="error" id="error" hidden></p>
    </div>`);
  renderTopRight();
  const listEl = document.querySelector<HTMLElement>('#devices')!;
  const choose = (d: Device) => {
    remote.useDevice(d);
    localStorage.setItem(DEVICE_KEY, d.id);
    if (!current) return startScreen();
    // Back to the tune that was playing, now on the new device (from the start: Spotify can't hand over a
    // single-track play reliably).
    playingScreen();
    player.play(current.recording.spotifyId).catch(controlError);
  };
  const load = async () => {
    listEl.setAttribute('aria-busy', 'true');
    try {
      const devices = (await fetchDevices()).sort((a, b) => Number(b.is_active) - Number(a.is_active));
      const last = devices.find((d) => d.id === localStorage.getItem(DEVICE_KEY));
      if (auto && last) return choose(last);
      auto = false;
      listEl.innerHTML = devices.length
        ? devices.map((d, i) => `<button class="device" data-i="${i}">${deviceLabel(d)}</button>`).join('')
        : '<p class="fine">No Spotify devices found yet. Open the Spotify app, play something, then tap Refresh.</p>';
      listEl.querySelectorAll<HTMLButtonElement>('.device').forEach((b) =>
        b.addEventListener('click', () => choose(devices[Number(b.dataset.i)])),
      );
    } catch (e) {
      listEl.innerHTML = '';
      showError((e as Error).message);
    } finally {
      listEl.removeAttribute('aria-busy');
    }
  };
  document.querySelector('#refresh')!.addEventListener('click', load);
  await load();
}

function genrePicker(): string {
  const stats = genreStats();
  const chips = stats
    .map(
      (g) => `
        <label class="genre-chip" title="${plural(g.recordings, 'recording')}">
          <input type="checkbox" value="${esc(g.genre)}" ${session.isGenreSelected(g.genre) ? 'checked' : ''} />
          <span class="genre-name">${esc(g.genre)}</span>
          <span class="genre-count" data-max="${plural(g.songs, 'tune')}">${plural(g.songs, 'tune')}</span>
        </label>`,
    )
    .join('');
  return `
    <fieldset class="genres">
      <legend class="sub">Genres
        <span class="genre-tools">
          <button type="button" class="link-btn" id="genres-all">All</button>
          <button type="button" class="link-btn" id="genres-none">None</button>
        </span>
      </legend>
      <div class="genre-list">${chips}</div>
    </fieldset>`;
}

/** A little Santa Claus cap, drawn next to the Christmas switch. */
const SANTA_CAP = `<svg class="switch-icon" viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false">
  <path d="M5 24 C6 13 12 6 20 6 C25 6 28 10 28.5 15 L26 15.5 C25 12 23 11 21 11.5 C17 13 14 18 13 24 Z" fill="#c8262c" />
  <rect x="3" y="22.5" width="17" height="5" rx="2.5" fill="#fbf8f2" stroke="#d9d2c4" stroke-width="0.8" />
  <circle cx="27.5" cy="17.5" r="3" fill="#fbf8f2" stroke="#d9d2c4" stroke-width="0.8" />
</svg>`;

/** The on/off filters under the genre list. Each counts the tunes it would leave, within every other filter. */
const SWITCHES: { id: string; label: string; title: string; icon?: string; has: (r: Recording) => boolean; on: () => boolean; set: (on: boolean) => void }[] = [
  {
    id: 'dance-only',
    label: 'Danceable only',
    title: 'Tunes with a steady rhythm section that swing and blues dancers can dance to',
    has: (r: Recording) => session.isDanceable(r),
    on: () => session.danceableOnly,
    set: (on: boolean) => session.setDanceableOnly(on),
  },
  {
    id: 'live-only',
    label: 'Live recordings only',
    title: 'Concerts, festivals, clubs and ballrooms: recorded in front of an audience',
    has: (r: Recording) => r.live === true,
    on: () => session.liveOnly,
    set: (on: boolean) => session.setLiveOnly(on),
  },
  {
    id: 'christmas-only',
    label: 'Christmas only',
    title: 'Christmas and holiday tunes, and anything recorded for a Christmas album or concert',
    icon: SANTA_CAP,
    has: (r: Recording) => r.christmas,
    on: () => session.christmasOnly,
    set: (on: boolean) => session.setChristmasOnly(on),
  },
];

/** Whether a recording passes every switch that's on. */
const inSwitches = (r: Recording): boolean => session.inLiveFilter(r) && session.inDanceFilter(r) && session.inChristmasFilter(r);

/** Tunes that have a recording passing a switch and the genre, year and other switches' filters (whether or not the switch is on). */
function switchTunes(sw: (typeof SWITCHES)[number]): number {
  const others = SWITCHES.filter((o) => o !== sw && o.on());
  return songs.filter((song) =>
    song.recordings.some(
      (r) => sw.has(r) && isPlayable(r) && session.isGenreSelected(r.genre) && session.inYearRange(r) && others.every((o) => o.has(r)),
    ),
  ).length;
}

/** Switches with at least one playable recording to switch to. */
function availableSwitches(): typeof SWITCHES {
  return SWITCHES.filter((sw) => songs.some((s) => s.recordings.some((r) => sw.has(r) && isPlayable(r))));
}

function switchPicker(): string {
  const switches = availableSwitches();
  if (!switches.length) return '';
  return `
    <div class="live-row">${switches
      .map(
        (sw) => `
      <label class="live-switch" title="${esc(sw.title)}">
        <input type="checkbox" role="switch" id="${sw.id}" ${sw.on() ? 'checked' : ''} />
        <span class="switch-track" aria-hidden="true"><span class="switch-knob"></span></span>${sw.icon ?? ''}
        <span class="live-label">${esc(sw.label)}</span>
        <span class="genre-count" id="${sw.id.replace('-only', '')}-count"></span>
      </label>`,
      )
      .join('')}
    </div>`;
}

/** The recordings marked as not danceable: take a mark back, or copy the list to correct the catalog with. */
function renderFlops(onChange: () => void): void {
  const el = document.querySelector<HTMLDetailsElement>('#flops')!;
  const flops = session.notDanceable();
  el.hidden = flops.length === 0;
  const name = ({ song, recording: r }: Pick) => `${song.title}, ${r.performer} (${recordingYear(r)})`;
  el.innerHTML = `
    <summary>${plural(flops.length, 'recording')} you marked not danceable</summary>
    <ul>${flops
      .map((p) => `<li><span>${esc(name(p))}</span><button type="button" class="link-btn" data-id="${esc(p.recording.id)}" aria-label="Undo: ${esc(name(p))}">Undo</button></li>`)
      .join('')}</ul>
    <button type="button" class="pill-btn" id="copy-flops">Copy list</button>`;
  el.querySelectorAll<HTMLButtonElement>('[data-id]').forEach((btn) =>
    btn.addEventListener('click', () => {
      session.setNotDanceable(btn.dataset.id!, false);
      renderFlops(onChange);
      onChange();
      el.querySelector('summary')!.focus();
    }),
  );
  const copy = el.querySelector<HTMLButtonElement>('#copy-flops')!;
  copy.addEventListener('click', async () => {
    const lines = flops.map((p) => `${p.recording.id}: ${name(p)}`).join('\n');
    try {
      await navigator.clipboard.writeText(lines);
      copy.textContent = 'Copied';
    } catch {
      // No clipboard access: show the text, selected, to copy by hand.
      const area = document.createElement('textarea');
      area.readOnly = true;
      area.value = lines;
      area.setAttribute('aria-label', 'Recordings marked not danceable');
      copy.replaceWith(area);
      area.select();
    }
  });
}

function yearPicker(): string {
  const b = yearBounds();
  if (!b || b.min === b.max) return '';
  const options = Array.from({ length: b.max - b.min + 1 }, (_, i) => `<option>${b.min + i}</option>`).join('');
  return `
    <fieldset class="years">
      <legend class="sub">Recorded</legend>
      <div class="year-readout">
        <span class="year-pick"><select id="year-from-pick" aria-label="Earliest recording year">${options}</select></span>
        <span aria-hidden="true">–</span>
        <span class="year-pick"><select id="year-to-pick" aria-label="Latest recording year">${options}</select></span>
      </div>
      <div class="year-slider">
        <input type="range" id="year-from" min="${b.min}" max="${b.max}" step="1" value="${session.yearFrom}" aria-label="Earliest recording year" />
        <input type="range" id="year-to" min="${b.min}" max="${b.max}" step="1" value="${session.yearTo}" aria-label="Latest recording year" />
      </div>
      <div class="year-ends"><span>${b.min}</span><button type="button" class="link-btn" id="years-all">Any year</button><span>${b.max}</span></div>
    </fieldset>`;
}

function startScreen(): void {
  shell(`
    <div class="panel center start-panel">
      <h1 class="display">Ready when you are.</h1>
      <p class="lede" id="left"></p>
      ${genrePicker()}
      ${switchPicker()}
      <details class="flops" id="flops" hidden></details>
      <div class="start-go">
        ${yearPicker()}
        <button class="big start" id="start"><span class="needle" aria-hidden="true"></span>Drop the needle</button>
      </div>
      ${EXPLORE_LINK}
      <p class="error" id="error" hidden></p>
    </div>`);
  renderTopRight();
  const boxes = [...document.querySelectorAll<HTMLInputElement>('.genre-chip input')];
  const fromInput = document.querySelector<HTMLInputElement>('#year-from');
  const toInput = document.querySelector<HTMLInputElement>('#year-to');
  const fromPick = document.querySelector<HTMLSelectElement>('#year-from-pick');
  const toPick = document.querySelector<HTMLSelectElement>('#year-to-pick');
  const switches = availableSwitches().map((sw) => ({ sw, box: document.querySelector<HTMLInputElement>(`#${sw.id}`)! }));
  const update = () => {
    const left = session.totalCount - session.playedSelectedCount;
    const anyGenre = boxes.some((b) => b.checked);
    document.querySelector('#left')!.textContent = !anyGenre
      ? 'Pick at least one genre.'
      : session.totalCount === 0
        ? `No recordings match. Widen the years${session.danceableOnly ? ', turn off danceable only' : ''}${session.liveOnly ? ', turn off live only' : ''}${session.christmasOnly ? ', turn off Christmas only' : ''} or pick more genres.`
        : left === 0
          ? `You've heard all ${plural(session.totalCount, 'recording')} that match. Widen your filters or reset the session.`
          : `${plural(left, 'recording')} of ${plural(session.selectedSongCount, 'tune')} left in this session.`;
    // Genre counts follow the year range and the switches, so players see what each genre holds in what they picked.
    const counts = new Map(
      genreStats((r) => session.inYearRange(r) && inSwitches(r)).map((g) => [g.genre, g]),
    );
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
      fromPick!.value = String(from);
      toPick!.value = String(to);
      // Hidden but still taking its space, so the readout doesn't shift sideways while dragging.
      document.querySelector<HTMLButtonElement>('#years-all')!.style.visibility = session.isYearFiltered ? '' : 'hidden';
      const min = Number(fromInput.min);
      const span = Number(fromInput.max) - min;
      // When the thumbs meet, put the one that can still move on top: "from" near the right end, "to" elsewhere.
      fromInput.style.zIndex = from - min > span / 2 ? '2' : '1';
      const slider = document.querySelector<HTMLElement>('.year-slider')!;
      slider.style.setProperty('--from', `${((from - min) / span) * 100}%`);
      slider.style.setProperty('--to', `${((to - min) / span) * 100}%`);
    }
    for (const { sw, box } of switches) {
      const tunes = switchTunes(sw);
      box.closest<HTMLElement>('.live-switch')!.querySelector('.genre-count')!.textContent = plural(tunes, 'tune');
      box.closest<HTMLElement>('.live-switch')!.classList.toggle('empty', tunes === 0);
    }
    document.querySelector<HTMLButtonElement>('#start')!.disabled = left === 0;
    renderTopRight();
  };
  for (const { sw, box } of switches) {
    box.addEventListener('change', () => {
      sw.set(box.checked);
      update();
    });
  }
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
    // The year pickers push the other end along too.
    fromPick!.addEventListener('change', () => {
      const from = Number(fromPick!.value);
      session.setYearRange(from, Math.max(from, session.yearTo));
      update();
    });
    toPick!.addEventListener('change', () => {
      const to = Number(toPick!.value);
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
  renderFlops(update);
  update();
}

function doneScreen(): void {
  closeWall();
  const filtered =
    session.liveOnly || session.danceableOnly || session.christmasOnly || session.isYearFiltered || genreStats().some((g) => !session.isGenreSelected(g.genre));
  shell(`
    <div class="panel center">
      ${pack(null, true)}
      <h1 class="display">That's the whole crate.</h1>
      <p class="lede">You've heard all ${plural(session.totalCount, 'recording')}${filtered ? ' that match your filters' : ''} this session.</p>
      <div class="actions">
        <button class="big" id="again">Start over</button>
        ${filtered ? '<button class="more" id="genres">Change filters</button>' : ''}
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
  // Every screen's shell has this slot.
  const el = document.querySelector('#top-right')!;
  const remote = player instanceof RemotePlayer ? player : null;
  el.innerHTML = `${
    remote?.deviceId
      ? `<button class="link-btn" id="device" title="Playing on ${esc(remote.deviceName)}. Choose where the music plays">♪ ${esc(remote.deviceName)}</button>`
      : ''
  }<button class="heard" id="history" title="The tunes you've heard this session" ${heardPicks().length ? '' : 'disabled'}>
      <span class="heard-stack" aria-hidden="true"></span>
      <span class="counter">${session.playedSelectedCount}<span class="of"> / ${session.totalCount}</span><span class="word"> heard</span></span>
    </button>
    <span id="party"></span>
    <button class="pill-btn" id="reset-session" ${session.playedCount === 0 ? 'disabled' : ''}
      title="Forget which recordings you've heard and start a fresh session">Reset<span class="wide-only"> session</span></button>
    <button class="pill-btn" id="logout">Log out</button>`;
  el.querySelector('#party')!.replaceWith(partyButton());
  el.querySelector('#device')?.addEventListener('click', () => deviceScreen());
  // The last three sleeves, newest on top.
  const stack = el.querySelector('.heard-stack')!;
  for (const p of heardPicks().slice(-3)) stack.append(sleeve(p));
  el.querySelector('#history')!.addEventListener('click', openWall);
  el.querySelector('#reset-session')!.addEventListener('click', resetSession);
  el.querySelector('#logout')!.addEventListener('click', async () => {
    await player.pause().catch(() => {});
    logout();
    location.reload();
  });
}

/** Was this the first recording of the tune? The answer the game cares most about after the title. */
function firstVerdict({ song, recording: r }: Pick): { kind: 'yes' | 'no' | 'unknown'; label: string; detail: string } {
  const fr = song.firstRecording;
  if (!fr) return { kind: 'unknown', label: 'First recording unknown', detail: '' };
  if (r.isFirstRecording) return { kind: 'yes', label: fr.certainty === 'documented' ? 'The first recording' : 'Earliest known recording', detail: '' };
  return {
    kind: 'no',
    label: 'Not the first recording',
    detail: `The ${fr.certainty === 'documented' ? 'first' : 'earliest known'} recording was by ${fr.performer} (${formatDate(fr.recorded)}).`,
  };
}

/** The verdict as a line of text; only the small ✓ / ✗ / ? disc carries colour. */
function verdictPill(v: { kind: 'yes' | 'no' | 'unknown'; label: string }): string {
  const mark = v.kind === 'yes' ? '✓' : v.kind === 'no' ? '✗' : '?';
  return `<span class="verdict ${v.kind}"><span class="mark" aria-hidden="true">${mark}</span>${esc(v.label)}</span>`;
}

/** The "Not danceable" button, only while Danceable only is on: it's where a wrong label spoils the dancing. */
const FLOP_BUTTON = '<button class="flop" id="flop"></button>';

function renderFlop(): void {
  const btn = document.querySelector('#flop');
  if (!btn || !current) return;
  const marked = !session.isDanceable(current.recording);
  btn.innerHTML = marked ? '✓ Marked not danceable · <u>Undo</u>' : 'Not danceable <kbd>D</kbd>';
  btn.classList.toggle('marked', marked);
}

/** Marks the tune playing as not danceable, or takes it back. It plays on, so the guess isn't spoiled. */
function toggleFlop(): void {
  if (!current || !document.querySelector('#flop')) return;
  session.setNotDanceable(current.recording.id, session.isDanceable(current.recording));
  renderFlop();
}

function playingScreen(): void {
  const p = current!;
  const flop = session.danceableOnly ? FLOP_BUTTON : '';
  const transport = `
    <div class="transport">
      <button class="round" id="toggle" aria-label="Play/pause"></button>
      <input type="range" id="seek" class="seek" min="0" max="1000" value="0" aria-label="Seek" />
      <input type="range" id="volume" class="volume" min="0" max="100" value="${Math.round(player.volume * 100)}" aria-label="Volume"
        ${player.supportsVolume ? '' : 'hidden'} />
      <div class="times"><span id="pos">0:00</span><span id="dur">0:00</span></div>
    </div>
    <p class="error" id="error" hidden></p>`;
  if (!revealed) {
    shell(
      `<section class="deck">
        ${pack(null)}
        <div class="info mystery">
          <div class="head">
            <h1 class="title">Name that standard.</h1>
            <p class="lede">Listen. Guess the tune, the band and the year. Then reveal.</p>
          </div>
          <div class="actions">
            <button class="big" id="reveal">Reveal <kbd>R</kbd></button>
            ${flop}
          </div>
          ${transport}
        </div>
      </section>`,
      true,
    );
  } else {
    const { song, recording: r } = p;
    const day = dayAndMonth(r.recorded);
    const v = firstVerdict(p);
    shell(
      `<section class="deck">
        ${pack(coverUrl)}
        <div class="info">
          <div class="head">
            <p class="eyebrow">${esc(r.genre)}${r.live ? ' · <span class="live-tag">Live</span>' : ''}</p>
            <h1 class="title ${song.title.length > 22 ? 'long' : ''}">${esc(song.title)}</h1>
            <p class="performer">${esc(r.performer)}</p>
          </div>
          <div class="date">
            <span class="year">${recordingYear(r)}</span>
            <span class="day">${r.dateIsRelease ? `Released${day ? ` ${esc(day)}` : ''}` : day ? esc(day) : 'Recorded'}${r.location ? `<small>${esc(r.location)}</small>` : ''}</span>
          </div>
          <div class="first">${verdictPill(v)}</div>
          <div class="actions">
            <button class="big" id="next">Next tune <kbd>N</kbd></button>
            <button class="more" id="more">More about the tune &amp; band <kbd>I</kbd></button>
            ${flop}
          </div>
          ${transport}
        </div>
      </section>`,
      true,
    );
    document.querySelector('.info')!.classList.add('in');
  }
  renderTopRight();
  renderFlop();

  document.querySelector('#toggle')!.addEventListener('click', togglePlay);
  document.querySelector('#reveal')?.addEventListener('click', reveal);
  document.querySelector('#next')?.addEventListener('click', () => nextTune());
  document.querySelector('#more')?.addEventListener('click', openDrawer);
  document.querySelector('#flop')?.addEventListener('click', toggleFlop);
  const seek = document.querySelector<HTMLInputElement>('#seek')!;
  seek.addEventListener('change', () => {
    const info = player.info();
    player.seek((Number(seek.value) / 1000) * info.duration).catch(controlError);
  });
  const vol = document.querySelector<HTMLInputElement>('#volume')!;
  vol.addEventListener('input', () => player.setVolume(Number(vol.value) / 100));
  updateTransport(playbackInfo());
}

function playbackInfo(): PlaybackInfo {
  if (preview) return { paused: previewPaused, position: 0, duration: 0, ended: false, coverUrl: null };
  return player.info();
}

function updateTransport(info: PlaybackInfo): void {
  setCover(info.coverUrl);
  document.documentElement.style.setProperty('--spin', info.paused ? 'paused' : 'running');
  const toggle = document.querySelector('#toggle');
  if (toggle) toggle.textContent = info.paused ? '▶' : '❚❚';
  const seek = document.querySelector<HTMLInputElement>('#seek');
  if (!seek) return;
  if (document.activeElement !== seek && info.duration > 0) seek.value = String(Math.round((info.position / info.duration) * 1000));
  document.querySelector('#pos')!.textContent = mmss(info.position);
  document.querySelector('#dur')!.textContent = mmss(info.duration);
}

// ---------- More about the tune & band ----------

const drawer = document.createElement('aside');
drawer.className = 'drawer';
drawer.setAttribute('aria-label', 'About this recording');
drawer.hidden = true;
const scrim = document.createElement('div');
scrim.className = 'scrim';
scrim.hidden = true;
document.body.append(scrim, drawer);
scrim.addEventListener('click', closeDrawer);
let drawerOpener: HTMLElement | null = null;

function lineupHtml({ recording: r }: Pick): string {
  const { members, notes } = parseLineup(r.personnel);
  if (!members.length && !notes.length) return `<p class="muted">Our sources don't list the musicians on this recording.</p>`;
  // One row per player: a picture of their instrument, the name, and the instrument (blank when unknown).
  const rows = members
    .map(
      (m) => `<li class="player">
          <span class="badge ${m.icon ? '' : 'none'}">${m.icon ? iconImg(m.icon) : ''}</span>
          <b>${esc(m.name)}</b>
          <span class="inst">${esc(m.instruments.join(', '))}</span>
        </li>`,
    )
    .join('');
  return `${rows ? `<ul class="players">${rows}</ul>` : ''}${notes.length ? `<p class="muted small">${notes.map(esc).join(' · ')}</p>` : ''}`;
}

/** A tune from the wall: where it is in the session, and whether the wall has one before and after it. */
interface WallPlace {
  heard: number;
  of: number;
  prev: boolean;
  next: boolean;
}

function drawerHtml(p: Pick, place?: WallPlace): string {
  const { song, recording: r } = p;
  const v = firstVerdict(p);
  const fr = song.firstRecording;
  const writers = song.lyrics.length
    ? `Music by <b>${esc(list(song.music))}</b>, lyrics by <b>${esc(list(song.lyrics))}</b>`
    : `Written by <b>${esc(list(song.music))}</b>`;
  const ago = place && place.of - place.heard;
  return `
    <header class="d-head">
      <h2>${esc(song.title)}</h2>
      <button class="close" id="close" aria-label="Close">✕</button>
    </header>
    ${
      place
        ? `<div class="d-place">
        <span class="d-cover"></span>
        <div class="d-where">
          <p class="d-performer">${esc(r.performer)} · ${recordingYear(r)}</p>
          <p class="d-count">#${num(place.heard)} of ${num(place.of)} heard${ago ? ` · ${ago === 1 ? '1 tune' : `${num(ago)} tunes`} ago` : ' · the latest'}</p>
        </div>
        <div class="d-steps">
          <button class="close" id="d-prev" aria-label="Previous on the wall" ${place.prev ? '' : 'disabled'}>‹</button>
          <button class="close" id="d-after" aria-label="Next on the wall" ${place.next ? '' : 'disabled'}>›</button>
        </div>
      </div>`
        : ''
    }
    <div class="d-body">
    <section class="d-rec">
      <h3>This recording</h3>
      <dl>
        <dt>Billed as</dt><dd><b>${esc(r.performer)}</b></dd>
        <dt>${r.dateIsRelease ? 'Released' : r.live ? 'Recorded live' : 'Recorded'}</dt><dd>${esc(formatDate(r.recorded))}${r.dateIsRelease ? ' (recording date unknown)' : ''}${r.location ? `, ${esc(r.location)}` : ''}</dd>
        ${r.originalRelease ? `<dt>First released on</dt><dd>${esc(r.originalRelease)}</dd>` : ''}
        <dt>Style</dt><dd>${esc(r.genre)}${r.style !== r.genre ? ` · ${esc(r.style)}` : ''}</dd>
      </dl>
      ${r.note ? `<p class="note">${esc(r.note)}</p>` : ''}
    </section>
    <section class="d-band">
      <h3>The band</h3>
      ${lineupHtml(p)}
    </section>
    <section class="d-first">
      <h3>First recording?</h3>
      <p>${verdictPill(v)}</p>
      ${v.detail ? `<p>${esc(v.detail)}</p>` : ''}
      ${fr?.note ? `<p class="muted small">${esc(fr.note)}</p>` : ''}
    </section>
    <section class="d-tune">
      <h3>The tune</h3>
      <p>${writers}${song.year ? ` in ${song.year}` : ''}.</p>
      ${song.origin ? `<p class="muted">${esc(song.origin)}</p>` : ''}
      ${song.facts.length ? `<ul class="facts">${song.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
    </section>
    <section class="d-sources">
      <h3>Sources</h3>
      <p class="small">Recording details: ${r.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(hostLabel(u))}</a>`).join(', ')}</p>
      <p class="small">Song history &amp; first recording:</p>
      <ul class="small">${song.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul>
      <p class="links">
        ${song.jazzStandardsUrl ? `<a href="${esc(song.jazzStandardsUrl)}" target="_blank" rel="noopener">Learn more on JazzStandards.com ↗</a>` : ''}
        <a href="https://open.spotify.com/track/${esc(r.spotifyId)}" target="_blank" rel="noopener">Open in Spotify ↗</a>
      </p>
    </section>
    </div>
    ${place ? '' : '<button class="big wide" id="d-next">Next tune <kbd>N</kbd></button>'}`;
}

/** Only reachable once a tune is revealed: the More button and the I key exist only then. */
function openDrawer(): void {
  drawerOpener = document.activeElement as HTMLElement | null;
  showDrawer(drawerHtml(current!));
  drawer.querySelector('#d-next')!.addEventListener('click', () => nextTune());
}

/** `focus`: the button to focus once it's open (the close button unless given). */
function showDrawer(html: string, focus = '#close'): void {
  drawer.innerHTML = html;
  drawer.hidden = scrim.hidden = false;
  drawer.scrollTop = 0;
  fitDrawer();
  requestAnimationFrame(() => document.documentElement.classList.add('drawer-open'));
  drawer.querySelector('#close')!.addEventListener('click', closeDrawer);
  // Stepping to the end of the wall disables the button just pressed: the focus goes to ✕ instead.
  const target = drawer.querySelector<HTMLButtonElement>(focus)!;
  (target.disabled ? drawer.querySelector<HTMLButtonElement>('#close')! : target).focus();
}

/**
 * On the big screen the story fills the screen in columns, with no scrolling: it starts at the reading size
 * and shrinks a step at a time (to no smaller than normal) until it all fits. More room means more columns.
 */
function fitDrawer(): void {
  if (!party || drawer.hidden) {
    drawer.style.removeProperty('--drawer-zoom');
    return;
  }
  const max = Number.parseFloat(document.documentElement.style.getPropertyValue('--tv-read')) || 1;
  let k = max;
  for (;;) {
    drawer.style.setProperty('--drawer-zoom', k.toFixed(2));
    if (drawer.scrollHeight <= drawer.clientHeight || k <= 1) break;
    k = Math.max(1, k - 0.1);
  }
}

function closeDrawer(): void {
  if (drawer.hidden) return;
  storyAt = null;
  document.documentElement.classList.remove('drawer-open');
  drawer.hidden = scrim.hidden = true;
  if (drawerOpener?.isConnected) drawerOpener.focus();
}

// ---------- the wall of sleeves: the tunes heard this session ----------

let wall: Wall | null = null;
let wallPicks: Pick[] = [];
/** The wall tune the drawer shows, as an index into wallPicks; null when it shows the tune playing (or is shut). */
let storyAt: number | null = null;

/** The tunes heard this session, oldest first, leaving out the one playing until it's revealed. */
function heardPicks(): Pick[] {
  const picks = session.history();
  const hidden = !revealed && current?.recording.id;
  return hidden ? picks.filter((p) => p.recording.id !== hidden) : picks;
}

function openWall(): void {
  if (wall || !heardPicks().length) return;
  wallPicks = heardPicks();
  wall = createWall({
    parent: document.body,
    picks: wallPicks,
    onStory: (i, el) => {
      drawerOpener = el;
      showStory(i);
    },
    onClose: closeWall,
  });
  // Everything behind the wall is out of reach of the mouse, Tab and screen readers until it closes.
  app.inert = true;
  document.documentElement.classList.add('wall-open');
  wall.el.querySelector<HTMLButtonElement>('#wall-close')!.focus();
}

function closeWall(): void {
  if (!wall) return;
  closeDrawer();
  wall.destroy();
  wall = null;
  app.inert = false;
  document.documentElement.classList.remove('wall-open');
  document.querySelector<HTMLButtonElement>('#history')?.focus();
}

/** The full story of a tune from the wall, with ‹ › to step through the wall in its order. */
function showStory(i: number, focus?: string): void {
  storyAt = i;
  const p = wallPicks[i];
  showDrawer(drawerHtml(p, { heard: i + 1, of: wallPicks.length, prev: wall!.step(i, -1) !== null, next: wall!.step(i, 1) !== null }), focus);
  drawer.querySelector('.d-cover')!.append(sleeve(p));
  // The cover makes the top taller: fit again.
  fitDrawer();
  drawer.querySelector('#d-prev')!.addEventListener('click', () => stepStory(-1));
  drawer.querySelector('#d-after')!.addEventListener('click', () => stepStory(1));
}

/** The tune before or after on the wall, which scrolls along so closing lands on it. */
function stepStory(d: number): void {
  const i = wall!.step(storyAt!, d);
  if (i === null) return;
  drawerOpener = wall!.show(i);
  showStory(i, d < 0 ? '#d-prev' : '#d-after');
}

// ---------- confirm dialog ----------

/** A modal question in the sleeve style, in place of the browser's confirm(). Resolves true on confirm. */
function confirmDialog(o: { title: string; body: string; confirm: string; cancel: string }): Promise<boolean> {
  const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const root = document.createElement('div');
  root.className = 'modal-wrap';
  root.innerHTML = `
    <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="m-title" aria-describedby="m-body">
      <span class="modal-disc" aria-hidden="true"></span>
      <h2 id="m-title">${esc(o.title)}</h2>
      <p id="m-body">${esc(o.body)}</p>
      <div class="actions">
        <button class="more" id="m-cancel">${esc(o.cancel)}</button>
        <button class="big" id="m-ok">${esc(o.confirm)}</button>
      </div>
    </div>`;
  document.body.append(root);
  requestAnimationFrame(() => root.classList.add('open'));
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button')];
  buttons[0].focus();
  return new Promise((resolve) => {
    const done = (answer: boolean) => {
      document.removeEventListener('keydown', onKey, true);
      root.remove();
      if (opener?.isConnected) opener.focus();
      resolve(answer);
    };
    // Captured before the page's own shortcuts, so Escape, R, N and Space don't reach the game behind it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') done(false);
      else if (e.key === 'Tab') {
        // Keep focus on the two buttons.
        const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
        buttons[(i + (e.shiftKey ? buttons.length - 1 : 1)) % buttons.length].focus();
      } else if (e.key === 'Enter' || e.key === ' ') return;
      else return e.stopPropagation();
      e.preventDefault();
      e.stopPropagation();
    };
    document.addEventListener('keydown', onKey, true);
    root.addEventListener('click', (e) => e.target === root && done(false));
    root.querySelector('#m-cancel')!.addEventListener('click', () => done(false));
    root.querySelector('#m-ok')!.addEventListener('click', () => done(true));
  });
}

// ---------- actions ----------

function togglePlay(): void {
  if (preview) {
    previewPaused = !previewPaused;
    updateTransport(playbackInfo());
  } else player.togglePlay().catch(controlError);
}

async function resetSession(): Promise<void> {
  if (busy || session.playedCount === 0) return;
  const ok = await confirmDialog({
    title: 'Start a fresh session?',
    body: `You've heard ${plural(session.playedCount, 'recording')} this session. Reset, and ${session.playedCount === 1 ? 'it' : 'they'} can come up again.`,
    confirm: 'Reset session',
    cancel: 'Keep listening',
  });
  if (!ok || busy) return;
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
}

/** Clear everything the last tune left on screen, so nothing from it shows before the next Reveal. */
function startPick(pick: Pick): void {
  closeWall();
  current = pick;
  revealed = false;
  coverUrl = null;
  palette = null;
  playingScreen();
}

async function nextTune(): Promise<void> {
  if (busy) return;
  if (preview) return previewNext();
  busy = true;
  try {
    // Try picks until one plays; recordings Spotify refuses (e.g. region locks) are skipped silently.
    for (let attempt = 0; attempt < 5; attempt++) {
      const pick = session.next();
      if (!pick) {
        current = null;
        revealed = false;
        doneScreen();
        return;
      }
      session.markPlayed(pick.recording.id);
      startPick(pick);
      if (await player.play(pick.recording.spotifyId)) return;
      // Not heard after all: skipped for the rest of the session, retried in the next one.
      session.markUnplayable(pick.recording.id);
      console.warn('Skipping unplayable recording', pick.recording.id);
    }
    showError('Spotify could not play several recordings in a row. Check your connection and try again.');
  } catch (e) {
    controlError(e);
  } finally {
    busy = false;
  }
}

/** Dev preview: no player, so the cover comes from Spotify's public oEmbed endpoint instead of the SDK. */
function previewNext(pick = session.next()): void {
  if (!pick) return doneScreen();
  session.markPlayed(pick.recording.id);
  startPick(pick);
  fetchCover(pick.recording.spotifyId).then((url) => current === pick && setCover(url));
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') return drawer.hidden ? closeWall() : closeDrawer();
  if (storyAt !== null && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    e.preventDefault();
    return stepStory(e.key === 'ArrowLeft' ? -1 : 1);
  }
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.metaKey || e.ctrlKey || e.altKey) return;
  if (party) wake();
  if ((e.key === 'b' || e.key === 'B') && !wall && drawer.hidden) return toggleParty();
  if (!current) return;
  // Behind the wall only play/pause reaches the tune: R, N, I and D would change what's on screen under it.
  if (wall && e.key !== ' ') return;
  if (e.key === 'r' || e.key === 'R') reveal();
  else if ((e.key === 'd' || e.key === 'D') && drawer.hidden) toggleFlop();
  // A TV remote's OK button: Reveal, then Next tune. A focused button or link keeps Enter for itself.
  else if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement)) {
    if (!drawer.hidden) return;
    e.preventDefault();
    if (revealed) nextTune();
    else reveal();
  }
  else if ((e.key === 'n' || e.key === 'N') && revealed) nextTune();
  else if ((e.key === 'i' || e.key === 'I') && revealed) (drawer.hidden ? openDrawer() : closeDrawer());
  else if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) {
    e.preventDefault();
    togglePlay();
  }
});

// The OS media controls (media keys, lock screen) drive Swingster, not Spotify's own queue.
mediaActions.next = () => {
  if (current) nextTune();
};
mediaActions.previous = () => {
  if (current) player.seek(0).catch(controlError);
};

// A hidden tab polls less or not at all (iOS suspends it), so ask Spotify what is playing as soon as it's back.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) keepAwake();
  if (document.hidden || preview) return;
  player.resync().catch(() => {}).finally(() => current && updateTransport(player.info()));
});

// ---------- boot ----------

async function boot(): Promise<void> {
  document.title = 'Swingster';
  // Dev-only layout preview without Spotify: /?preview (optionally &song=<id>&rec=<n>&reveal&heard=<n>), or
  // /?preview=start, =setup or =devices
  const params = new URLSearchParams(location.search);
  if (params.has('remote')) sessionStorage.setItem(REMOTE_KEY, params.get('remote') === '0' ? '0' : '1');
  // Kept for the tab's life, like remote mode; full screen needs a click or key press, so not on load.
  if (params.has('party')) sessionStorage.setItem(PARTY_KEY, params.get('party') === '0' ? '0' : '1');
  // A TV's own browser starts on the big screen unless it was switched off in this tab.
  const partyPref = sessionStorage.getItem(PARTY_KEY);
  if (partyPref === '1' || (partyPref === null && TV_BROWSER.test(navigator.userAgent))) setParty(true, false);
  if (import.meta.env.DEV && params.get('preview') === 'start') return startScreen();
  if (import.meta.env.DEV && params.get('preview') === 'setup') return setupScreen();
  if (import.meta.env.DEV && params.get('preview') === 'devices') {
    player = new RemotePlayer();
    noDrm = true;
    const fake = (id: string, name: string, type: string, is_active = false): Device =>
      ({ id, name, type, is_active, supports_volume: false, volume_percent: null });
    return deviceScreen(false, async () => [fake('a', 'Kitchen speaker', 'Speaker'), fake('b', 'iPhone', 'Smartphone', true), fake('c', 'MacBook Pro', 'Computer')]);
  }
  if (import.meta.env.DEV && params.has('preview')) {
    preview = true;
    // &heard=<n>: a session that has already heard n tunes, for the wall of sleeves.
    for (let n = Number(params.get('heard')); n > 0; n--) {
      const pick = session.next();
      if (!pick) break;
      session.markPlayed(pick.recording.id);
    }
    // A tune with no playable recording yet falls back to a random pick instead of crashing.
    const song = songs.find((s) => s.id === params.get('song'));
    const recs = song?.recordings.filter(isPlayable) ?? [];
    const pick = song && recs.length ? { song, recording: recs[Number(params.get('rec') ?? 0)] ?? recs[0] } : session.next();
    previewNext(pick);
    if (params.has('reveal')) reveal();
    return;
  }
  if (!hasClientId()) return setupScreen();
  const err = await handleCallback();
  if (err) return showError(err);
  if (!isLoggedIn()) return loginScreen();

  noDrm = !(await hasWidevine());
  if (noDrm || sessionStorage.getItem(REMOTE_KEY) === '1') {
    if (!hasScope('user-read-playback-state')) return loginScreen(true);
    player = new RemotePlayer();
    player.onChange(updateTransport);
    setInterval(() => current && updateTransport(player.info()), 500);
    return deviceScreen(true);
  }

  shell(`<div class="panel center">${pack(null, true)}<p>Warming up the turntable…</p></div>`);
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
