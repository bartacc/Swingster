// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from 'vitest';

const album = (id: string, title: string) => ({
  id, title, artist: 'Tester & Co', years: '1958', genre: 'Swing', tunes: ['Tune'], spotifyTrackId: `t-${id}`, spotifyAlbumId: `a-${id}` as string | undefined,
  moods: ['happy'], occasions: ['listening'], vocals: 'instrumental', sound: ['swing'],
});
vi.mock('../data/albums.json', () => ({ default: [album('one', 'One <b>'), { ...album('two', 'Two'), spotifyTitle: 'Two on One' }, { ...album('nolink', 'No link'), spotifyAlbumId: undefined }] }));
const { fetchCover, extractPalette } = vi.hoisted(() => ({
  fetchCover: vi.fn(async (): Promise<string | null> => null),
  extractPalette: vi.fn(async () => ({ dominant: '#103060', vibrant: '#ffcc00', vibrant2: '#ff0000', dark: '#000000', light: '#ffffff', mono: false })),
}));
vi.mock('../theme', async (original) => ({ ...(await original<typeof import('../theme')>()), fetchCover, extractPalette }));
const pageColor = () => document.documentElement.style.getPropertyValue('--c-bg');
const flush = () => new Promise((r) => setTimeout(r));

const text = () => document.querySelector('#stage')!.textContent!;
const press = (label: string) => {
  const b = [...document.querySelectorAll<HTMLButtonElement>('#stage button')].find((x) => x.textContent!.trim().startsWith(label));
  if (!b) throw new Error(`no button "${label}" in: ${text()}`);
  b.click();
};
const answerAll = () => ['Happy', 'Just listening', 'Either', 'Vintage swing'].forEach(press);

beforeEach(async () => {
  vi.resetModules();
  fetchCover.mockClear();
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(Math, 'random').mockReturnValue(0);
  document.body.innerHTML = '<div id="app"></div>';
  await import('./main');
});

it('asks four questions, then suggests an album with a Spotify link and its cover', () => {
  expect(text()).toContain('Question 1 of 4');
  answerAll();
  expect(document.querySelector('h1')!.textContent).toBe('One <b>');
  expect(text()).toContain('Tester & Co');
  expect(text()).toContain('Recorded 1958');
  expect(document.querySelector('#stage a.big')!.getAttribute('href')).toBe('https://open.spotify.com/album/a-one');
  expect(fetchCover).toHaveBeenCalledWith('a-one', 'album');
});

it('shows another album, then says when there are none left, leaving out albums without a Spotify page', () => {
  answerAll();
  press('Show another album');
  expect(document.querySelector('h1')!.textContent).toBe('Two');
  expect(text()).toContain('On Spotify it’s part of “Two on One”');
  press('Show another album');
  expect(text()).toContain('every album we have');
  press('Start over');
  expect(text()).toContain('Question 1 of 4');
});

it('starts over from the first question, forgetting the answers', () => {
  answerAll();
  press('Start over');
  expect(text()).toContain('Question 1 of 4');
  expect(document.querySelector('.chosen')).toBeNull();
});

it('goes back a question and keeps the earlier answer marked', () => {
  press('Mellow');
  document.querySelector<HTMLButtonElement>('#back')!.click();
  expect(document.querySelector('.chosen')!.textContent).toBe('Mellow');
});

it('says which answers the album misses', () => {
  ['Blue', 'Just listening', 'Either', 'Vintage swing'].forEach(press);
  expect(text()).toContain('Not a perfect match for “Blue”');
});

it('takes the page colours from the cover, and goes back to the plain ones for the questions', async () => {
  fetchCover.mockResolvedValueOnce('https://cover/one');
  expect(pageColor()).toBe('#2a2420');
  answerAll();
  await flush();
  expect(pageColor()).toBe('#103060');
  press('Start over');
  expect(pageColor()).toBe('#2a2420');
});

it('ignores a cover that arrives after its album is gone', async () => {
  let arrive!: (url: string) => void;
  fetchCover.mockReturnValueOnce(new Promise((r) => (arrive = r)));
  answerAll();
  press('Start over');
  arrive('https://cover/one');
  await flush();
  expect(pageColor()).toBe('#2a2420');
});
