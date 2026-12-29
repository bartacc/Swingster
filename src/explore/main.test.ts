// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from 'vitest';

const album = (id: string, title: string) => ({
  id, title, artist: 'Tester & Co', years: '1958', genre: 'Swing', tunes: ['Tune'], spotifyTrackId: `t-${id}`, spotifyAlbumId: `a-${id}`,
  moods: ['happy'], occasions: ['listening'], vocals: 'instrumental', sound: ['swing'],
});
vi.mock('../data/albums.json', () => ({ default: [album('one', 'One <b>'), album('two', 'Two')] }));
const fetchCover = vi.hoisted(() => vi.fn(async () => null));
vi.mock('../theme', () => ({ fetchCover }));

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
  expect(fetchCover).toHaveBeenCalledWith('t-one');
});

it('shows another album, then says when there are none left', () => {
  answerAll();
  press('Show another album');
  expect(document.querySelector('h1')!.textContent).toBe('Two');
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
