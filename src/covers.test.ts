// @vitest-environment jsdom
// Covers for the wall of sleeves: remembered from the player, fetched from oEmbed only for sleeves that stay
// on screen, newest first and a few at a time. The module keeps its state, so every test imports a fresh copy.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const h = vi.hoisted(() => ({ fetchCover: vi.fn() }));
vi.mock('./theme', () => ({ fetchCover: h.fetchCover }));

type Covers = typeof import('./covers');
const load = async (): Promise<Covers> => import('./covers');

/** Each fetch waits until the test settles it. */
let pending: Map<string, (url: string | null) => void>;

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();
  sessionStorage.clear();
  pending = new Map();
  h.fetchCover.mockReset().mockImplementation((id: string) => new Promise((resolve) => pending.set(id, resolve)));
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const settle = async (id: string, url: string | null) => {
  pending.get(id)!(url);
  pending.delete(id);
  await vi.advanceTimersByTimeAsync(0);
};

describe('covers', () => {
  it('hands back a remembered cover at once, also after a reload', async () => {
    const c = await load();
    c.rememberCover('t1', 'one.jpg');
    const done = vi.fn();
    c.loadCover('t1', () => true, done);
    expect(done).toHaveBeenCalledWith('one.jpg');
    expect(JSON.parse(sessionStorage.getItem('swingster.covers')!)).toEqual({ t1: 'one.jpg' });

    vi.resetModules();
    const again = await load();
    const done2 = vi.fn();
    again.loadCover('t1', () => true, done2);
    expect(done2).toHaveBeenCalledWith('one.jpg');
    expect(h.fetchCover).not.toHaveBeenCalled();
  });

  it('does not write the same cover again', async () => {
    const c = await load();
    c.rememberCover('t1', 'one.jpg');
    const set = vi.spyOn(Storage.prototype, 'setItem');
    c.rememberCover('t1', 'one.jpg');
    expect(set).not.toHaveBeenCalled();
  });

  it('ignores stored covers it cannot read', async () => {
    for (const stored of ['{oops', '["a"]', 'null', JSON.stringify({ t1: 5, t2: 'two.jpg' })]) {
      vi.resetModules();
      sessionStorage.setItem('swingster.covers', stored);
      const c = await load();
      const done = vi.fn();
      c.loadCover('t2', () => true, done);
      expect(done).toHaveBeenCalledTimes(stored.includes('two.jpg') ? 1 : 0);
    }
  });

  it('keeps a cover for this page when storage is full', async () => {
    const c = await load();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('full');
    });
    c.rememberCover('t1', 'one.jpg');
    const done = vi.fn();
    c.loadCover('t1', () => true, done);
    expect(done).toHaveBeenCalledWith('one.jpg');
  });

  it('fetches only once the requests stop coming, newest first, four at a time', async () => {
    const c = await load();
    const done = vi.fn();
    for (const id of ['a', 'b', 'c', 'd', 'e', 'f']) c.loadCover(id, () => true, (url) => done(id, url));
    await vi.advanceTimersByTimeAsync(c.COVER_DWELL_MS - 1);
    expect(h.fetchCover).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(h.fetchCover.mock.calls.map((call) => call[0])).toEqual(['f', 'e', 'd', 'c']);
    await settle('f', 'f.jpg');
    expect(done).toHaveBeenCalledWith('f', 'f.jpg');
    // A free slot takes the next one waiting.
    expect(h.fetchCover).toHaveBeenLastCalledWith('b');
  });

  it('drops a request whose sleeve is gone by its turn', async () => {
    const c = await load();
    const done = vi.fn();
    c.loadCover('gone', () => false, done);
    await vi.advanceTimersByTimeAsync(c.COVER_DWELL_MS);
    expect(done).toHaveBeenCalledWith(null);
    expect(h.fetchCover).not.toHaveBeenCalled();
  });

  it('asks once for a cover two sleeves want, and not again when there is none', async () => {
    const c = await load();
    const first = vi.fn();
    const second = vi.fn();
    c.loadCover('x', () => true, first);
    c.loadCover('x', () => true, second);
    await vi.advanceTimersByTimeAsync(c.COVER_DWELL_MS);
    expect(h.fetchCover).toHaveBeenCalledTimes(1);
    await settle('x', null);
    expect(first).toHaveBeenCalledWith(null);
    expect(second).toHaveBeenCalledWith(null);
    const third = vi.fn();
    c.loadCover('x', () => true, third);
    expect(third).toHaveBeenCalledWith(null);
    expect(h.fetchCover).toHaveBeenCalledTimes(1);
  });
});
