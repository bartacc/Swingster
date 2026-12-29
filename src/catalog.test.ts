// @vitest-environment jsdom
// The catalog helpers and the play session: genre and year filters, what's been heard, and the random pick.
// Runs against a small fixture catalog (src/test/fixtures.ts), not the real one.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { formatDate, genreStats, isPlayable, PICK_TUNING, recordingYear, Session, songs, yearBounds, type Recording } from './catalog';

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
    // Not counted as heard, and not offered again this session.
    expect(s.playedCount).toBe(1);
    expect(s.chances().versions.get('alpha')!.has('alpha-basie')).toBe(false);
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

  it('reads live-only as off when storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    expect(new Session().liveOnly).toBe(false);
  });

  it('keeps working when storage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    const s = new Session();
    expect(() => s.markPlayed('alpha-basie')).not.toThrow();
    expect(() => s.setGenreSelected('Swing', false)).not.toThrow();
    expect(() => s.setYearRange(1930, 1940)).not.toThrow();
    expect(() => s.setLiveOnly(true)).not.toThrow();
    s.setLiveOnly(false);
    expect(s.playedCount).toBe(1);
    expect(() => s.markUnplayable('alpha-basie')).not.toThrow();
    expect(s.playedCount).toBe(0);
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

  it('plays live recordings only when asked, and remembers it across sessions', () => {
    const s = new Session();
    expect(s.liveOnly).toBe(false);
    expect(s.matches(recording('alpha-basie'))).toBe(true);
    s.setLiveOnly(true);
    expect(s.matches(recording('alpha-basie'))).toBe(false);
    expect(s.matches(recording('alpha-blakey'))).toBe(true);
    expect(s.inLiveFilter(recording('alpha-basie'))).toBe(false);
    expect(s.totalCount).toBe(1);
    expect(s.selectedSongCount).toBe(1);
    expect(localStorage.getItem('swingster.liveOnly')).toBe('1');
    expect(new Session().liveOnly).toBe(true);
    s.setLiveOnly(false);
    expect(localStorage.getItem('swingster.liveOnly')).toBeNull();
    expect(new Session().liveOnly).toBe(false);
    expect(s.totalCount).toBe(5);
  });

  it('leaves recordings marked not danceable out of danceable only, across sessions and resets', () => {
    const s = new Session();
    const basie = recording('alpha-basie');
    s.setNotDanceable('alpha-basie', true);
    expect(s.isDanceable(basie)).toBe(false);
    // Only the danceable filter cares.
    expect(s.matches(basie)).toBe(true);
    s.setDanceableOnly(true);
    expect(s.matches(basie)).toBe(false);
    expect(s.totalCount).toBe(3);
    s.reset();
    const later = new Session();
    expect(later.notDanceable().map((p) => p.recording.id)).toEqual(['alpha-basie']);
    expect(later.matches(basie)).toBe(false);
    later.setNotDanceable('alpha-basie', false);
    expect(later.matches(basie)).toBe(true);
    expect(new Session().notDanceable()).toEqual([]);
  });

  it('still counts a recording marked not danceable after it was heard, until Reset session', () => {
    const s = new Session();
    s.setDanceableOnly(true);
    s.markPlayed('alpha-basie');
    s.setNotDanceable('alpha-basie', true);
    expect([s.playedSelectedCount, s.totalCount]).toEqual([1, 4]);
    s.reset();
    expect([s.playedSelectedCount, s.totalCount]).toEqual([0, 3]);
  });

  it('forgets not-danceable marks the catalog agrees with or no longer has', () => {
    localStorage.setItem('swingster.notDanceable', JSON.stringify(['beta-ella', 'gone', 'gamma-oliver']));
    expect(new Session().notDanceable().map((p) => p.recording.id)).toEqual(['gamma-oliver']);
  });

  it('plays danceable recordings only when asked, and remembers it across sessions', () => {
    const s = new Session();
    expect(s.danceableOnly).toBe(false);
    expect(s.matches(recording('beta-ella'))).toBe(true);
    s.setDanceableOnly(true);
    expect(s.matches(recording('beta-ella'))).toBe(false);
    expect(s.matches(recording('beta-goodman'))).toBe(true);
    expect(s.inDanceFilter(recording('beta-ella'))).toBe(false);
    expect(s.totalCount).toBe(4);
    expect(localStorage.getItem('swingster.danceableOnly')).toBe('1');
    expect(new Session().danceableOnly).toBe(true);
    // Both switches together: live and danceable.
    s.setLiveOnly(true);
    expect(s.totalCount).toBe(1);
    s.setLiveOnly(false);
    s.setDanceableOnly(false);
    expect(localStorage.getItem('swingster.danceableOnly')).toBeNull();
    expect(new Session().danceableOnly).toBe(false);
    expect(s.totalCount).toBe(5);
  });

  it('plays Christmas recordings only when asked, and remembers it across sessions', () => {
    const s = new Session();
    expect(s.christmasOnly).toBe(false);
    s.setChristmasOnly(true);
    expect(s.matches(recording('beta-goodman'))).toBe(true);
    expect(s.matches(recording('beta-ella'))).toBe(false);
    expect(s.inChristmasFilter(recording('alpha-basie'))).toBe(false);
    expect(s.totalCount).toBe(1);
    expect(localStorage.getItem('swingster.christmasOnly')).toBe('1');
    expect(new Session().christmasOnly).toBe(true);
    // With the live switch too: the only Christmas recording is a studio one.
    s.setLiveOnly(true);
    expect(s.totalCount).toBe(0);
    s.setLiveOnly(false);
    s.setChristmasOnly(false);
    expect(localStorage.getItem('swingster.christmasOnly')).toBeNull();
    expect(new Session().christmasOnly).toBe(false);
    expect(s.totalCount).toBe(5);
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
    s.markPlayed(first.recording.id);
    // Math.random() = 0 would pick alpha again, but it's in its cooldown.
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

describe('Session: refused recordings', () => {
  it('takes a refused recording out of the heard list and the total until the session is reset', () => {
    const s = new Session();
    s.markPlayed('alpha-basie');
    s.markUnplayable('alpha-basie');
    expect(s.playedCount).toBe(0);
    expect(s.totalCount).toBe(4);
    expect(JSON.parse(sessionStorage.getItem('swingster.unplayable')!)).toEqual(['alpha-basie']);
    expect(JSON.parse(localStorage.getItem('swingster.lastHeard')!)).toEqual({});
    // A reload keeps skipping it.
    expect(new Session().chances().versions.get('alpha')).toEqual(new Map([['alpha-blakey', 1]]));
    s.reset();
    expect(s.totalCount).toBe(5);
    expect(new Session().totalCount).toBe(5);
  });

  it('drops a tune from the count when all its recordings were refused', () => {
    const s = new Session();
    s.markUnplayable('gamma-oliver');
    expect(s.selectedSongCount).toBe(2);
  });
});

describe('Session: weighted picks', () => {
  const tuning = { ...PICK_TUNING };
  afterEach(() => {
    Object.assign(PICK_TUNING, tuning);
    vi.useRealTimers();
  });

  const tunes = (s: Session) => s.chances().tunes;
  const versions = (s: Session, song: string) => s.chances().versions.get(song)!;

  it('slightly prefers tunes with more versions, counted within the filters', () => {
    const s = new Session();
    // alpha and beta have 2 playable versions each, gamma 1.
    const c = tunes(s);
    expect(c.get('alpha')! / c.get('gamma')!).toBeCloseTo(2 ** 0.3);
    expect(c.get('alpha')).toBeCloseTo(c.get('beta')!);
    expect([...c.values()].reduce((a, b) => a + b)).toBeCloseTo(1);
    // Without Hard bop, alpha has one version left, like gamma.
    s.setGenreSelected('Hard bop', false);
    expect(tunes(s).get('alpha')).toBeCloseTo(tunes(s).get('gamma')!);
  });

  it('follows every filter: changing one changes the chances', () => {
    const s = new Session();
    const before = tunes(s);
    s.setYearRange(1930, 1958);
    expect(tunes(s).has('gamma')).toBe(false);
    s.setYearRange(1926, 1958);
    expect(tunes(s)).toEqual(before);
    s.setGenreSelected('Bebop', false);
    expect(tunes(s).get('beta')).toBeLessThan(before.get('beta')!);
    s.setGenreSelected('Bebop', true);
    expect(tunes(s)).toEqual(before);
  });

  it('fades a tune for each version of it heard this session', () => {
    PICK_TUNING.tuneCooldown = 0;
    const s = new Session();
    s.markPlayed('beta-goodman');
    const c = tunes(s);
    // beta: 2 ** 0.3 × 0.35; gamma: 1.
    expect(c.get('beta')! / c.get('gamma')!).toBeCloseTo(2 ** 0.3 * 0.35);
    // A heard version outside the filters doesn't count.
    s.setGenreSelected('Swing', false);
    expect(tunes(s).get('beta')).toBeCloseTo(tunes(s).get('gamma')!);
  });

  it('leaves out tunes heard in the last picks, whatever the filters are now', () => {
    const s = new Session();
    s.markPlayed('alpha-basie');
    s.setGenreSelected('Swing', false);
    expect(tunes(s).get('alpha')).toBe(0);
    expect(tunes(s).get('beta')! + tunes(s).get('gamma')!).toBeCloseTo(1);
  });

  it('lets a tune come back once its cooldown has passed', () => {
    PICK_TUNING.tuneCooldown = 1;
    const s = new Session();
    s.markPlayed('alpha-basie');
    s.markPlayed('beta-goodman');
    expect(tunes(s).get('alpha')).toBeGreaterThan(0);
    expect(tunes(s).get('beta')).toBe(0);
  });

  it('ignores heard recordings that are no longer in the catalog', () => {
    sessionStorage.setItem('swingster.played', JSON.stringify(['gone-forever']));
    expect(tunes(new Session()).get('alpha')).toBeCloseTo(tunes(new Session()).get('beta')!);
  });

  it('evens out decades, counting only recordings within the filters', () => {
    const s = new Session();
    // alpha: basie (1930s, shared with goodman) against blakey (the only 1950s recording).
    expect(versions(s, 'alpha').get('alpha-blakey')).toBeCloseTo(1 / (1 + 2 ** -0.5));
    const goodman = recording('beta-goodman');
    goodman.genre = 'Latin jazz';
    try {
      s.setGenreSelected('Latin jazz', false);
      expect(versions(s, 'alpha').get('alpha-blakey')).toBeCloseTo(0.5);
    } finally {
      goodman.genre = 'Swing';
    }
  });

  it('holds back a performer heard in the last picks', () => {
    PICK_TUNING.tuneCooldown = 0;
    const goodman = recording('beta-goodman');
    goodman.performer = 'Count Basie and His Orchestra';
    try {
      const s = new Session();
      s.markPlayed('alpha-basie');
      // ella (1940s) weighs 1; goodman (1930s, 2 there) weighs 2 ** -0.5 × 0.1.
      const g = 2 ** -0.5 * 0.1;
      expect(versions(s, 'beta').get('beta-goodman')).toBeCloseTo(g / (1 + g));
    } finally {
      goodman.performer = 'Benny Goodman Trio';
    }
  });

  it('holds back a decade that filled the last picks', () => {
    PICK_TUNING.tuneCooldown = 0;
    const s = new Session();
    s.markPlayed('beta-goodman');
    // One 1930s pick isn't a run of two yet.
    expect(versions(s, 'alpha').get('alpha-blakey')).toBeCloseTo(1 / (1 + 2 ** -0.5));
    PICK_TUNING.decadeRun = 1;
    const b = 2 ** -0.5 * 0.1;
    expect(versions(s, 'alpha').get('alpha-basie')).toBeCloseTo(b / (1 + b));
  });

  it('rests recordings heard in an earlier session for two weeks, then brings them back gradually', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    const day = 24 * 60 * 60 * 1000;
    const t0 = new Date('2026-01-01T12:00:00Z').getTime();
    vi.setSystemTime(t0);
    const s = new Session();
    s.markPlayed('alpha-basie');
    s.reset();
    expect(JSON.parse(localStorage.getItem('swingster.lastHeard')!)).toEqual({ 'alpha-basie': t0 });
    vi.setSystemTime(t0 + day);
    const fresh = new Session();
    expect(versions(fresh, 'alpha').get('alpha-basie')).toBe(0);
    // alpha's weight is halved: one of its two versions is resting.
    expect(tunes(fresh).get('alpha')! / tunes(fresh).get('beta')!).toBeCloseTo(0.5);
    // Halfway from day 14 to day 60 it's back at 0.1 + 0.9 × 0.5 of its weight.
    vi.setSystemTime(t0 + 37 * day);
    const blakey = 1;
    const basie = 2 ** -0.5 * 0.55;
    expect(versions(fresh, 'alpha').get('alpha-basie')).toBeCloseTo(basie / (basie + blakey));
    vi.setSystemTime(t0 + 60 * day);
    expect(versions(fresh, 'alpha').get('alpha-basie')).toBeCloseTo(2 ** -0.5 / (2 ** -0.5 + 1));
    // A new session forgets entries that no longer hold anything back.
    new Session().markPlayed('gamma-oliver');
    expect(Object.keys(JSON.parse(localStorage.getItem('swingster.lastHeard')!))).toEqual(['gamma-oliver']);
  });

  it('ignores a corrupt or malformed history', () => {
    for (const bad of ['{oops', '[1, 2]', '"x"', JSON.stringify({ 'alpha-basie': 'yesterday' })]) {
      localStorage.setItem('swingster.lastHeard', bad);
      expect(versions(new Session(), 'alpha').get('alpha-basie')).toBeGreaterThan(0);
    }
  });

  it('still plays resting and cooling-down tunes when nothing else is left', () => {
    const s = new Session();
    for (const id of ['alpha-basie', 'alpha-blakey', 'beta-ella', 'beta-goodman']) s.markPlayed(id);
    s.reset();
    s.markPlayed('gamma-oliver');
    // Every tune is either cooling down (gamma, now heard) or resting (the rest, heard in the last two weeks).
    const c = tunes(s);
    expect([...c.values()].every((p) => p > 0)).toBe(true);
    expect(s.next()).not.toBeNull();
  });

  it('never picks a tune that weighs 0, even when rounding runs past the total', () => {
    const s = new Session();
    s.markPlayed('gamma-oliver');
    s.reset();
    // gamma is resting and last in the list: a draw at the very top falls back to beta.
    vi.spyOn(Math, 'random').mockReturnValue(1);
    expect(s.next()!.song.id).toBe('beta');
  });
});
