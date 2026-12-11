// @vitest-environment jsdom
// The list of songs under an artist or a selection: by rank, with each credited recording under its song.

import { describe, expect, it } from 'vitest';
import { fixtureSongs } from '../src/test/fixtures.ts';
import type { Credit } from './credits.ts';
import { songList } from './song-list.ts';

const songs = fixtureSongs();
const find = (id: string) => {
  const song = songs.find((s) => s.recordings.some((r) => r.id === id))!;
  return { song, recording: song.recordings.find((r) => r.id === id)! };
};
const credit = (id: string, kind: Credit['kind'] = 'billed'): Credit => ({ ...find(id), kind });

function render(credits: Credit[]): HTMLElement {
  const el = document.createElement('div');
  el.innerHTML = songList(credits);
  return el;
}

describe('songList', () => {
  it('lists songs by rank and their recordings oldest first, each once', () => {
    const el = render([credit('gamma-oliver'), credit('alpha-blakey'), credit('alpha-basie'), credit('alpha-basie', 'featured')]);
    const items = [...el.querySelectorAll(':scope > ol > li')];
    expect(items.map((li) => li.querySelector('.song')!.textContent!.trim())).toEqual(['#1 Alpha Stomp', '#1001 Gamma Shuffle']);
    expect([...items[0].querySelectorAll('ul > li')].map((li) => li.textContent!.replace(/\s+/g, ' ').trim())).toEqual([
      'Count Basie and His Orchestra 1930 · Swing · Spotify',
      'Art Blakey’s Jazz Messengers 1958 · Hard bop · Spotify',
    ]);
  });

  it('links to JazzStandards.com and Spotify where it can', () => {
    const el = render([credit('alpha-basie'), credit('gamma-oliver')]);
    const [alpha, gamma] = el.querySelectorAll('.song');
    expect(alpha.querySelector('a')!.getAttribute('href')).toBe('https://www.jazzstandards.com/compositions-0/alphastomp.htm');
    expect(gamma.querySelector('a')).toBeNull();
    expect(el.querySelector('.meta a')!.getAttribute('href')).toBe('https://open.spotify.com/track/sp-alpha-basie');
  });

  it('marks featured credits and shows their line-up', () => {
    const el = render([credit('beta-goodman', 'featured')]);
    const li = el.querySelector('ul > li')!;
    expect(li.querySelector('.muted')!.textContent).toBe('(Teddy Wilson, piano; Gene Krupa, drums)');
    expect(li.querySelector('em')!.textContent).toBe('featured');
  });

  it('is an empty list for no credits', () => {
    expect(songList([])).toBe('<ol class="songs"></ol>');
  });
});
