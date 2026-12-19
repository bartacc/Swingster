// @vitest-environment jsdom
// The dashboard state lives in the URL, so every view can be bookmarked.

import { afterEach, describe, expect, it, vi } from 'vitest';

async function loadAt(search: string) {
  history.replaceState(null, '', `/${search}`);
  vi.resetModules();
  return import('./state.ts');
}

afterEach(() => {
  history.replaceState(null, '', '/');
});

describe('dashboard state', () => {
  it('starts from the defaults', async () => {
    const { state } = await loadAt('');
    expect(state).toEqual({
      view: 'songs',
      query: '',
      mode: 'billed',
      showAllArtists: false,
      bucket: 'decade',
      genres: new Set(),
      years: new Set(),
      songQuery: '',
      sort: 'most',
      count: '',
      orig: '',
      showAllSongs: false,
      albumQuery: '',
      albumSort: 'songs',
      showAllAlbums: false,
      live: false,
      dance: false,
      xmas: false,
    });
  });

  it('reads every setting from the URL', async () => {
    const { state } = await loadAt('?view=artists&q=basie&mode=all&by=year&g=Swing,Bebop&y=1937,x,1941&sq=blue&sort=rank&n=3&orig=missing&aq=paris&asort=year');
    expect(state).toMatchObject({
      view: 'artists',
      query: 'basie',
      mode: 'all',
      bucket: 'year',
      genres: new Set(['Swing', 'Bebop']),
      years: new Set([1937, 1941]),
      songQuery: 'blue',
      sort: 'rank',
      count: '3',
      orig: 'missing',
      albumQuery: 'paris',
      albumSort: 'year',
    });
  });

  it('falls back to the defaults for unknown values', async () => {
    const { state } = await loadAt('?view=nope&mode=x&by=century&sort=x&orig=x&asort=x');
    expect(state).toMatchObject({ view: 'songs', mode: 'billed', bucket: 'decade', sort: 'most', orig: '', albumSort: 'songs' });
  });

  it('writes the state back to the URL, leaving defaults and blanks out', async () => {
    const { state, saveUrl } = await loadAt('?view=dist&other=keep');
    saveUrl();
    expect(location.search).toBe('?view=dist&other=keep');

    Object.assign(state, { view: 'songs', query: '  basie ', mode: 'all', bucket: 'year', sort: 'fewest', count: '0', orig: 'spotify', songQuery: ' ', albumQuery: ' sands ', albumSort: 'title' });
    state.genres = new Set(['Swing', 'Bebop']);
    state.years = new Set([1941, 1937]);
    saveUrl();
    expect(Object.fromEntries(new URLSearchParams(location.search))).toEqual({
      other: 'keep',
      q: 'basie',
      mode: 'all',
      by: 'year',
      g: 'Swing,Bebop',
      y: '1937,1941',
      sort: 'fewest',
      n: '0',
      orig: 'spotify',
      aq: 'sands',
      asort: 'title',
    });
  });
});
