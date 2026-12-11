// @vitest-environment jsdom
// The wall of sleeves: its order and search, and the grid that only keeps the rows on screen in the page.
// jsdom does no layout, so the tests give the scroll box a size; covers are replaced by a fake loader.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Pick } from './catalog';

const h = vi.hoisted(() => ({ loadCover: vi.fn() }));
vi.mock('./covers', () => ({ loadCover: h.loadCover }));
vi.mock('./data/songs.ts', async () => ({ songs: (await import('./test/fixtures.ts')).fixtureSongs() }));

const { songs } = await import('./catalog');
const { createWall, sleeve, wallOrder } = await import('./wall');

const pick = (id: string): Pick => {
  const song = songs.find((s) => s.recordings.some((r) => r.id === id))!;
  return { song, recording: song.recordings.find((r) => r.id === id)! };
};
/** The five playable fixture recordings, heard in this order. */
const FIVE = ['alpha-basie', 'beta-ella', 'gamma-oliver', 'alpha-blakey', 'beta-goodman'].map(pick);
/** A long session: the five over and over. */
const many = (n: number): Pick[] => Array.from({ length: n }, (_, i) => FIVE[i % 5]);

/** Gives every element this size, as if laid out. */
function size(width: number, height: number): void {
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(width);
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(height);
}

const items = () => [...document.querySelectorAll<HTMLElement>('.wall-item')];
const slots = () => items().map((b) => Number(b.dataset.slot));
const titles = () => items().map((b) => b.querySelector('.wall-t')!.textContent);

function open(picks: Pick[]) {
  const onStory = vi.fn();
  const onClose = vi.fn();
  const wall = createWall({ parent: document.body, picks, onStory, onClose });
  const scroll = document.querySelector<HTMLElement>('#wall-scroll')!;
  const scrollTo = async (top: number) => {
    scroll.scrollTop = top;
    scroll.dispatchEvent(new Event('scroll'));
  };
  const keyOn = (el: Element, key: string) => {
    const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    el.dispatchEvent(e);
    return e;
  };
  const type = (q: string) => {
    const input = document.querySelector<HTMLInputElement>('#wall-q')!;
    input.value = q;
    input.dispatchEvent(new Event('input'));
  };
  const sortBy = (v: string) => {
    const sel = document.querySelector<HTMLSelectElement>('#wall-sort')!;
    sel.value = v;
    sel.dispatchEvent(new Event('change'));
  };
  return { wall, onStory, onClose, scroll, scrollTo, keyOn, type, sortBy };
}

beforeEach(() => {
  vi.useFakeTimers();
  document.body.innerHTML = '';
  h.loadCover.mockReset();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('wallOrder', () => {
  it('puts the latest first, or the first, or sorts by recording date or by title', () => {
    const ids = (order: number[]) => order.map((i) => FIVE[i].recording.id);
    expect(ids(wallOrder(FIVE, '', 'latest'))).toEqual(['beta-goodman', 'alpha-blakey', 'gamma-oliver', 'beta-ella', 'alpha-basie']);
    expect(ids(wallOrder(FIVE, '', 'first'))).toEqual(['alpha-basie', 'beta-ella', 'gamma-oliver', 'alpha-blakey', 'beta-goodman']);
    expect(ids(wallOrder(FIVE, '', 'year'))).toEqual(['gamma-oliver', 'alpha-basie', 'beta-goodman', 'beta-ella', 'alpha-blakey']);
    // Ties keep the order they were heard in.
    expect(ids(wallOrder(FIVE, '', 'title'))).toEqual(['alpha-basie', 'alpha-blakey', 'beta-ella', 'beta-goodman', 'gamma-oliver']);
  });

  it('finds tunes by title or band, ignoring case, and by the start of the year', () => {
    const ids = (q: string) => wallOrder(FIVE, q, 'first').map((i) => FIVE[i].recording.id);
    expect(ids('  ALPHA ')).toEqual(['alpha-basie', 'alpha-blakey']);
    expect(ids('basie')).toEqual(['alpha-basie', 'beta-ella']);
    expect(ids('19')).toEqual(['alpha-basie', 'beta-ella', 'gamma-oliver', 'alpha-blakey', 'beta-goodman']);
    expect(ids('193')).toEqual(['alpha-basie', 'beta-goodman']);
    expect(ids('1958')).toEqual(['alpha-blakey']);
    expect(ids('zzz')).toEqual([]);
  });
});

describe('sleeve', () => {
  it('is a paper sleeve with the title until the cover is in, and only asks while in the page', () => {
    const el = sleeve(FIVE[0], 'extra');
    expect(el.className).toBe('sleeve extra');
    expect(el.textContent).toBe('Alpha Stomp');
    const [id, wanted, done] = h.loadCover.mock.calls[0];
    expect(id).toBe('sp-alpha-basie');
    expect(wanted()).toBe(false);
    document.body.append(el);
    expect(wanted()).toBe(true);
    done(null);
    expect(el.querySelector('img')).toBeNull();
    done('cover.jpg');
    const img = el.querySelector('img')!;
    expect(img.getAttribute('src')).toBe('cover.jpg');
    expect(el.classList.contains('has-cover')).toBe(false);
    img.onload!(new Event('load'));
    expect(el.classList.contains('has-cover')).toBe(true);
  });
});

describe('the wall', () => {
  it('shows every tune newest first, numbered in the order heard', () => {
    open(FIVE);
    expect(document.querySelector('.wall')!.getAttribute('role')).toBe('dialog');
    expect(document.querySelector('#wall-title')!.textContent).toBe('This session 5 tunes heard');
    expect(titles()).toEqual(['Beta Blues With A Rather Long Title', 'Alpha Stomp', 'Gamma Shuffle', 'Beta Blues With A Rather Long Title', 'Alpha Stomp']);
    expect(items().map((b) => b.querySelector('.wall-num')!.textContent)).toEqual(['5', '4', '3', '2', '1']);
    expect(items()[0].querySelector('.wall-p')!.textContent).toBe('Benny Goodman Trio · 1936');
    expect(items()[0].getAttribute('aria-label')).toBe('Beta Blues With A Rather Long Title, Benny Goodman Trio, 1936. Number 5 heard.');
    expect(document.querySelector('#wall-empty')!.hasAttribute('hidden')).toBe(true);
  });

  it('says one tune for a session of one', () => {
    open([FIVE[0]]);
    expect(document.querySelector('#wall-title small')!.textContent).toBe('1 tune heard');
  });

  it('groups the thousands in a long session’s count', () => {
    open(many(1200));
    expect(document.querySelector('#wall-title small')!.textContent).toBe('1,200 tunes heard');
  });

  it('keeps only the rows on screen in the page, and two spare rows either side', async () => {
    size(1000, 600);
    const { scrollTo } = open(many(1200));
    // 6 columns of 155px; rows are 155 + 44 + 14 = 213px. 600px shows 3 rows; 2 spare below.
    expect(items()[1].style.transform).toBe('translate(169px)');
    expect(items()[6].style.transform).toBe('translate(0px, 213px)');
    expect(slots()).toEqual([...Array(30).keys()]);
    expect(document.querySelector<HTMLElement>('#wall-grid')!.style.height).toBe(`${200 * 213}px`);

    await scrollTo(213 * 10);
    expect(Math.min(...slots())).toBe(48);
    expect(Math.max(...slots())).toBe(89);
    // In the page in wall order, so Tab follows the grid.
    expect(slots()).toEqual([...slots()].sort((a, b) => a - b));

    await scrollTo(213 * 5);
    expect(Math.min(...slots())).toBe(18);
    expect(slots()).toEqual([...slots()].sort((a, b) => a - b));
  });

  it('never takes the focused sleeve out of the page', async () => {
    size(1000, 600);
    const { scrollTo } = open(many(1200));
    items()[0].focus();
    await scrollTo(213 * 100);
    expect(slots()).toContain(0);
    expect(document.activeElement).toBe(items().find((b) => b.dataset.slot === '0'));
  });

  it('fits three columns on a phone, and lays out again when the window changes', () => {
    size(375, 700);
    open(many(30));
    // (375 − 2 × 10) / 3
    expect(parseFloat(items()[0].style.width)).toBeCloseTo(355 / 3, 2);
    expect(items()[1].style.transform).toBe('translate(128.333px)');
    size(1000, 700);
    window.dispatchEvent(new Event('resize'));
    expect(items()[0].style.width).toBe('155px');
  });

  it('grows its sleeves, gaps and captions by --wall-scale on a big screen', () => {
    document.head.insertAdjacentHTML('beforeend', '<style id="big">.wall { --wall-scale: 2; }</style>');
    size(1000, 700);
    open(many(30));
    document.querySelector('#big')!.remove();
    // Sleeves at least 300 wide with 28 between: three columns of (1000 − 2 × 28) / 3.
    expect(parseFloat(items()[0].style.width)).toBeCloseTo(944 / 3, 2);
    // The second row starts a sleeve, a doubled caption (88) and a doubled gap below the first.
    expect(items()[3].style.transform).toBe(`translate(0px, ${+(944 / 3 + 88 + 28).toFixed(3)}px)`);
  });

  it('lays out a wall with no size yet as if it were a screenful wide and tall', async () => {
    const { scrollTo } = open(many(30));
    // 600px: 3 columns of (600 − 28) / 3.
    expect(parseFloat(items()[0].style.width)).toBeCloseTo(572 / 3, 2);
    await scrollTo(0);
    // The middle of an 800px screen: row 1 (rows are 190.7 + 44 + 14 ≈ 249px), slot 3, the 27th tune heard.
    expect(document.querySelector('#wall-where')!.textContent).toBe('#27');
  });

  it('shows where you are while scrolling, in the terms of the order', async () => {
    size(1000, 600);
    const { scrollTo, sortBy } = open(many(1200));
    const where = document.querySelector<HTMLElement>('#wall-where')!;
    await scrollTo(213 * 10);
    // The middle of the screen is row 11: slot 66, the 1,134th tune heard.
    expect(where.textContent).toBe('#1134');
    expect(where.classList.contains('on')).toBe(true);
    await vi.advanceTimersByTimeAsync(700);
    expect(where.classList.contains('on')).toBe(false);

    sortBy('year');
    await scrollTo(213 * 10);
    expect(where.textContent).toBe('1926');
    sortBy('title');
    await scrollTo(213 * 150);
    expect(where.textContent).toBe('B');
  });

  it('shows nothing while scrolling a wall the search emptied', async () => {
    size(1000, 600);
    const { scrollTo, type } = open(many(50));
    type('nothing like this');
    await scrollTo(100);
    expect(document.querySelector('#wall-where')!.textContent).toBe('');
  });

  it('searches, counts the matches and says when none match', () => {
    const { type } = open(FIVE);
    const count = document.querySelector('#wall-n')!;
    expect(count.textContent).toBe('');
    type('alpha');
    expect(titles()).toEqual(['Alpha Stomp', 'Alpha Stomp']);
    expect(count.textContent).toBe('2 of 5');
    type('xyz');
    expect(items()).toHaveLength(0);
    expect(document.querySelector('#wall-empty')!.hasAttribute('hidden')).toBe(false);
    type(' ');
    expect(items()).toHaveLength(5);
    expect(count.textContent).toBe('');
  });

  it('keeps the keys typed into the search away from the game, except Escape', () => {
    const { keyOn } = open(FIVE);
    const heard = vi.fn();
    document.addEventListener('keydown', heard);
    const input = document.querySelector('#wall-q')!;
    keyOn(input, 'n');
    expect(heard).not.toHaveBeenCalled();
    keyOn(input, 'Escape');
    expect(heard).toHaveBeenCalledTimes(1);
    document.removeEventListener('keydown', heard);
  });

  it('opens the story of a clicked sleeve', () => {
    const { onStory } = open(FIVE);
    items()[1].querySelector<HTMLElement>('.wall-t')!.click();
    expect(onStory).toHaveBeenCalledWith(3, items()[1]);
    document.querySelector<HTMLElement>('#wall-grid')!.click();
    expect(onStory).toHaveBeenCalledTimes(1);
  });

  it('moves between sleeves with the arrow keys, Home and End', () => {
    size(1000, 600);
    const { keyOn, scroll } = open(many(1200));
    const focused = () => Number((document.activeElement as HTMLElement).dataset.slot);
    items()[0].focus();
    expect(keyOn(items()[0], 'ArrowRight').defaultPrevented).toBe(true);
    expect(focused()).toBe(1);
    keyOn(document.activeElement!, 'ArrowDown');
    expect(focused()).toBe(7);
    keyOn(document.activeElement!, 'ArrowLeft');
    keyOn(document.activeElement!, 'ArrowUp');
    expect(focused()).toBe(0);
    keyOn(document.activeElement!, 'ArrowUp');
    expect(focused()).toBe(0);
    keyOn(document.activeElement!, 'End');
    expect(focused()).toBe(1199);
    expect(scroll.scrollTop).toBe(199 * 213 - 200);
    keyOn(document.activeElement!, 'ArrowDown');
    expect(focused()).toBe(1199);
    keyOn(document.activeElement!, 'Home');
    expect(focused()).toBe(0);
    expect(scroll.scrollTop).toBe(0);
    expect(keyOn(document.activeElement!, 'a').defaultPrevented).toBe(false);
    expect(keyOn(document.querySelector('#wall-grid')!, 'ArrowRight').defaultPrevented).toBe(false);
  });

  it('steps through its current order, and scrolls to a tune', () => {
    size(1000, 600);
    const { wall, scroll, type } = open(many(1200));
    // Latest first: after the 1,200th (index 1199) comes the 1,199th.
    expect(wall.step(1199, 1)).toBe(1198);
    expect(wall.step(1199, -1)).toBeNull();
    expect(wall.step(0, 1)).toBeNull();
    const b = wall.show(0)!;
    expect(b.dataset.slot).toBe('1199');
    expect(scroll.scrollTop).toBe(199 * 213 - 200);
    // Already in view: stays put.
    expect(wall.show(1)!.dataset.slot).toBe('1198');
    expect(scroll.scrollTop).toBe(199 * 213 - 200);

    type('gamma');
    expect(wall.step(1199, 1)).toBeNull();
    expect(wall.show(1199)).toBeNull();
    expect(wall.step(1197, 1)).toBe(1192);
  });

  it('closes from its Back button, and leaves the page and the window when destroyed', () => {
    const { wall, onClose } = open(FIVE);
    document.querySelector<HTMLElement>('#wall-close')!.click();
    expect(onClose).toHaveBeenCalled();
    const remove = vi.spyOn(window, 'removeEventListener');
    wall.destroy();
    expect(document.querySelector('.wall')).toBeNull();
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
  });
});
