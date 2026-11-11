// Shared engine for the visual prototypes in prototypes/*.html (dev server only; `npm run build` ignores them).
//
// Each prototype gets:
// - a real recording from the catalog (?song=<id>&rec=<n> to pin one, otherwise random),
// - its album cover, fetched from Spotify's public oEmbed endpoint (no login needed; the real app gets it
//   from the Web Playback SDK instead), and a colour palette extracted from that cover,
// - its "era" (from the recording year) and an estimated tempo (from the genre),
// - a swing beat clock that writes CSS custom properties every frame, so the CSS can move to the beat,
// - a HUD with play/pause, Reveal and Next, with the app's keyboard shortcuts.
//
// The secrecy rule from the app still holds: before Reveal, nothing on screen depends on the recording.

import { formatDate, recordingYear, songs, isPlayable, type Pick, type Song } from '../src/catalog';

// ---------- eras ----------

export interface Era {
  id: 'jazz-age' | 'swing-era' | 'bebop' | 'sleeve' | 'fusion';
  name: string;
  years: string;
  /** Hand-picked era palette, used after Reveal when the cover has no usable colour (or hasn't loaded). */
  colors: { bg: string; ink: string; accent: string; accent2: string };
}

export const ERAS: Era[] = [
  { id: 'jazz-age', name: 'The Jazz Age', years: '1917–1934', colors: { bg: '#14110b', ink: '#f3e6c4', accent: '#d4a640', accent2: '#3f7a6d' } },
  { id: 'swing-era', name: 'The Swing Era', years: '1935–1945', colors: { bg: '#f2e4c8', ink: '#1d2440', accent: '#c8322b', accent2: '#1d4f91' } },
  { id: 'bebop', name: 'Bebop', years: '1946–1954', colors: { bg: '#16161a', ink: '#f5f1e8', accent: '#f2c230', accent2: '#e2433b' } },
  { id: 'sleeve', name: 'The LP Sleeve Era', years: '1955–1968', colors: { bg: '#0f2a3d', ink: '#ffffff', accent: '#3fb5d9', accent2: '#f28c28' } },
  { id: 'fusion', name: 'Fusion & Beyond', years: '1969–today', colors: { bg: '#2a0f3d', ink: '#fff4e0', accent: '#ff5fa2', accent2: '#ffd23f' } },
];

export function eraFor(year: number): Era {
  if (year < 1935) return ERAS[0];
  if (year < 1946) return ERAS[1];
  if (year < 1955) return ERAS[2];
  if (year < 1969) return ERAS[3];
  return ERAS[4];
}

/**
 * Rough tempo by genre. Spotify retired its audio-features (tempo/energy) endpoint for new apps and the
 * audio is DRM-protected, so we can't measure it. A per-recording `bpm` field in the catalog would beat this.
 */
const GENRE_BPM: Record<string, number> = {
  'Early jazz': 180,
  Swing: 165,
  Bebop: 230,
  'Cool jazz': 130,
  'Hard bop': 170,
  'Soul jazz': 115,
  'Modal & post-bop': 150,
  'Mainstream jazz': 140,
  'Avant-garde & free jazz': 200,
  'Contemporary jazz': 125,
  'Vocal jazz': 110,
  Other: 120,
};

/** Tempo for every tune before Reveal. */
export const MYSTERY_BPM = 140;

// ---------- track ----------

export interface Track extends Pick {
  year: number;
  era: Era;
  bpm: number;
  date: string;
}

export function pickTrack(params = new URLSearchParams(location.search)): Track {
  // ?era=<id> narrows the random pick to one era, to try each costume.
  const eraId = params.get('era');
  const ok = (r: Song['recordings'][number]) => isPlayable(r) && (!eraId || eraFor(recordingYear(r)).id === eraId);
  const playable = songs.filter((s) => s.recordings.some(ok));
  const song = playable.find((s) => s.id === params.get('song')) ?? playable[Math.floor(Math.random() * playable.length)];
  const recs = song.recordings.filter(ok);
  const recording = params.has('rec') ? (recs[Number(params.get('rec'))] ?? recs[0]) : recs[Math.floor(Math.random() * recs.length)];
  const year = recordingYear(recording);
  return { song, recording, year, era: eraFor(year), bpm: GENRE_BPM[recording.genre] ?? 140, date: formatDate(recording.recorded) };
}

export async function fetchCover(spotifyId: string): Promise<string | null> {
  try {
    const res = await fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/track/${spotifyId}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { thumbnail_url?: string };
    return data.thumbnail_url ?? null;
  } catch {
    return null;
  }
}

// ---------- palette ----------

export interface Palette {
  /** Most common colour in the cover. */
  dominant: string;
  /** Most saturated, reasonably common colour: the one to make things glow with. */
  vibrant: string;
  /** Second vibrant colour, distinct in hue from the first. */
  vibrant2: string;
  dark: string;
  light: string;
  /** Up to 6 representative colours, most common first. */
  swatches: string[];
  /** True when the cover is basically black and white (common for 1920s–50s reissues). */
  mono: boolean;
}

type RGB = [number, number, number];

const hex = ([r, g, b]: RGB) => `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;

function hsl([r, g, b]: RGB): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

function fromHsl(h: number, s: number, l: number): RGB {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

export function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${url}`));
    img.src = url;
  });
}

/** Quantise the cover into 4-bit-per-channel buckets and pick roles from the biggest ones. */
export async function extractPalette(url: string): Promise<Palette> {
  const img = await loadImage(url);
  const size = 48;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, size, size);
  const px = ctx.getImageData(0, 0, size, size).data;
  const buckets = new Map<number, { n: number; sum: RGB }>();
  for (let i = 0; i < px.length; i += 4) {
    const key = ((px[i] >> 4) << 8) | ((px[i + 1] >> 4) << 4) | (px[i + 2] >> 4);
    const b = buckets.get(key) ?? { n: 0, sum: [0, 0, 0] };
    b.n++;
    b.sum[0] += px[i]; b.sum[1] += px[i + 1]; b.sum[2] += px[i + 2];
    buckets.set(key, b);
  }
  const colors = [...buckets.values()]
    .map((b) => ({ n: b.n, rgb: b.sum.map((v) => v / b.n) as RGB }))
    .map((c) => ({ ...c, hsl: hsl(c.rgb) }))
    .sort((a, b) => b.n - a.n);
  const total = size * size;
  const dominant = colors[0];
  const score = (c: (typeof colors)[number]) => c.hsl[1] * (1 - Math.abs(c.hsl[2] - 0.5) * 1.6) * Math.sqrt(c.n / total);
  const byVibrance = [...colors].sort((a, b) => score(b) - score(a));
  const vibrantC = byVibrance[0];
  const mono = vibrantC.hsl[1] < 0.18 || score(vibrantC) < 0.02;
  const hueDist = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));
  const vibrant2C = byVibrance.find((c) => hueDist(c.hsl[0], vibrantC.hsl[0]) > 40 && c.hsl[1] > 0.2) ?? null;
  // Boost vibrant colours so they read as "neon" even when the cover is muted.
  const boost = (c: { hsl: [number, number, number] }, l = 0.58): string => hex(fromHsl(c.hsl[0], Math.max(0.7, c.hsl[1]), l));
  const byLight = [...colors].sort((a, b) => a.hsl[2] - b.hsl[2]);
  const vibrant = mono ? '#e8b04a' : boost(vibrantC);
  const vibrant2 = vibrant2C && !mono ? boost(vibrant2C) : hex(fromHsl((hsl(hexToRgb(vibrant))[0] + 160) % 360, 0.75, 0.6));
  return {
    dominant: hex(dominant.rgb),
    vibrant,
    vibrant2,
    dark: hex(fromHsl(byLight[0].hsl[0], Math.min(byLight[0].hsl[1], 0.5), Math.min(byLight[0].hsl[2], 0.1))),
    light: hex(fromHsl(byLight[byLight.length - 1].hsl[0], Math.min(byLight[byLight.length - 1].hsl[1], 0.4), Math.max(byLight[byLight.length - 1].hsl[2], 0.9))),
    swatches: colors.slice(0, 6).map((c) => hex(c.rgb)),
    mono,
  };
}

export function hexToRgb(h: string): RGB {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// ---------- swing clock ----------

/**
 * Drives the page from a simulated beat (the real app would sync it to the SDK's position).
 * Writes on <html> every frame:
 *   --beat      0→1 through each quarter note
 *   --pulse     1 on each beat, decaying to 0 (a kick)
 *   --back      like --pulse but only on beats 2 and 4: the backbeat swing lives on
 *   --swing8    1 on the swung upbeat (2/3 through the beat: long-short eighths), decaying
 *   --sway      -1…1 pendulum over two beats, eased so it lingers at the ends like a dancer
 *   --bar       0→1 through each 4-beat bar
 *   --energy    0→1, ramps up while playing and down when paused, so things settle when you pause
 */
export class SwingClock {
  bpm = 140;
  playing = true;
  /** Seconds of simulated "song" time, for the progress bar. */
  position = 0;
  readonly duration = 200;
  private last = performance.now();
  private beats = 0;
  private energy = 0;
  private listeners: ((beat: number) => void)[] = [];
  private reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(private root: HTMLElement = document.documentElement) {
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - this.last) / 1000);
      this.last = now;
      this.energy += ((this.playing ? 1 : 0) - this.energy) * Math.min(1, dt * (this.playing ? 2 : 4));
      if (this.playing) {
        const before = Math.floor(this.beats);
        this.beats += (dt * this.bpm) / 60;
        this.position = (this.position + dt) % this.duration;
        const after = Math.floor(this.beats);
        if (after !== before) this.listeners.forEach((l) => l(after));
      }
      this.write();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  onBeat(fn: (beat: number) => void): void {
    this.listeners.push(fn);
  }

  private write(): void {
    const e = this.reduced ? 0 : this.energy;
    const beat = this.beats % 1;
    const n = Math.floor(this.beats) % 4;
    const decay = (t: number) => Math.exp(-t * 6);
    const pulse = decay(beat) * e;
    const back = n % 2 === 1 ? pulse : 0;
    const swing8 = beat >= 2 / 3 ? decay((beat - 2 / 3) * 3) * e : 0;
    const two = (this.beats % 2) / 2;
    const sway = -Math.cos(two * Math.PI * 2) * e; // smooth, lingers at the extremes
    const s = this.root.style;
    s.setProperty('--beat', beat.toFixed(3));
    s.setProperty('--pulse', pulse.toFixed(3));
    s.setProperty('--back', back.toFixed(3));
    s.setProperty('--swing8', swing8.toFixed(3));
    s.setProperty('--sway', sway.toFixed(3));
    s.setProperty('--bar', ((this.beats % 4) / 4).toFixed(3));
    s.setProperty('--energy', e.toFixed(3));
  }
}

// ---------- HUD ----------

export const PROTOTYPES = [
  { file: 'juke-joint.html', name: 'Juke Joint Neon' },
  { file: 'sleeve.html', name: 'LP Sleeve' },
  { file: 'era-poster.html', name: 'Era Poster' },
  { file: 'cover-dance.html', name: 'Cover Kaleidoscope' },
  { file: 'bandstand.html', name: 'Bandstand' },
];

export interface Game {
  track: Track;
  clock: SwingClock;
  revealed: boolean;
  cover: string | null;
  palette: Palette | null;
  /** Same actions as the HUD buttons, for prototypes that put their own controls on the page. */
  act(a: 'play' | 'reveal' | 'next'): void;
}

export interface PrototypeHooks {
  /** Called on every state change: reveal, play/pause, cover/palette loaded. */
  render(game: Game): void;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export { esc };

export function startPrototype(hooks: PrototypeHooks): Game {
  const params = new URLSearchParams(location.search);
  const track = pickTrack(params);
  const clock = new SwingClock();
  const game: Game = { track, clock, revealed: params.has('reveal'), cover: null, palette: null, act: () => {} };
  if (params.has('paused')) clock.playing = false;

  const here = location.pathname.split('/').pop();
  const hud = document.createElement('nav');
  hud.className = 'proto-hud';
  hud.innerHTML = `
    <select class="proto-pick" aria-label="Prototype">${PROTOTYPES.map((p) => `<option value="${p.file}" ${p.file === here ? 'selected' : ''}>${p.name}</option>`).join('')}</select>
    <button data-act="play" aria-label="Play/pause"></button>
    <button data-act="reveal"></button>
    <button data-act="next">Next <kbd>N</kbd></button>`;
  document.body.appendChild(hud);
  const style = document.createElement('style');
  style.textContent = `
    .proto-hud { position: fixed; left: 50%; bottom: 14px; transform: translateX(-50%); z-index: 100; display: flex; gap: 6px; align-items: center;
      padding: 6px; border-radius: 999px; background: rgb(20 18 16 / 0.82); backdrop-filter: blur(8px); color: #f5efe4;
      font: 500 13px/1 Inter, system-ui, sans-serif; box-shadow: 0 6px 24px rgb(0 0 0 / 0.35); max-width: calc(100vw - 16px); flex-wrap: wrap; justify-content: center; }
    .proto-hud button, .proto-hud select { font: inherit; color: inherit; background: rgb(255 255 255 / 0.1); border: 0; border-radius: 999px; padding: 8px 12px; cursor: pointer; }
    .proto-hud button:hover, .proto-hud select:hover { background: rgb(255 255 255 / 0.2); }
    .proto-hud select option { color: #111; }
    .proto-hud kbd { font: 500 10px/1 Inter, sans-serif; border: 1px solid currentColor; border-radius: 3px; padding: 1px 4px; opacity: 0.6; margin-left: 4px; }`;
  document.head.appendChild(style);

  const update = () => {
    hud.querySelector<HTMLButtonElement>('[data-act=play]')!.textContent = clock.playing ? '❚❚' : '▶';
    hud.querySelector<HTMLButtonElement>('[data-act=reveal]')!.innerHTML = game.revealed ? 'Hide <kbd>R</kbd>' : 'Reveal <kbd>R</kbd>';
    document.documentElement.dataset.revealed = String(game.revealed);
    // Every tune swings at the same tempo until Reveal, so the beat can't hint at the genre.
    clock.bpm = game.revealed ? track.bpm : MYSTERY_BPM;
    document.documentElement.dataset.era = game.revealed ? track.era.id : 'mystery';
    hooks.render(game);
  };
  const act = (a: string) => {
    if (a === 'play') clock.playing = !clock.playing;
    else if (a === 'reveal') game.revealed = !game.revealed;
    else if (a === 'next') {
      const p = new URLSearchParams(location.search);
      p.delete('song'); p.delete('rec'); p.delete('reveal'); // keeps ?era
      location.search = p.toString();
      return;
    }
    update();
  };
  game.act = act;
  hud.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-act]')?.dataset.act;
    if (a) act(a);
  });
  hud.querySelector('select')!.addEventListener('change', (e) => {
    location.href = `${(e.target as HTMLSelectElement).value}${location.search}`;
  });
  document.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ') { e.preventDefault(); act('play'); }
    else if (e.key.toLowerCase() === 'r') act('reveal');
    else if (e.key.toLowerCase() === 'n') act('next');
  });

  update();
  // The cover loads in the background; nothing shows it until Reveal.
  fetchCover(track.recording.spotifyId).then(async (url) => {
    game.cover = url;
    if (url) game.palette = await extractPalette(url).catch(() => null);
    update();
  });
  return game;
}

/** Set --c-bg/--c-ink/--c-accent/--c-accent2 from the cover palette (revealed), the era (revealed, no cover yet), or a mystery default. */
export function applyColors(game: Game, mystery: Era['colors']): Era['colors'] {
  let c = mystery;
  if (game.revealed && game.palette) {
    const p = game.palette;
    c = { bg: p.dark, ink: p.light, accent: p.vibrant, accent2: p.vibrant2 };
  } else if (game.revealed) {
    c = game.track.era.colors;
  }
  const s = document.documentElement.style;
  s.setProperty('--c-bg', c.bg);
  s.setProperty('--c-ink', c.ink);
  s.setProperty('--c-accent', c.accent);
  s.setProperty('--c-accent2', c.accent2);
  return c;
}

export function mmss(s: number): string {
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}

/** WCAG contrast ratio between two hex colours. */
export function contrast(a: string, b: string): number {
  const lum = (h: string) => {
    const [r, g, bl] = hexToRgb(h).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
