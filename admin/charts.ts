// Single-series bar charts in plain HTML: vertical columns for an ordered axis (years) and horizontal bars for
// named categories (genres). One hue, so no legend; every mark carries a tooltip for hover and keyboard focus.

import type { Recording, Song } from '../src/catalog.ts';
import { esc, plural } from './format.ts';

export interface SongRecording {
  song: Song;
  recording: Recording;
}

export interface Bar {
  label: string;
  /** Shown under the axis; '' leaves the tick unlabelled. */
  tick: string;
  recordings: number;
  songs: number;
}

/** Counts recordings (and the distinct songs among them) per bucket, keeping empty buckets so gaps show. */
export function bars(items: SongRecording[], keys: string[], keyOf: (r: Recording) => string, tickOf: (k: string, i: number) => string, labelOf = (k: string) => k): Bar[] {
  const recs = new Map<string, number>();
  const songIds = new Map<string, Set<string>>();
  for (const { song, recording } of items) {
    const k = keyOf(recording);
    recs.set(k, (recs.get(k) ?? 0) + 1);
    if (!songIds.has(k)) songIds.set(k, new Set());
    songIds.get(k)!.add(song.id);
  }
  return keys.map((k, i) => ({ label: labelOf(k), tick: tickOf(k, i), recordings: recs.get(k) ?? 0, songs: songIds.get(k)?.size ?? 0 }));
}

const tip = (b: Bar) => `${b.label}: ${plural(b.recordings, 'recording')} · ${plural(b.songs, 'song')}`;

/** Vertical columns with a recessive max gridline; each column's full-height hit area carries the tooltip. */
export function columnChart(data: Bar[], wide: boolean): string {
  const max = Math.max(...data.map((b) => b.recordings), 1);
  return `
    <div class="cols${wide ? ' wide' : ''}" style="--n:${data.length}" role="list">
      <span class="max">${max}</span>
      ${data
        .map(
          (b) => `
        <div class="col" role="listitem" tabindex="0" aria-label="${esc(tip(b))}" data-tip="${esc(tip(b))}">
          <i style="height:${(b.recordings / max) * 100}%"></i>
          <span class="tick">${esc(b.tick)}</span>
        </div>`,
        )
        .join('')}
    </div>`;
}

/** Horizontal bars with the count as a direct label: genre names are too long for a column axis. */
export function rowChart(data: Bar[]): string {
  const max = Math.max(...data.map((b) => b.recordings), 1);
  return `<div class="hbars" role="list">${data
    .map(
      (b) => `
      <div class="hbar" role="listitem" tabindex="0" aria-label="${esc(tip(b))}" data-tip="${esc(tip(b))}">
        <span class="lbl">${esc(b.label)}</span>
        <span class="track"><i style="width:${(b.recordings / max) * 100}%"></i></span>
        <span class="val">${b.recordings || '<span class="muted">0</span>'}</span>
      </div>`,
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
    });
  for (const ev of ['mouseleave', 'focusout'] as const) container.addEventListener(ev, () => (tipEl.hidden = true));
}
