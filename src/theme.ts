// The look of the playing screen ("LP sleeve"): after Reveal the page takes its colours from the album
// cover. Black-and-white covers (common for 1920s–50s reissues) keep the page black and white too.
//
// Secrecy: nothing here may reach the screen before Reveal. main.ts applies the cover colours only once the
// tune is revealed; until then every tune gets the same sleeve colours.
//
// Nothing moves to the beat: Spotify answers this app's audio-features and audio-analysis requests (the
// only tempo data it has) with 403, and the audio is DRM-protected, so the page can't measure it either.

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
  /** True when the cover is basically black and white: its "vibrant" colours are then too weak to use. */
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

function loadImage(url: string): Promise<HTMLImageElement> {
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
  const vibrant = boost(vibrantC);
  // No second distinct hue in the cover: use the first one's complement.
  const vibrant2 = vibrant2C ? boost(vibrant2C) : hex(fromHsl((vibrantC.hsl[0] + 160) % 360, 0.75, 0.6));
  return {
    dominant: hex(dominant.rgb),
    vibrant,
    vibrant2,
    dark: hex(fromHsl(byLight[0].hsl[0], Math.min(byLight[0].hsl[1], 0.5), Math.min(byLight[0].hsl[2], 0.1))),
    light: hex(fromHsl(byLight[byLight.length - 1].hsl[0], Math.min(byLight[byLight.length - 1].hsl[1], 0.4), Math.max(byLight[byLight.length - 1].hsl[2], 0.9))),
    mono,
  };
}

function hexToRgb(h: string): RGB {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// ---------- contrast ----------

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

// ---------- page colours ----------

export interface Colors {
  bg: string;
  ink: string;
  accent: string;
}

/** The plain paper-sleeve colours: every screen that shows no album cover, or while the cover's colours load. */
export const SLEEVE: Colors = { bg: '#2a2420', ink: '#efe4cc', accent: '#d9a54a' };

/**
 * The page's colours for a cover: the background is the cover's main colour, text is black or white, whichever
 * reads better, and the accent is the first cover colour that still reads on it (else the text colour). A
 * black-and-white cover stays black and white: its accent is its lightest or darkest tone, never a colour
 * pushed out of a grey.
 */
export function coverColors(p: Palette): Colors {
  const bg = p.dominant;
  const ink = contrast('#ffffff', bg) >= contrast('#141414', bg) ? '#ffffff' : '#141414';
  const inks = p.mono ? [p.light, p.dark] : [p.vibrant, p.vibrant2, p.light, p.dark];
  return { bg, ink, accent: inks.find((c) => contrast(c, bg) >= 3) ?? ink };
}

export function applyColors(c: Colors): void {
  const s = document.documentElement.style;
  s.setProperty('--c-bg', c.bg);
  s.setProperty('--c-ink', c.ink);
  s.setProperty('--c-accent', c.accent);
}

/** Cover of a track or album from Spotify's public oEmbed endpoint, which needs no login. */
export async function fetchCover(spotifyId: string, kind: 'track' | 'album' = 'track'): Promise<string | null> {
  try {
    const res = await fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/${kind}/${spotifyId}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { thumbnail_url?: string };
    return data.thumbnail_url ?? null;
  } catch {
    return null;
  }
}
