// @vitest-environment jsdom
// Cover colours: the palette taken from an album cover, WCAG contrast, and the dev preview's cover lookup.
// jsdom has no image decoding or canvas, so Image and the canvas context are replaced by fakes that hand
// extractPalette the pixels each test describes.

import { afterEach, describe, expect, it, vi } from 'vitest';
import { contrast, extractPalette, fetchCover } from './theme';

type RGB = [number, number, number];

/** Fills the fake 48×48 cover with colours in the given shares (they should add up to 1). */
function fakeCover(parts: [RGB, number][], loads = true): void {
  const total = 48 * 48;
  const data = new Uint8ClampedArray(total * 4);
  let i = 0;
  for (const [[r, g, b], share] of parts) {
    for (let n = 0; n < Math.round(share * total) && i < total; n++, i++) data.set([r, g, b, 255], i * 4);
  }
  // Rounding leftovers take the last colour.
  for (; i < total; i++) data.set([...parts.at(-1)![0], 255], i * 4);

  class FakeImage {
    crossOrigin = '';
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    set src(_url: string) {
      setTimeout(() => (loads ? this.onload?.() : this.onerror?.()));
    }
  }
  vi.stubGlobal('Image', FakeImage);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    drawImage: () => {},
    getImageData: () => ({ data }),
  } as unknown as CanvasRenderingContext2D);
}

const hue = (hex: string): number => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === min) return 0;
  const d = max - min;
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return h * 60;
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('contrast', () => {
  it('is 21 for black on white, either way round', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrast('#ffffff', '#000000')).toBeCloseTo(21, 5);
  });

  it('is 1 for a colour on itself', () => {
    expect(contrast('#336699', '#336699')).toBe(1);
  });

  it('matches the WCAG ratio for a mid grey', () => {
    // #777777 on white is the classic 4.48:1.
    expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
  });
});

describe('extractPalette', () => {
  it('takes the most common colour as dominant and the most saturated ones as vibrant', async () => {
    fakeCover([
      [[200, 30, 30], 0.6],
      [[30, 30, 200], 0.3],
      [[255, 255, 255], 0.1],
    ]);
    const p = await extractPalette('cover.jpg');
    expect(p.dominant).toBe('#c81e1e');
    expect(p.mono).toBe(false);
    expect(hue(p.vibrant)).toBeCloseTo(0, 0);
    expect(hue(p.vibrant2)).toBeCloseTo(240, 0);
    expect(p.light).toBe('#ffffff');
    // The darkest colour, pushed down to at most 10% lightness.
    expect(contrast(p.dark, '#000000')).toBeLessThan(1.5);
  });

  it('uses the complement when the cover has only one hue', async () => {
    fakeCover([
      [[200, 30, 30], 0.7],
      [[255, 255, 255], 0.3],
    ]);
    const p = await extractPalette('cover.jpg');
    expect(p.mono).toBe(false);
    expect(hue(p.vibrant2)).toBeCloseTo(160, 0);
  });

  it('reads light, magenta-red and green colours', async () => {
    fakeCover([
      [[255, 200, 200], 0.4], // light: lightness above one half
      [[200, 30, 100], 0.3], // red, with more blue than green
      [[30, 200, 30], 0.3], // green
    ]);
    const p = await extractPalette('cover.jpg');
    expect(p.dominant).toBe('#ffc8c8');
    expect(hue(p.vibrant)).toBeCloseTo(335, 0);
    expect(hue(p.vibrant2)).toBeCloseTo(120, 0);
  });

  it('marks a black-and-white cover as mono', async () => {
    fakeCover([
      [[20, 20, 20], 0.5],
      [[128, 128, 128], 0.3],
      [[240, 240, 240], 0.2],
    ]);
    const p = await extractPalette('cover.jpg');
    expect(p.mono).toBe(true);
    expect(p.dominant).toBe('#141414');
  });

  it('rejects when the cover does not load', async () => {
    fakeCover([[[0, 0, 0], 1]], false);
    await expect(extractPalette('missing.jpg')).rejects.toThrow('Could not load missing.jpg');
  });
});

describe('fetchCover', () => {
  it('returns the oEmbed thumbnail of a track', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ thumbnail_url: 'https://i.scdn.co/image/abc' })));
    vi.stubGlobal('fetch', fetchMock);
    expect(await fetchCover('track123')).toBe('https://i.scdn.co/image/abc');
    expect(fetchMock).toHaveBeenCalledWith('https://open.spotify.com/oembed?url=https://open.spotify.com/track/track123');
  });

  it('can ask for an album', async () => {
    const fetchMock = vi.fn(async () => new Response('{}'));
    vi.stubGlobal('fetch', fetchMock);
    await fetchCover('album1', 'album');
    expect(fetchMock).toHaveBeenCalledWith('https://open.spotify.com/oembed?url=https://open.spotify.com/album/album1');
  });

  it('returns null when Spotify has no thumbnail, answers an error, or cannot be reached', async () => {
    vi.stubGlobal('fetch', async () => new Response('{}'));
    expect(await fetchCover('x')).toBeNull();
    vi.stubGlobal('fetch', async () => new Response('nope', { status: 404 }));
    expect(await fetchCover('x')).toBeNull();
    vi.stubGlobal('fetch', async () => {
      throw new TypeError('offline');
    });
    expect(await fetchCover('x')).toBeNull();
  });
});
