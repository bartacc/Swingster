// The catalog summaries the dashboard's views share.

import { describe, expect, it, vi } from 'vitest';
import { allPlayable, bucketLabel, bucketOf, maxYear, minYear, ORIG_LABEL, ORIG_SHORT, songInfos, yearBars, yearKeys } from './data.ts';

vi.mock('../src/data/songs.ts', async () => ({ songs: (await import('../src/test/fixtures.ts')).fixtureSongs() }));

describe('dashboard data', () => {
  it('lists every playable recording with its song', () => {
    expect(allPlayable.map((x) => `${x.song.id}/${x.recording.id}`)).toEqual([
      'alpha/alpha-basie',
      'alpha/alpha-blakey',
      'beta/beta-ella',
      'beta/beta-goodman',
      'gamma/gamma-oliver',
    ]);
    expect([minYear, maxYear]).toEqual([1926, 1958]);
  });

  it('buckets years by decade or by year', () => {
    expect(bucketOf(1937, 'decade')).toBe(1930);
    expect(bucketOf(1937, 'year')).toBe(1937);
    expect(bucketLabel(1930, 'decade')).toBe('1930s');
    expect(bucketLabel(1937, 'year')).toBe('1937');
  });

  it('builds the same axis for every view, from the first to the last recording', () => {
    expect(yearKeys('decade')).toEqual(['1920', '1930', '1940', '1950']);
    const years = yearKeys('year');
    expect(years[0]).toBe('1926');
    expect(years.at(-1)).toBe('1958');
    expect(years).toHaveLength(33);
  });

  it('counts recordings per bucket, labelling only decade ticks by year', () => {
    const decades = yearBars(allPlayable, 'decade');
    expect(decades.map((b) => [b.label, b.tick, b.value])).toEqual([
      ['1920s', '1920', 1],
      ['1930s', '1930', 2],
      ['1940s', '1940', 1],
      ['1950s', '1950', 1],
    ]);
    const years = yearBars(allPlayable, 'year');
    expect(years.find((b) => b.key === '1930')).toMatchObject({ tick: '1930', value: 1, label: '1930' });
    expect(years.find((b) => b.key === '1936')).toMatchObject({ tick: '', value: 1 });
  });

  it('summarises each song: playable recordings oldest first, span and first-recording status', () => {
    const by = Object.fromEntries(songInfos.map((s) => [s.song.id, s]));
    expect(by.alpha.recordings.map((r) => r.id)).toEqual(['alpha-basie', 'alpha-blakey']);
    expect(by.alpha).toMatchObject({ orig: 'spotify', first: 1930, last: 1958 });
    expect(by.beta.recordings.map((r) => r.id)).toEqual(['beta-goodman', 'beta-ella']);
    expect(by.beta).toMatchObject({ orig: 'unknown', first: 1936, last: 1945 });
    expect(by.gamma).toMatchObject({ orig: 'missing', first: 1926, last: 1926 });
    expect(by.delta).toMatchObject({ orig: 'missing', recordings: [], first: undefined, last: undefined });
  });

  it('has a label for every first-recording status', () => {
    for (const o of ['spotify', 'missing', 'unknown'] as const) {
      expect(ORIG_LABEL[o]).toBeTruthy();
      expect(ORIG_SHORT[o]).toBeTruthy();
    }
  });
});
