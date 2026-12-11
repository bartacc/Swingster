// @vitest-environment jsdom
// The catalog helpers and the play session: genre and year filters, what's been heard, and the random pick.
// Runs against a small fixture catalog (src/test/fixtures.ts), not the real one.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { formatDate, genreStats, isPlayable, recordingYear, Session, songs, yearBounds, type Recording } from './catalog';

vi.mock('./data/songs.ts', async () => ({ songs: (await import('./test/fixtures.ts')).fixtureSongs() }));

const recording = (id: string): Recording => songs.flatMap((s) => s.recordings).find((r) => r.id === id)!;

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('catalog helpers', () => {
  it('treats a recording as playable only when it has a Spotify track', () => {
    expect(isPlayable(recording('alpha-basie'))).toBe(true);
    expect(isPlayable(recording('alpha-unmatched'))).toBe(false);
  });

  it('reads the year from any precision of recording date', () => {
    expect(recordingYear(recording('alpha-basie'))).toBe(1930);
    expect(recordingYear(recording('beta-ella'))).toBe(1945);
    expect(recordingYear(recording('beta-goodman'))).toBe(1936);
  });

  it('derives the year bounds from playable recordings only', () => {
    // alpha-unmatched (1962) has no Spotify track, so it doesn't stretch the range.
    expect(yearBounds()).toEqual({ min: 1926, max: 1958 });
    // Cached: the same object comes back.
    expect(yearBounds()).toBe(yearBounds());
  });

  it('lists genres in GENRES order with song and recording counts', () => {
    expect(genreStats()).toEqual([
      { genre: 'Early jazz', songs: 1, recordings: 1 },
      { genre: 'Swing', songs: 2, recordings: 2 },
      { genre: 'Bebop', songs: 1, recordings: 1 },
      { genre: 'Hard bop', songs: 1, recordings: 1 },
    ]);
  });

  it('counts only recordings that pass the include filter', () => {
    expect(genreStats((r) => recordingYear(r) < 1940)).toEqual([
      { genre: 'Early jazz', songs: 1, recordings: 1 },
      { genre: 'Swing', songs: 2, recordings: 2 },
    ]);
  });

  it('lists a genre missing from GENRES last instead of dropping it', () => {
    const r = recording('gamma-oliver');
    const before = r.genre;
    (r as { genre: string }).genre = 'Zydeco';
    try {
      expect(genreStats().map((g) => g.genre)).toEqual(['Swing', 'Bebop', 'Hard bop', 'Zydeco']);
    } finally {
      r.genre = before;
    }
  });

  it('orders several unknown genres by name after the known ones', () => {
    const [a, b] = [recording('gamma-oliver'), recording('alpha-blakey')];
    const before = [a.genre, b.genre];
    (a as { genre: string }).genre = 'Zydeco';
    (b as { genre: string }).genre = 'Polka';
    try {
      expect(genreStats().map((g) => g.genre)).toEqual(['Swing', 'Bebop', 'Polka', 'Zydeco']);
    } finally {
      [a.genre, b.genre] = before;
    }
  });

  it('formats full, month-only and year-only dates', () => {
    expect(formatDate('1956-09-10')).toBe('September 10, 1956');
    expect(formatDate('1956-09')).toBe('September 1956');
    expect(formatDate('1956')).toBe('1956');
  });
});

describe('yearBounds with nothing playable', () => {
  it('is null, and the session year range is then NaN and unfiltered', async () => {
    vi.resetModules();
    vi.doMock('./data/songs.ts', () => ({ songs: [] }));
    try {
      const catalog = await import('./catalog');
      expect(catalog.yearBounds()).toBeNull();
      const session = new catalog.Session();
      expect(session.yearFrom).toBeNaN();
      expect(session.yearTo).toBeNaN();
      expect(session.isYearFiltered).toBe(false);
      session.setYearRange(1930, 1940); // ignored
      expect(localStorage.getItem('swingster.yearRange')).toBeNull();
      expect(session.next()).toBeNull();
    } finally {
      vi.doUnmock('./data/songs.ts');
      vi.resetModules();
    }
  });
});

describe('yearBounds with an unreadable date', () => {
  it('leaves the recording out of the bounds', async () => {
    vi.resetModules();
    const { fixtureSongs } = await import('./test/fixtures.ts');
    const songs = fixtureSongs();
    songs[0].recordings[0].recorded = 'unknown';
    vi.doMock('./data/songs.ts', () => ({ songs }));
    try {
      const catalog = await import('./catalog');
      // Without alpha-basie (1930) the range still runs from gamma-oliver (1926) to alpha-blakey (1958).
      expect(catalog.yearBounds()).toEqual({ min: 1926, max: 1958 });
    } finally {
      vi.doUnmock('./data/songs.ts');
      vi.resetModules();
    }
  });
});

describe('Session', () => {
  it('counts playable recordings and tunes', () => {
    const s = new Session();
    expect(s.totalCount).toBe(5);
    expect(s.selectedSongCount).toBe(3);
    expect(s.playedCount).toBe(0);
    expect(s.playedSelectedCount).toBe(0);
  });

  it('remembers played recordings in sessionStorage, and reset forgets them', () => {
    const s = new Session();
    s.markPlayed('alpha-basie');
    s.markPlayed('alpha-basie');
    expect(s.playedCount).toBe(1);
    expect(JSON.parse(sessionStorage.getItem('swingster.played')!)).toEqual(['alpha-basie']);
    // A reload picks them up again.
    expect(new Session().playedCount).toBe(1);
    s.reset();
    expect(s.playedCount).toBe(0);
    expect(new Session().playedCount).toBe(0);
  });

  it('lists the recordings heard in the order they were played, with their tunes', () => {
    sessionStorage.setItem('swingster.played', JSON.stringify(['beta-goodman', 'no-such-recording', 'alpha-basie']));
    const s = new Session();
    s.markPlayed('gamma-oliver');
    s.markPlayed('beta-goodman'); // heard again: keeps its first place
    expect(s.history().map((p) => [p.song.id, p.recording.id])).toEqual([
      ['beta', 'beta-goodman'],
      ['alpha', 'alpha-basie'],
      ['gamma', 'gamma-oliver'],
    ]);
  });

  it('leaves recordings Spotify would not play out of the history, but never offers them again', () => {
    const s = new Session();
    s.markPlayed('alpha-basie');
    s.markPlayed('beta-ella');
    s.markUnplayable('alpha-basie');
    expect(s.history().map((p) => p.recording.id)).toEqual(['beta-ella']);
    expect(s.playedCount).toBe(2);
    // Remembered across a reload, and forgotten with the session.
    expect(new Session().history().map((p) => p.recording.id)).toEqual(['beta-ella']);
    s.reset();
    s.markPlayed('alpha-basie');
    expect(new Session().history().map((p) => p.recording.id)).toEqual(['alpha-basie']);
  });

  it('ignores corrupt or non-string stored data', () => {
    sessionStorage.setItem('swingster.played', '{not json');
    localStorage.setItem('swingster.excludedGenres', '{"Swing": true}');
    expect(new Session().isGenreSelected('Swing')).toBe(true);
    localStorage.setItem('swingster.excludedGenres', JSON.stringify(['Swing', 4, null]));
    localStorage.setItem('swingster.yearRange', JSON.stringify({ from: 'x', to: 1940 }));
    const s = new Session();
    expect(s.playedCount).toBe(0);
    expect(s.isGenreSelected('Swing')).toBe(false);
    expect(s.yearFrom).toBe(1926);
    expect(s.yearTo).toBe(1940);
  });

  it('treats a non-object stored year range as unset', () => {
    localStorage.setItem('swingster.yearRange', '"1930"');
    expect(new Session().isYearFiltered).toBe(false);
    localStorage.setItem('swingster.yearRange', '{oops');
    expect(new Session().isYearFiltered).toBe(false);
  });

  it('keeps working when storage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    const s = new Session();
    expect(() => s.markPlayed('alpha-basie')).not.toThrow();
    expect(() => s.setGenreSelected('Swing', false)).not.toThrow();
    expect(() => s.setYearRange(1930, 1940)).not.toThrow();
    expect(s.playedCount).toBe(1);
    expect(s.isGenreSelected('Swing')).toBe(false);
    expect(s.yearFrom).toBe(1930);
  });

  it('filters by genre and remembers the exclusions across sessions', () => {
    const s = new Session();
    s.setGenreSelected('Swing', false);
    expect(s.isGenreSelected('Swing')).toBe(false);
    expect(s.matches(recording('alpha-basie'))).toBe(false);
    expect(s.totalCount).toBe(3);
    expect(new Session().isGenreSelected('Swing')).toBe(false);
    s.setGenreSelected('Swing', true);
    expect(new Session().isGenreSelected('Swing')).toBe(true);
    // Genres added later are on by default.
    expect(s.isGenreSelected('Latin jazz')).toBe(true);
  });

  it('never matches an unplayable recording', () => {
    expect(new Session().matches(recording('alpha-unmatched'))).toBe(false);
  });

  it('filters by an inclusive year range', () => {
    const s = new Session();
    s.setYearRange(1930, 1945);
    expect(s.inYearRange(recording('alpha-basie'))).toBe(true);
    expect(s.inYearRange(recording('beta-ella'))).toBe(true);
    expect(s.inYearRange(recording('alpha-blakey'))).toBe(false);
    expect(s.inYearRange(recording('gamma-oliver'))).toBe(false);
    expect(s.totalCount).toBe(3);
    expect(s.isYearFiltered).toBe(true);
    expect([s.yearFrom, s.yearTo]).toEqual([1930, 1945]);
  });

  it('swaps a reversed range, rounds and clamps it to the catalog', () => {
    const s = new Session();
    s.setYearRange(1950.6, 1900);
    expect([s.yearFrom, s.yearTo]).toEqual([1926, 1951]);
    s.setYearRange(1940, 2100);
    expect([s.yearFrom, s.yearTo]).toEqual([1940, 1958]);
  });

  it('stores an end at the catalog limit as open, so later recordings stay in range', () => {
    const s = new Session();
    s.setYearRange(1926, 1940);
    expect(JSON.parse(localStorage.getItem('swingster.yearRange')!)).toEqual({ from: null, to: 1940 });
    s.setYearRange(1930, 1958);
    expect(JSON.parse(localStorage.getItem('swingster.yearRange')!)).toEqual({ from: 1930, to: null });
    s.setYearRange(1926, 1958);
    expect(s.isYearFiltered).toBe(false);
  });

  it('clamps a stored range that lies outside the current catalog', () => {
    localStorage.setItem('swingster.yearRange', JSON.stringify({ from: 1800, to: 2050 }));
    const s = new Session();
    expect([s.yearFrom, s.yearTo]).toEqual([1926, 1958]);
    expect(s.isYearFiltered).toBe(false);
  });

  it('counts played recordings that match the filters', () => {
    const s = new Session();
    s.markPlayed('alpha-basie');
    s.markPlayed('alpha-blakey');
    s.setGenreSelected('Hard bop', false);
    expect(s.playedCount).toBe(2);
    expect(s.playedSelectedCount).toBe(1);
  });

  it('picks unplayed matching recordings until none are left', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const s = new Session();
    const seen: string[] = [];
    for (let pick = s.next(); pick; pick = s.next()) {
      expect(s.matches(pick.recording)).toBe(true);
      expect(pick.song.recordings).toContain(pick.recording);
      seen.push(pick.recording.id);
      s.markPlayed(pick.recording.id);
    }
    expect(seen.sort()).toEqual(['alpha-basie', 'alpha-blakey', 'beta-ella', 'beta-goodman', 'gamma-oliver']);
    expect(s.next()).toBeNull();
  });

  it('avoids the same tune twice in a row when another is left', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const s = new Session();
    const first = s.next()!;
    expect(first.song.id).toBe('alpha');
    // Math.random() = 0 would pick alpha again, but it's left out of the pool.
    expect(s.next()!.song.id).toBe('beta');
  });

  it('plays the same tune again when it is the only one left', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const s = new Session();
    s.setGenreSelected('Bebop', false);
    s.setGenreSelected('Early jazz', false);
    s.setGenreSelected('Swing', false);
    // Only alpha-blakey (Hard bop) is left.
    expect(s.next()!.recording.id).toBe('alpha-blakey');
    expect(s.next()!.recording.id).toBe('alpha-blakey');
  });

  it('returns null when every genre is switched off', () => {
    const s = new Session();
    for (const g of genreStats()) s.setGenreSelected(g.genre, false);
    expect(s.totalCount).toBe(0);
    expect(s.next()).toBeNull();
  });
});
