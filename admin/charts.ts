// Single-series bar charts in plain HTML: vertical columns for an ordered axis (years, recording counts) and
// horizontal bars for named categories (genres). One hue, so no legend; every mark carries a tooltip for hover
// and keyboard focus. Charts made `selectable` render their marks as toggle buttons carrying `data-key`, and a
// selection dims the unselected marks.

import type { Recording, Song } from '../src/catalog.ts';
import { esc, plural } from './format.ts';

export interface SongRecording {
  song: Song;
  recording: Recording;
}

export interface Bar {
  key: string;
  label: string;
  /** Shown under the axis; '' leaves the tick unlabelled. */
  tick: string;
  value: number;
  tip: string;
}

export interface ChartOptions {
  /** Render marks as toggle buttons. */
  selectable?: boolean;
  selected?: Set<string>;
  /** Print each column's value above it (for charts with few columns). */
  values?: boolean;
}

const pct = (n: number, total: number) => (total ? `${Math.round((n / total) * 100)}%` : '0%');

/**
 * Counts recordings (and the distinct songs among them) per bucket, keeping empty buckets so gaps show. Tooltips
 * give each bucket's share of `items`.
 */
export function recordingBars(
  items: SongRecording[],
  keys: string[],
  keyOf: (r: Recording) => string,
  tickOf: (k: string) => string = () => '',
  labelOf = (k: string) => k,
): Bar[] {
  const recs = new Map<string, number>();
  const songIds = new Map<string, Set<string>>();
  for (const { song, recording } of items) {
    const k = keyOf(recording);
    recs.set(k, (recs.get(k) ?? 0) + 1);
    if (!songIds.has(k)) songIds.set(k, new Set());
    songIds.get(k)!.add(song.id);
  }
  return keys.map((k) => {
    const value = recs.get(k) ?? 0;
    const label = labelOf(k);
    return {
      key: k,
      label,
      tick: tickOf(k),
      value,
      tip: `${label}: ${plural(value, 'recording')} (${pct(value, items.length)}) · ${plural(songIds.get(k)?.size ?? 0, 'song')}`,
    };
  });
}

function mark(b: Bar, cls: string, inner: string, o: ChartOptions): string {
  const on = o.selected?.has(b.key) ?? false;
  const attrs = `class="${cls}${on ? ' on' : ''}" aria-label="${esc(b.tip)}" data-tip="${esc(b.tip)}" data-key="${esc(b.key)}"`;
  return o.selectable ? `<button type="button" ${attrs} aria-pressed="${on}">${inner}</button>` : `<div ${attrs} role="listitem" tabindex="0">${inner}</div>`;
}

const selClass = (o: ChartOptions) => `${o.selectable ? ' selectable' : ''}${o.selected?.size ? ' has-sel' : ''}`;

/** Vertical columns with a recessive max gridline; each column's full-height hit area carries the tooltip. */
export function columnChart(data: Bar[], wide: boolean, o: ChartOptions = {}): string {
  const max = Math.max(...data.map((b) => b.value), 1);
  // On a phone only every other labelled tick fits; counting back from the last keeps the axis's end labelled.
  const labelled = data.filter((b) => b.tick);
  const alt = new Set(labelled.filter((_, i) => labelled.length > 8 && (labelled.length - 1 - i) % 2 === 1).map((b) => b.key));
  const dense = data.length > 20 ? ' dense' : '';
  return `
    <div class="cols${wide ? ' wide' : ''}${o.values ? ' valued' : ''}${dense}${selClass(o)}" style="--n:${data.length}" ${o.selectable ? 'role="group"' : 'role="list"'}>
      <span class="max">${max}</span>
      ${data
        .map((b) =>
          mark(
            b,
            'col',
            `<i style="height:${(b.value / max) * 100}%">${o.values && b.value ? `<em>${b.value}</em>` : ''}</i><span class="tick${alt.has(b.key) ? ' alt' : ''}">${esc(b.tick)}</span>`,
            o,
          ),
        )
        .join('')}
    </div>`;
}

/** Horizontal bars with the count as a direct label: genre names are too long for a column axis. */
export function rowChart(data: Bar[], o: ChartOptions = {}): string {
  const max = Math.max(...data.map((b) => b.value), 1);
  return `<div class="hbars${selClass(o)}" ${o.selectable ? 'role="group"' : 'role="list"'}>${data
    .map((b) =>
      mark(
        b,
        'hbar',
        `<span class="lbl">${esc(b.label)}</span>
        <span class="track"><i style="width:${(b.value / max) * 100}%"></i></span>
        <span class="val">${b.value || '<span class="muted">0</span>'}</span>`,
        o,
      ),
    )
    .join('')}</div>`;
}

/** Shows the `data-tip` of any chart mark inside `container` in one floating tooltip. */
export function attachTooltips(container: HTMLElement): void {
  const tipEl = document.createElement('div');
  tipEl.className = 'tip';
  tipEl.hidden = true;
  document.body.append(tipEl);
  const show = (el: HTMLElement) => {
    tipEl.textContent = el.dataset.tip!;
    tipEl.hidden = false;
    const r = el.getBoundingClientRect();
    const w = tipEl.offsetWidth;
    const x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
    tipEl.style.left = `${x}px`;
    tipEl.style.top = `${r.top + scrollY - tipEl.offsetHeight - 8}px`;
  };
  for (const ev of ['mouseover', 'focusin'] as const)
    container.addEventListener(ev, (e) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-tip]');
      if (el) show(el);
      else tipEl.hidden = true;
    });
  for (const ev of ['mouseleave', 'focusout'] as const) container.addEventListener(ev, () => (tipEl.hidden = true));
  // Charts are re-rendered on click, which removes the hovered mark without a mouseleave.
  container.addEventListener('click', () => (tipEl.hidden = true));
}
