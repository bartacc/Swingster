// @vitest-environment jsdom
// The admin dashboard, driven through its three tabs (Songs, Years & genres, Artists) against the fixture catalog
// in src/test/fixtures.ts. admin/main.ts builds the page when imported, so every test imports a fresh copy.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Song } from '../src/catalog.ts';

// Set before each test (not with vi.mock) so a test can swap in another catalog with vi.doMock.
const useCatalog = (songs: () => Song[] | Promise<Song[]>) => vi.doMock('../src/data/songs.ts', async () => ({ songs: await songs() }));
const fixtureCatalog = async () => (await import('../src/test/fixtures.ts')).fixtureSongs();

const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string) => [...document.querySelectorAll<T>(sel)];
const text = (sel: string) => ($(sel)?.textContent ?? '').replace(/\s+/g, ' ').trim();
const params = () => Object.fromEntries(new URLSearchParams(location.search));

function click(sel: string, init: MouseEventInit = {}): void {
  const el = $(sel);
  if (!el) throw new Error(`Nothing matches ${sel}`);
  el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...init }));
}

function type(sel: string, value: string): void {
  const input = $<HTMLInputElement>(sel)!;
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

/** Opens a <details> row, which fills it in. */
function open(sel: string): HTMLDetailsElement {
  const d = $<HTMLDetailsElement>(sel)!;
  d.open = true;
  d.dispatchEvent(new Event('toggle'));
  return d;
}

const songRows = () => $$('#song-list details').map((d) => d.dataset.id);

async function load(search = ''): Promise<void> {
  history.replaceState(null, '', `/${search}`);
  await import('./main.ts');
}

const added: [string, EventListenerOrEventListenerObject][] = [];
const addListener = document.addEventListener.bind(document);

beforeEach(() => {
  vi.resetModules();
  useCatalog(fixtureCatalog);
  vi.spyOn(document, 'addEventListener').mockImplementation((t: string, fn: EventListenerOrEventListenerObject, o?: boolean | AddEventListenerOptions) => {
    added.push([t, fn]);
    addListener(t, fn, o);
  });
  vi.stubGlobal('scrollTo', vi.fn());
  Element.prototype.scrollIntoView = vi.fn();
  document.body.innerHTML = '<div id="admin"></div>';
});

afterEach(() => {
  for (const [t, fn] of added.splice(0)) document.removeEventListener(t, fn);
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('tabs', () => {
  it('opens on the Songs tab', async () => {
    await load();
    expect($('#tab-songs')!.getAttribute('aria-selected')).toBe('true');
    expect($('#view-songs')!.hidden).toBe(false);
    expect($('#view-dist')!.hidden).toBe(true);
    expect($('#view-artists')!.hidden).toBe(true);
    expect(location.search).toBe('');
  });

  it('opens the tab named in the URL', async () => {
    await load('?view=artists');
    expect($('#view-artists')!.hidden).toBe(false);
  });

  it('switches tabs by click and with the arrow keys, and keeps the tab in the URL', async () => {
    await load();
    click('#tab-dist');
    expect($('#view-dist')!.hidden).toBe(false);
    expect(params().view).toBe('dist');
    expect(scrollTo).not.toHaveBeenCalled();

    const tabs = $('.tabs')!;
    tabs.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect($('#view-artists')!.hidden).toBe(false);
    expect(document.activeElement!.id).toBe('tab-artists');
    tabs.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect($('#view-albums')!.hidden).toBe(false);
    tabs.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect($('#view-songs')!.hidden).toBe(false);
    tabs.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect($('#view-albums')!.hidden).toBe(false);
    tabs.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect($('#view-albums')!.hidden).toBe(false);
  });

  it('jumps to the current tab’s search with /', async () => {
    await load('?view=artists');
    const e = new KeyboardEvent('keydown', { key: '/', cancelable: true });
    document.dispatchEvent(e);
    expect(e.defaultPrevented).toBe(true);
    expect(document.activeElement!.id).toBe('q');
    // Typing a slash into a search box types it.
    const again = new KeyboardEvent('keydown', { key: '/', cancelable: true });
    document.dispatchEvent(again);
    expect(again.defaultPrevented).toBe(false);
  });

  it('shows a tooltip for chart marks', async () => {
    await load();
    $('#hist [data-key="1"]')!.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    const tips = $$('.tip').filter((t) => !t.hidden);
    expect(tips.map((t) => t.textContent)).toEqual(['1 recording: 1 song']);
  });
});

describe('live recordings only', () => {
  it('counts every playable recording until the switch is on', async () => {
    await load();
    expect($<HTMLInputElement>('#live-only')!.checked).toBe(false);
    expect(text('.foot')).not.toContain('Live recordings only.');
  });

  it('counts live recordings only on every tab when the URL asks for it', async () => {
    await load('?live=1');
    expect($<HTMLInputElement>('#live-only')!.checked).toBe(true);
    expect(text('.foot')).toContain('Live recordings only.');
    expect(text('.card')).toBe('1songs with recordingsof the 4 in the catalog');
    open('#song-list details[data-id="alpha"]');
    expect(text('#song-list details[data-id="alpha"] .recs')).toContain('live');
  });

  it('reloads with the switch kept in the URL', async () => {
    const reload = vi.fn();
    vi.stubGlobal('location', Object.assign(new URL(location.href), { reload }));
    await load();
    const box = $<HTMLInputElement>('#live-only')!;
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    expect(reload).toHaveBeenCalled();
  });
});

describe('danceable recordings only', () => {
  it('counts every playable recording until the switch is on', async () => {
    await load();
    expect($<HTMLInputElement>('#dance-only')!.checked).toBe(false);
    expect(text('.foot')).not.toContain('Danceable recordings only.');
  });

  it('counts danceable recordings only on every tab when the URL asks for it', async () => {
    await load('?dance=1');
    expect($<HTMLInputElement>('#dance-only')!.checked).toBe(true);
    expect(text('.foot')).toContain('Danceable recordings only.');
    open('#song-list details[data-id="beta"]');
    const recs = text('#song-list details[data-id="beta"] .recs');
    expect(recs).toContain('Benny Goodman Trio');
    expect(recs).not.toContain('Ella Fitzgerald');
  });

  it('combines with the live switch', async () => {
    await load('?dance=1&live=1');
    expect(text('.foot')).toContain('Danceable recordings only. Live recordings only.');
    expect(text('.card')).toBe('1songs with recordingsof the 4 in the catalog');
  });

  it('reloads with the switch kept in the URL', async () => {
    const reload = vi.fn();
    vi.stubGlobal('location', Object.assign(new URL(location.href), { reload }));
    await load();
    const box = $<HTMLInputElement>('#dance-only')!;
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    expect(reload).toHaveBeenCalled();
    expect(location.search).toContain('dance=1');
  });
});

describe('Christmas recordings only', () => {
  it('counts every playable recording until the switch is on', async () => {
    await load();
    expect($<HTMLInputElement>('#christmas-only')!.checked).toBe(false);
    expect(text('.foot')).not.toContain('Christmas recordings only.');
    expect(text('#tab-albums')).toBe('Albums');
  });

  it('counts Christmas recordings only on every tab when the URL asks for it', async () => {
    await load('?xmas=1');
    expect($<HTMLInputElement>('#christmas-only')!.checked).toBe(true);
    expect(text('.foot')).toContain('Christmas recordings only.');
    expect(text('#tab-albums')).toBe('Christmas albums');
    expect(text('.card')).toBe('1songs with recordingsof the 4 in the catalog');
    open('#song-list details[data-id="beta"]');
    const recs = text('#song-list details[data-id="beta"] .recs');
    expect(recs).toContain('Benny Goodman Trio');
    expect(recs).toContain('Christmas');
    expect(recs).not.toContain('Ella Fitzgerald');
  });

  it('combines with the other switches', async () => {
    await load('?xmas=1&dance=1&live=1');
    expect(text('.foot')).toContain('Christmas recordings only. Danceable recordings only. Live recordings only.');
    expect(text('#tab-albums')).toBe('Live Christmas albums');
    expect(text('.card')).toBe('0songs with recordingsof the 4 in the catalog');
  });

  it('reloads with the switch kept in the URL', async () => {
    const reload = vi.fn();
    vi.stubGlobal('location', Object.assign(new URL(location.href), { reload }));
    await load();
    const box = $<HTMLInputElement>('#christmas-only')!;
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    expect(reload).toHaveBeenCalled();
    expect(location.search).toContain('xmas=1');
  });
});

describe('Songs tab', () => {
  it('sums up the catalog on cards', async () => {
    await load();
    expect($$('.card').map((c) => c.textContent!.replace(/\s+/g, ' ').trim())).toEqual([
      '3songs with recordingsof the 4 in the catalog',
      '1songs with no recordings yetnot matched on Spotify',
      '1songs with the original recording on Spotify 33% of songs with recordings',
      '2recordings per song (median)1–2 per song',
    ]);
  });

  it('lists songs with recordings, most recordings first', async () => {
    await load();
    expect(songRows()).toEqual(['alpha', 'beta', 'gamma']);
    expect(text('#song-filters')).toBe('3 songs with recordings · show all 4');
    expect($$('#song-list summary .num:not(.span)').map((n) => n.textContent)).toEqual(['2', '2', '1']);
    expect(text('#song-list details[data-id="beta"] .name')).toBe('Beta Blues With A Rather Long TitleTrad. · Trad.');
    expect(text('#song-list details[data-id="alpha"] .span')).toBe('1930–1958');
    expect(text('#song-list details[data-id="gamma"] .span')).toBe('1926');
    expect($$('#song-list .status').map((s) => s.textContent)).toEqual(['On Spotify', 'Unknown', 'Not on Spotify']);
  });

  it('charts songs by recording count and by first-recording status', async () => {
    await load();
    expect($$('#hist [data-key]').map((c) => [c.dataset.key, c.querySelector('em')?.textContent ?? ''])).toEqual([
      ['1', '1'],
      ['2', '2'],
    ]);
    expect($$('#orig .hbar').map((b) => b.textContent!.replace(/\s+/g, ' ').trim())).toEqual(['On Spotify 1', 'Known, not on Spotify 1', 'Not known 1']);
    expect(text('#hist-scope')).toBe('· 3 songs');
    expect(text('#orig-scope')).toBe('· songs with recordings (3)');
  });

  it('filters by recording count from the chart, and by status, each chart following the other', async () => {
    await load();
    click('#hist [data-key="1"]');
    expect(songRows()).toEqual(['gamma']);
    expect(params().n).toBe('1');
    expect(text('#orig-scope')).toBe('· songs with 1 recording (1)');
    expect(text('#song-filters')).toBe('1 songsongs with 1 recording ×');
    click('#hist [data-key="1"]');
    expect(songRows()).toEqual(['alpha', 'beta', 'gamma']);

    click('#orig [data-key="unknown"]');
    expect(songRows()).toEqual(['beta']);
    expect(text('#hist-scope')).toBe('· 1 song, original not known');
    click('#song-filters [data-clear="orig"]');
    expect(songRows()).toEqual(['alpha', 'beta', 'gamma']);
  });

  it('deselects a status by clicking its bar again, and ignores clicks elsewhere', async () => {
    await load();
    click('#orig [data-key="missing"]');
    expect(songRows()).toEqual(['gamma']);
    click('#orig [data-key="missing"]');
    expect(songRows()).toEqual(['alpha', 'beta', 'gamma']);
    click('#song-list .head');
    expect(songRows()).toEqual(['alpha', 'beta', 'gamma']);
  });

  it('filters from the cards, and a card click scrolls to the list', async () => {
    await load();
    click('.card[data-count="0"]');
    expect(songRows()).toEqual(['delta']);
    expect(text('#orig-scope')).toBe('· songs with no recordings (1)');
    expect($('.card[data-count="0"]')!.classList.contains('on')).toBe(true);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    click('#song-filters [data-clear="count"]');

    click('.card[data-orig="spotify"]');
    expect(songRows()).toEqual(['alpha']);
    expect($('.card[data-orig="spotify"]')!.classList.contains('on')).toBe(true);
    click('.card[data-orig="spotify"]');
    expect(songRows()).toEqual(['alpha', 'beta', 'gamma']);
  });

  it('shows every song, the ones without recordings too', async () => {
    await load();
    click('#song-filters [data-clear="all-songs"]');
    expect(songRows()).toEqual(['alpha', 'beta', 'gamma', 'delta']);
    expect(text('#song-filters')).toBe('4 songsall songs ×');
  });

  it('sorts by fewest recordings or by rank', async () => {
    await load();
    click('[data-sort="fewest"]');
    expect(songRows()).toEqual(['gamma', 'alpha', 'beta']);
    expect($('[data-sort="fewest"]')!.getAttribute('aria-checked')).toBe('true');
    click('[data-sort="rank"]');
    expect(songRows()).toEqual(['alpha', 'beta', 'gamma']);
    expect(params().sort).toBe('rank');
  });

  it('searches titles, and Escape or the chip clears the search', async () => {
    await load();
    type('#sq', 'gamm');
    expect(songRows()).toEqual(['gamma']);
    expect(params().sq).toBe('gamm');
    $('#sq')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(songRows()).toEqual(['alpha', 'beta', 'gamma']);
    type('#sq', 'nothing like this');
    expect(text('#song-list')).toBe('No songs match.');
    click('#song-filters [data-clear="sq"]');
    expect($<HTMLInputElement>('#sq')!.value).toBe('');
    expect(songRows()).toHaveLength(3);
  });

  it('restores the filters from the URL', async () => {
    await load('?sq=alpha&sort=fewest');
    expect($<HTMLInputElement>('#sq')!.value).toBe('alpha');
    expect(songRows()).toEqual(['alpha']);
  });

  it('fills a song’s details when it is opened', async () => {
    await load();
    const alpha = open('details[data-id="alpha"]');
    expect(alpha.querySelector('.first')!.textContent!.replace(/\s+/g, ' ').trim()).toBe(
      'First recording: Count Basie and His Orchestra, 1930-05-01 (documented) · On Spotify',
    );
    expect(alpha.querySelector('figcaption')!.textContent).toBe('2 recordings by decade recorded');
    expect([...alpha.querySelectorAll('.recs li')].map((li) => li.textContent!.replace(/\s+/g, ' ').trim())).toEqual([
      '1930 Count Basie and His Orchestra first recording danceable Swing · Spotify',
      '1958 Art Blakey’s Jazz Messengers live danceable Hard bop · Spotify',
    ]);
    expect(alpha.querySelector('.small a')!.textContent).toBe('JazzStandards.com page');
    // Filled once.
    alpha.querySelector('.detail')!.innerHTML = 'kept';
    alpha.dispatchEvent(new Event('toggle'));
    expect(alpha.querySelector('.detail')!.innerHTML).toBe('kept');

    expect(text('details[data-id="beta"] .detail')).toBe('');
    expect(open('details[data-id="beta"]').querySelector('.first')!.textContent).toBe('No source dates the first recording.');
    expect(open('details[data-id="gamma"]').textContent).toContain('(earliest known)');
    expect(open('details[data-id="gamma"]').querySelector('.first .status')!.textContent).toBe('Not on Spotify');
  });

  it('says when a song has no recordings', async () => {
    await load('?n=0');
    expect(open('details[data-id="delta"]').textContent).toContain('No recordings matched on Spotify yet.');
  });

  it('ignores a closed row and an unknown song', async () => {
    await load();
    const d = $<HTMLDetailsElement>('details[data-id="alpha"]')!;
    d.dispatchEvent(new Event('toggle'));
    expect(d.querySelector('.detail')!.innerHTML).toBe('');
    d.dataset.id = 'nope';
    open('details[data-id="nope"]');
    expect(d.querySelector('.detail')!.innerHTML).toBe('');
  });
});

describe('Years & genres tab', () => {
  beforeEach(() => load('?view=dist'));

  const answer = () => text('#dist-answer');

  it('starts with the whole catalog', () => {
    expect(text('#dist-chips')).toBe('Whole catalog · nothing selected');
    expect(answer()).toBe('5 recordings · 3 songs All playable recordings in the catalog.');
    expect($$('#by-year [data-key]').map((c) => c.dataset.key)).toEqual(['1920', '1930', '1940', '1950']);
    expect($$('#by-genre [data-key]').map((b) => b.dataset.key)).toEqual(['Early jazz', 'Swing', 'Bebop', 'Hard bop']);
    expect(text('#year-scope')).toBe('· all genres');
    expect(text('#genre-scope')).toBe('· all years');
  });

  it('filters by genre, and by decades with a shift-click range', () => {
    click('#by-genre [data-key="Swing"]');
    expect(answer()).toBe('2 recordings · 2 songs Swing. That is 40% of 5 recordings.');
    expect(params().g).toBe('Swing');
    expect(text('#year-scope')).toBe('· Swing');

    click('#by-year [data-key="1930"]');
    expect(answer()).toBe('2 recordings · 2 songs Swing · recorded in 1930s. That is 40% of 5 recordings.');
    click('#by-year [data-key="1950"]', { shiftKey: true });
    expect(params().y).toBe('1930,1940,1950');
    expect(text('#genre-scope')).toBe('· 1930s–1950s');
    expect(text('#dist-chips')).toBe('Swing ×1930s–1950s ×Clear all');

    click('#by-year [data-key="1940"]');
    expect(text('#genre-scope')).toBe('· 1930s, 1950s');
    click('#by-genre [data-key="Swing"]');
    expect(params().g).toBeUndefined();

    click('[data-clear="years"]');
    expect(answer()).toBe('5 recordings · 3 songs All playable recordings in the catalog.');
  });

  it('carries the selection over between decades and years', () => {
    click('#by-year [data-key="1950"]');
    click('[data-bucket="year"]');
    expect(params().by).toBe('year');
    // The 1950s become each year of them up to the last recording.
    expect(params().y).toBe('1950,1951,1952,1953,1954,1955,1956,1957,1958');
    expect($('[data-bucket="year"]')!.getAttribute('aria-checked')).toBe('true');
    click('#by-year [data-key="1936"]');
    click('[data-bucket="decade"]');
    expect(params().y).toBe('1930,1950');
    // Clicking the bucket already chosen changes nothing.
    click('[data-bucket="decade"]');
    expect(params().y).toBe('1930,1950');
  });

  it('selects a range of single years with shift-click', () => {
    click('[data-bucket="year"]');
    click('#by-year [data-key="1930"]');
    click('#by-year [data-key="1936"]', { shiftKey: true });
    expect(params().y).toBe('1930,1931,1932,1933,1934,1935,1936');
    expect(text('#genre-scope')).toBe('· 1930–1936');
  });

  it('lists the selected songs', () => {
    click('#by-genre [data-key="Early jazz"]');
    expect(text('#dist-songs summary')).toBe('Show the 1 song and 1 recording');
    expect(text('#dist-songs .song')).toBe('#1001 Gamma Shuffle');
    click('#by-genre [data-key="Early jazz"]');
    click('#by-genre [data-key="Bebop"]');
    click('#by-year [data-key="1920"]');
    expect(answer()).toBe('0 recordings · 0 songs Bebop · recorded in 1920s.');
    expect(text('#dist-songs')).toBe('');
  });

  it('narrows to one artist, and the chip clears the artist search on both tabs', () => {
    type('#dq', 'basie');
    expect(answer()).toBe('2 recordings · 2 songs by “basie”.');
    expect(text('#dist-chips')).toBe('Artist: basie ×');
    expect($<HTMLInputElement>('#q')!.value).toBe('basie');
    click('#by-genre [data-key="Swing"]');
    expect(answer()).toBe('1 recording · 1 song Swing · by “basie”. That is 50% of 2 recordings by this artist.');
    click('[data-clear="all"]');
    expect(answer()).toBe('5 recordings · 3 songs All playable recordings in the catalog.');
    expect($<HTMLInputElement>('#q')!.value).toBe('');
  });

  it('says when an artist has no recordings', () => {
    type('#dq', 'zzzz');
    expect(text('#by-year')).toBe('No matching recordings.');
    expect(text('#by-genre')).toBe('No matching recordings.');
    click('[data-clear="artist"]');
    expect($<HTMLInputElement>('#dq')!.value).toBe('');
  });

  it('keeps shift-click from selecting text', () => {
    const e = new MouseEvent('mousedown', { bubbles: true, cancelable: true, shiftKey: true });
    $('#by-year [data-key="1930"]')!.dispatchEvent(e);
    expect(e.defaultPrevented).toBe(true);
    const plain = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    $('#by-year [data-key="1930"]')!.dispatchEvent(plain);
    expect(plain.defaultPrevented).toBe(false);
  });
});

describe('Artists tab', () => {
  beforeEach(() => load('?view=artists'));

  const names = () => $$('#list details .name').map((n) => n.firstChild!.textContent!.trim());

  it('lists billed artists, most songs first', () => {
    expect(text('#artist-count')).toBe('5 artists credited on playable recordings, most songs first');
    expect(names()).toEqual(['Count Basie', 'Art Blakey', 'Benny Goodman', 'Ella Fitzgerald', 'King Oliver']);
    expect(text('#list details[data-key="count basie"] small')).toBe('2 credit lines');
    expect($$('#list details[data-key="count basie"] .num').map((n) => n.textContent)).toEqual(['2', '2']);
  });

  it('adds featured singers and sidemen in Billed + featured mode', () => {
    click('[data-mode="all"]');
    expect(params().mode).toBe('all');
    expect($('[data-mode="all"]')!.getAttribute('aria-checked')).toBe('true');
    expect(names()).toEqual(expect.arrayContaining(['Teddy Wilson', 'Gene Krupa', 'Joe Williams', 'Lester Young', 'Jo Jones']));
    expect(text('#list details[data-key="teddy wilson"] small')).toBe('1 credit line · 1 featured');
  });

  it('totals a search and links to the artist’s years and genres', () => {
    type('#q', 'basie');
    expect(text('#artist-count')).toBe('');
    expect(text('#summary .answer')).toBe('2 songs · 2 recordings');
    expect(text('#summary p.muted')).toBe('Credited to Count Basie. Switch to “Billed + featured” to include vocal and sideman credits.');
    expect($$('#summary .songs > li')).toHaveLength(2);
    click('#summary [data-view="dist"]');
    expect($('#view-dist')!.hidden).toBe(false);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0 });
    expect(text('#dist-answer')).toContain('by “basie”');
  });

  it('counts a single song in the singular and drops the mode hint in featured mode', () => {
    click('[data-mode="all"]');
    type('#q', 'teddy');
    expect(text('#summary .answer')).toBe('1 song · 1 recording');
    expect(text('#summary p.muted')).toBe('Credited to Teddy Wilson.');
  });

  it('finds a name that is in the credits but not recognised as an artist', () => {
    click('[data-mode="all"]');
    type('#q', 'mraz');
    expect(names()).toEqual([]);
    expect(text('#summary p.muted')).toBe('Credited to “mraz”.');
    expect(text('#summary .answer')).toBe('1 song · 1 recording');
  });

  it('says when nothing matches', () => {
    type('#q', 'zzzz');
    expect(text('#summary p.muted')).toBe('Nothing credited to “zzzz”.');
    expect(text('#list')).toBe('');
  });

  it('ignores clicks in the list other than Show all', () => {
    const before = $$('#list details').length;
    click('#list .head');
    expect($$('#list details')).toHaveLength(before);
  });

  it('fills an artist’s songs when the row is opened', () => {
    const d = open('details[data-key="count basie"]');
    expect([...d.querySelectorAll('.song')].map((s) => s.textContent!.trim())).toEqual(['#1 Alpha Stomp', '#2 Beta Blues With A Rather Long Title']);
    d.querySelector('.detail')!.innerHTML = 'kept';
    d.dispatchEvent(new Event('toggle'));
    expect(d.querySelector('.detail')!.innerHTML).toBe('kept');
    // A row whose artist is unknown stays empty.
    const other = $<HTMLDetailsElement>('details[data-key="art blakey"]')!;
    other.dataset.key = 'nobody';
    open('details[data-key="nobody"]');
    expect(other.querySelector('.detail')!.innerHTML).toBe('');
  });
});

describe('Albums tab', () => {
  /** The fixture catalog with releases: two albums, one 78 and recordings with no release. */
  async function withReleases(): Promise<Song[]> {
    const songs = await fixtureCatalog();
    const recs = Object.fromEntries(songs.flatMap((s) => s.recordings).map((r) => [r.id, r]));
    recs['alpha-blakey'].originalRelease = 'Moanin’ Live (Blue Note, 1959)';
    recs['alpha-blakey'].location = 'Birdland, New York';
    recs['beta-ella'].originalRelease = 'Verve (Ella Swings, 1945)';
    recs['beta-goodman'].originalRelease = 'Ella Swings (1945)';
    // A fourth artist on Ella Swings, with no venue; King Oliver's recording names no release.
    songs[2].recordings.push({ id: 'gamma-hardin', spotifyId: 'sp-gh', performer: 'Lil Hardin', recorded: '1945', originalRelease: 'Ella Swings (1945)', genre: 'Swing', style: 'Swing', danceable: true, christmas: false, sources: [] });
    return songs;
  }
  const rows = () => $$('#album-list summary').map((s) => s.textContent!.replace(/\s+/g, ' ').trim());

  beforeEach(() => {
    useCatalog(withReleases);
  });

  it('lists the albums with most songs first, and says what it leaves out', async () => {
    await load('?view=albums');
    expect($('#tab-albums')!.textContent).toBe('Albums');
    expect(text('#album-count')).toBe(
      '2 albums with playable recordings. Not listed: 1 recording from singles or label-only releases, 1 recording with no release named.',
    );
    expect(rows()).toEqual([
      '1 Ella SwingsBenny Goodman, Count Basie, Ella Fitzgerald and 1 more 2 3 1936–1945',
      '2 Moanin’ LiveArt Blakey 1 1 1958',
    ]);
  });

  it('opens an album to show its releases, venues and tracks', async () => {
    await load('?view=albums');
    const d = open('#album-list details[data-key="moanin live"]');
    expect(text('#album-list details[data-key="moanin live"] .detail')).toBe(
      'Released as Moanin’ Live (Blue Note, 1959)Recorded at Birdland, New York 1958 Alpha Stomp · Art Blakey’s Jazz Messengers live danceable Hard bop · Spotify',
    );
    open('#album-list details[data-key="ella swings"]');
    expect(text('#album-list details[data-key="ella swings"] .detail')).toBe(
      'Released as Ella Swings (1945) · Verve (Ella Swings, 1945) 1936 Beta Blues With A Rather Long Title · Benny Goodman Trio danceable Christmas Swing · Spotify 1945 Gamma Shuffle · Lil Hardin danceable Swing · Spotify 1945 Beta Blues With A Rather Long Title · Ella Fitzgerald with Count Basie and His Orchestra (Joe Williams, vocal) Bebop · Spotify',
    );
    // Clicks in the list other than "Show all" do nothing.
    click('#album-list .head');
    // Opening it again doesn't rebuild it.
    d.querySelector('.detail')!.innerHTML = 'kept';
    d.dispatchEvent(new Event('toggle'));
    expect(d.querySelector('.detail')!.innerHTML).toBe('kept');
    // A closed row or an unknown key is left alone.
    const other = $<HTMLDetailsElement>('#album-list details[data-key="ella swings"]')!;
    other.open = false;
    delete other.dataset.filled;
    other.dispatchEvent(new Event('toggle'));
    expect(other.dataset.filled).toBeUndefined();
    other.dataset.key = 'nope';
    open('#album-list details[data-key="nope"]');
    expect(other.dataset.filled).toBeUndefined();
  });

  it('searches titles, artists, venues and songs, and keeps the search in the URL', async () => {
    await load('?view=albums');
    type('#aq', 'birdland');
    expect(rows()).toEqual(['1 Moanin’ LiveArt Blakey 1 1 1958']);
    expect(text('#album-count')).toBe('1 album match “birdland”');
    expect(params().aq).toBe('birdland');
    type('#aq', 'beta blues');
    expect(rows().map((r) => r.slice(0, 13))).toEqual(['1 Ella Swings']);
    type('#aq', 'nothing like it');
    expect(text('#album-list')).toBe('No albums match.');
    $('#aq')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    expect($<HTMLInputElement>('#aq')!.value).toBe('nothing like it');
    $('#aq')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect($<HTMLInputElement>('#aq')!.value).toBe('');
    expect(rows()).toHaveLength(2);
  });

  it('sorts by title and by year', async () => {
    await load('?view=albums&asort=title');
    expect($('[data-asort="title"]')!.getAttribute('aria-checked')).toBe('true');
    expect(rows().map((r) => r.slice(2, 8))).toEqual(['Ella S', 'Moanin']);
    click('[data-asort="year"]');
    expect(params().asort).toBe('year');
    expect(rows().map((r) => r.slice(2, 8))).toEqual(['Ella S', 'Moanin']);
    click('[data-asort="songs"]');
    expect(params().asort).toBeUndefined();
  });

  it('lists live albums only when the live switch is on', async () => {
    await load('?view=albums&live=1');
    expect($('#tab-albums')!.textContent).toBe('Live albums');
    expect(text('#album-count')).toBe('1 live album with playable recordings');
    expect(rows()).toEqual(['1 Moanin’ LiveArt Blakey 1 1 1958']);
  });
});

describe('long lists', () => {
  /** 120 songs, one recording each, by 120 different artists. */
  function bigCatalog(): Song[] {
    return Array.from({ length: 120 }, (_, i) => ({
      id: `s${i}`,
      rank: i + 1,
      title: `Song ${i}`,
      year: 1950,
      music: [],
      lyrics: [],
      firstRecording: null,
      facts: [],
      sources: [],
      recordings: [{ id: `r${i}`, spotifyId: 'x', performer: `Player Number${String.fromCharCode(65 + (i % 26))}${i}`, recorded: '1950', originalRelease: `Album ${i} Sessions`, genre: 'Swing', style: 'Swing', danceable: true, christmas: false, sources: [] }],
    }));
  }

  beforeEach(() => {
    useCatalog(bigCatalog);
  });

  it('shows the first 100 songs, and all on request', async () => {
    await load();
    expect(songRows()).toHaveLength(100);
    click('#show-all-songs');
    expect(songRows()).toHaveLength(120);
  });

  it('shows the first 100 artists, and all on request', async () => {
    await load('?view=artists');
    expect($$('#list details')).toHaveLength(100);
    click('#show-all');
    expect($$('#list details')).toHaveLength(120);
    // A new search goes back to the first page.
    type('#q', 'player');
    expect($$('#list details')).toHaveLength(100);
  });

  it('shows the first 100 albums, and all on request', async () => {
    await load('?view=albums');
    expect($$('#album-list details')).toHaveLength(100);
    click('[data-asort="year"]');
    click('#show-all-albums');
    expect($$('#album-list details')).toHaveLength(120);
    type('#aq', 'album');
    expect($$('#album-list details')).toHaveLength(100);
  });
});

describe('an empty catalog', () => {
  it('says there is nothing to show yet', async () => {
    useCatalog(() => []);
    await load('?view=artists');
    expect(text('#list')).toBe('No playable recordings yet.');
    expect(text('#hist')).toBe('No recordings yet.');
    expect(text('#view-songs .card:last-child small')).toBe('—');
    expect(text('#song-list')).toBe('No songs match.');
  });
});
