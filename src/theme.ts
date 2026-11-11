// The look of the playing screen ("LP sleeve"): colours taken from the album cover, with an era palette for
// each recording year as the fallback for black-and-white covers.
//
// Secrecy: nothing here may reach the screen before Reveal. main.ts applies the cover colours only once the
// tune is revealed; until then every tune gets the same sleeve colours.
//
// Nothing moves to the beat: Spotify answers this app's audio-features and audio-analysis requests (the
// only tempo data it has) with 403, and the audio is DRM-protected, so the page can't measure it either.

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

/** Album cover from Spotify's public oEmbed endpoint. Used only by the dev preview, which has no player. */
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
