// @vitest-environment jsdom
// The dashboard's HTML bar charts and their shared tooltip.

import { afterEach, describe, expect, it } from 'vitest';
import type { Recording, Song } from '../src/catalog.ts';
import { attachTooltips, columnChart, recordingBars, rowChart, type Bar } from './charts.ts';

const song = (id: string) => ({ id }) as Song;
const rec = (id: string, genre: string) => ({ id, genre }) as Recording;

const items = [
  { song: song('a'), recording: rec('a1', 'Swing') },
  { song: song('a'), recording: rec('a2', 'Swing') },
  { song: song('b'), recording: rec('b1', 'Swing') },
  { song: song('b'), recording: rec('b2', 'Bebop') },
];

const bar = (key: string, value: number): Bar => ({ key, label: `L${key}`, tick: `T${key}`, value, tip: `tip ${key}` });

function render(html: string): HTMLElement {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('recordingBars', () => {
  it('counts recordings and songs per key, keeping empty keys, with shares in the tooltip', () => {
    const bars = recordingBars(items, ['Swing', 'Bebop', 'Cool jazz'], (r) => r.genre, (k) => k[0], (k) => k.toUpperCase());
    expect(bars).toEqual([
      { key: 'Swing', label: 'SWING', tick: 'S', value: 3, tip: 'SWING: 3 recordings (75%) · 2 songs' },
      { key: 'Bebop', label: 'BEBOP', tick: 'B', value: 1, tip: 'BEBOP: 1 recording (25%) · 1 song' },
      { key: 'Cool jazz', label: 'COOL JAZZ', tick: 'C', value: 0, tip: 'COOL JAZZ: 0 recordings (0%) · 0 songs' },
    ]);
  });

  it('defaults to no tick and the key as label, and copes with no items', () => {
    expect(recordingBars([], ['x'], (r) => r.genre)).toEqual([{ key: 'x', label: 'x', tick: '', value: 0, tip: 'x: 0 recordings (0%) · 0 songs' }]);
  });
});

describe('columnChart', () => {
  it('draws columns scaled to the largest, with a max gridline', () => {
    const el = render(columnChart([bar('1', 2), bar('2', 4)], true));
    const cols = el.querySelector('.cols')!;
    expect(cols.className.trim()).toBe('cols wide');
    expect(cols.getAttribute('role')).toBe('list');
    expect(el.querySelector('.max')!.textContent).toBe('4');
    const marks = [...el.querySelectorAll<HTMLElement>('.col')];
    expect(marks.map((m) => m.querySelector('i')!.style.height)).toEqual(['50%', '100%']);
    expect(marks.map((m) => m.querySelector('.tick')!.textContent)).toEqual(['T1', 'T2']);
    expect(marks[0].tagName).toBe('DIV');
    expect(marks[0].getAttribute('tabindex')).toBe('0');
    expect(marks[0].dataset.tip).toBe('tip 1');
  });

  it('draws an all-zero chart without dividing by zero', () => {
    const el = render(columnChart([bar('1', 0)], false));
    expect(el.querySelector<HTMLElement>('.col i')!.style.height).toBe('0%');
    expect(el.querySelector('.max')!.textContent).toBe('1');
  });

  it('prints values instead of the gridline when asked', () => {
    const el = render(columnChart([bar('1', 3), bar('2', 0)], false, { values: true }));
    // The gridline's label is kept for phones, where a long axis hides the values (see style.css).
    expect(el.querySelector('.cols')!.className).toContain('valued');
    expect([...el.querySelectorAll('.col em')].map((e) => e.textContent)).toEqual(['3']);
  });

  it('marks every other labelled tick, ending on the last, and long axes as dense', () => {
    const ticked = (n: number, every = 1) =>
      Array.from({ length: n }, (_, i) => ({ ...bar(String(i), 1), tick: i % every === 0 ? String(i) : '' }));
    const short = render(columnChart(ticked(8), false));
    expect(short.querySelectorAll('.tick.alt')).toHaveLength(0);
    expect(short.querySelector('.cols')!.classList.contains('dense')).toBe(false);
    const long = render(columnChart(ticked(25, 2), false));
    // Labelled ticks 0, 2 … 24: the last one (24) is kept, so 22, 18 … 2 are dropped.
    expect([...long.querySelectorAll('.tick.alt')].map((t) => t.textContent)).toEqual(['2', '6', '10', '14', '18', '22']);
    expect(long.querySelector('.cols')!.classList.contains('dense')).toBe(true);
  });

  it('renders selectable marks as toggle buttons and dims the rest', () => {
    const el = render(columnChart([bar('1', 1), bar('2', 2)], false, { selectable: true, selected: new Set(['2']) }));
    expect(el.querySelector('.cols')!.className).toContain('selectable has-sel');
    expect(el.querySelector('.cols')!.getAttribute('role')).toBe('group');
    const [a, b] = el.querySelectorAll('button.col');
    expect(a.getAttribute('aria-pressed')).toBe('false');
    expect(b.getAttribute('aria-pressed')).toBe('true');
    expect(b.classList.contains('on')).toBe(true);
  });
});

describe('rowChart', () => {
  it('draws labelled bars with their counts, and a muted zero', () => {
    const el = render(rowChart([bar('a', 5), bar('b', 0)], { selectable: true }));
    const rows = [...el.querySelectorAll<HTMLElement>('.hbar')];
    expect(rows.map((r) => r.querySelector('.lbl')!.textContent)).toEqual(['La', 'Lb']);
    expect(rows.map((r) => r.querySelector<HTMLElement>('.track i')!.style.width)).toEqual(['100%', '0%']);
    expect(rows[1].querySelector('.val .muted')!.textContent).toBe('0');
    expect(el.querySelector('.hbars')!.className).toBe('hbars selectable');
  });

  it('is a plain list when not selectable', () => {
    const el = render(rowChart([bar('a', 1)]));
    expect(el.querySelector('.hbars')!.getAttribute('role')).toBe('list');
    expect(el.querySelector('.hbar')!.getAttribute('role')).toBe('listitem');
  });
});

describe('attachTooltips', () => {
  it('shows a mark’s tip on hover or focus and hides it on leave, blur or click', () => {
    const container = render(`${columnChart([bar('1', 1)], false)}<p class="other">x</p>`);
    document.body.append(container);
    attachTooltips(container);
    const tip = document.querySelector<HTMLElement>('.tip')!;
    expect(tip.hidden).toBe(true);

    const mark = container.querySelector('.col i')!;
    mark.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    expect(tip.hidden).toBe(false);
    expect(tip.textContent).toBe('tip 1');
    expect(tip.style.left).toMatch(/px$/);

    container.querySelector('.other')!.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    expect(tip.hidden).toBe(true);

    container.querySelector('.col')!.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    expect(tip.hidden).toBe(false);
    container.dispatchEvent(new FocusEvent('focusout'));
    expect(tip.hidden).toBe(true);

    mark.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    container.dispatchEvent(new MouseEvent('mouseleave'));
    expect(tip.hidden).toBe(true);

    mark.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    container.dispatchEvent(new MouseEvent('click'));
    expect(tip.hidden).toBe(true);
  });
});
