// The wall of sleeves: every tune heard this session as a grid of album covers, newest first, with search
// and sorting. A session can run to a thousand tunes and more, so only the rows on screen (and two either
// side) are in the page; the rest are an empty, correctly sized space that scrolls like the real thing.

import { recordingYear, type Pick } from './catalog';
import { loadCover } from './covers';
import { esc } from './html';

export type WallSort = 'latest' | 'first' | 'year' | 'title';

const SORTS: [WallSort, string][] = [
  ['latest', 'Latest heard first'],
  ['first', 'First heard first'],
  ['year', 'By recording year'],
  ['title', 'By title'],
];

/**
 * The tunes the wall shows, in order, as indexes into `picks` (oldest first). The search matches the title
 * or the band; digits also match the start of the recording year ("195" finds the 1950s).
 */
export function wallOrder(picks: Pick[], query: string, sort: WallSort): number[] {
  const q = query.trim().toLowerCase();
  const digits = /^\d+$/.test(q);
  const order = [...picks.keys()].filter((i) => {
    const { song, recording: r } = picks[i];
    return (
      song.title.toLowerCase().includes(q) ||
      r.performer.toLowerCase().includes(q) ||
      (digits && String(recordingYear(r)).startsWith(q))
    );
  });
  // Array sort is stable, so tunes that tie stay in the order they were heard.
  if (sort === 'latest') order.reverse();
  else if (sort === 'year') order.sort((a, b) => picks[a].recording.recorded.slice(0, 10).localeCompare(picks[b].recording.recorded.slice(0, 10)));
  else if (sort === 'title') order.sort((a, b) => picks[a].song.title.localeCompare(picks[b].song.title, 'en', { sensitivity: 'base' }));
  return order;
}

/**
 * A sleeve: a blank paper sleeve with the title typed on it, replaced by the album cover once it's in.
 * The cover is only fetched if the sleeve is still in the page when its turn comes.
 */
export function sleeve(p: Pick, cls = ''): HTMLElement {
  const el = document.createElement('span');
  el.className = `sleeve ${cls}`;
  el.innerHTML = `<span class="sleeve-print">${esc(p.song.title)}</span>`;
  loadCover(p.recording.spotifyId, () => el.isConnected, (url) => {
    if (!url) return;
    const img = new Image();
    img.alt = '';
    img.decoding = 'async';
    img.onload = () => el.classList.add('has-cover');
    img.src = url;
    el.append(img);
  });
  return el;
}

export interface WallOptions {
  /** Where the wall goes: it's laid out to the room it has there. */
  parent: HTMLElement;
  /** The tunes heard, oldest first. */
  picks: Pick[];
  /** A sleeve was chosen: show its full story. `el` is the sleeve's button, to give the focus back to. */
  onStory(i: number, el: HTMLElement): void;
  onClose(): void;
}

export interface Wall {
  el: HTMLElement;
  /** The tune `d` places after (or before, for negative `d`) tune `i` in the wall's current order; null at an end. */
  step(i: number, d: number): number | null;
  /** Scrolls tune `i` into view and returns its button (null when the search hides it). */
  show(i: number): HTMLElement | null;
  /** Takes the wall out of the page and stops listening to the window. */
  destroy(): void;
}

const GAP = 14;
const PHONE_GAP = 10;
/** Room under each cover for the title and the band. */
const CAPTION = 44;
/** Rows painted beyond the visible ones, above and below. */
const SPARE_ROWS = 2;

export function createWall(o: WallOptions): Wall {
  const { picks } = o;
  const el = document.createElement('div');
  el.className = 'wall';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-labelledby', 'wall-title');
  el.innerHTML = `
    <header class="wall-head">
      <button class="pill-btn" id="wall-close">← Back</button>
      <h2 class="wall-title" id="wall-title">This session <small>${picks.length === 1 ? '1 tune' : `${picks.length.toLocaleString('en-US')} tunes`} heard</small></h2>
    </header>
    <div class="wall-tools">
      <input type="search" id="wall-q" placeholder="Find a tune, band or year" aria-label="Find a tune, band or year" autocomplete="off" />
      <select id="wall-sort" aria-label="Order">${SORTS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>
      <span class="wall-n" id="wall-n" aria-live="polite"></span>
    </div>
    <div class="wall-scroll" id="wall-scroll">
      <div class="wall-grid" id="wall-grid" aria-label="Tunes heard"></div>
      <p class="wall-empty" id="wall-empty" hidden>No tune you've heard matches that.</p>
    </div>
    <div class="wall-where" id="wall-where" aria-hidden="true"></div>`;
  const $ = <T extends HTMLElement>(sel: string) => el.querySelector<T>(sel)!;
  const scroll = $('#wall-scroll');
  const grid = $('#wall-grid');
  const query = $<HTMLInputElement>('#wall-q');
  const sort = $<HTMLSelectElement>('#wall-sort');
  const where = $('#wall-where');

  let order: number[] = [];
  /** Position in `order` of each tune shown. */
  let slotOf = new Map<number, number>();
  let cols = 2;
  let cell = 0;
  let gap = GAP;
  let caption = CAPTION;
  /** The painted buttons, by position in `order`; always a run of consecutive positions. */
  const painted = new Map<number, HTMLElement>();

  const rowHeight = () => cell + caption + gap;

  const clear = () => {
    for (const b of painted.values()) b.remove();
    painted.clear();
  };

  const button = (slot: number): HTMLElement => {
    const i = order[slot];
    const p = picks[i];
    const b = document.createElement('button');
    b.className = 'wall-item';
    b.dataset.slot = String(slot);
    b.style.width = `${cell}px`;
    b.style.transform = `translate(${(slot % cols) * (cell + gap)}px, ${Math.floor(slot / cols) * rowHeight()}px)`;
    b.setAttribute('aria-label', `${p.song.title}, ${p.recording.performer}, ${recordingYear(p.recording)}. Number ${i + 1} heard.`);
    const s = sleeve(p);
    s.style.height = `${cell}px`;
    b.append(s);
    b.insertAdjacentHTML(
      'beforeend',
      `<span class="wall-num">${i + 1}</span><span class="wall-t">${esc(p.song.title)}</span><span class="wall-p">${esc(p.recording.performer)} · ${recordingYear(p.recording)}</span>`,
    );
    return b;
  };

  /** Puts the buttons for the visible rows in the page and takes out the rest (but never the focused one). */
  const paint = () => {
    const top = scroll.scrollTop;
    // A wall that isn't laid out yet (no height) paints a screenful as if it were.
    const height = scroll.clientHeight || 800;
    const from = Math.max(0, Math.floor(top / rowHeight()) - SPARE_ROWS) * cols;
    const to = Math.min(order.length - 1, (Math.ceil((top + height) / rowHeight()) + SPARE_ROWS) * cols - 1);
    for (const [slot, b] of painted) {
      if ((slot < from || slot > to) && !b.contains(document.activeElement)) {
        b.remove();
        painted.delete(slot);
      }
    }
    // Buttons stay in the page in wall order, so Tab moves through them the way they read.
    const first = Math.min(...painted.keys());
    for (let slot = from; slot <= to; slot++) {
      if (painted.has(slot)) continue;
      const b = button(slot);
      painted.set(slot, b);
      grid.insertBefore(b, slot < first ? painted.get(first)! : null);
    }
  };

  /**
   * Fits as many columns as there's room for (three or more on a phone), then repaints. On a big screen the
   * stylesheet sets --wall-scale, and sleeves, gaps and captions all grow by it.
   */
  const layout = () => {
    const width = scroll.clientWidth || 600;
    const k = Number.parseFloat(getComputedStyle(el).getPropertyValue('--wall-scale')) || 1;
    const phone = width < 500;
    gap = (phone ? PHONE_GAP : GAP) * k;
    caption = CAPTION * k;
    const min = (phone ? 100 : 150) * k;
    cols = Math.max(2, Math.floor((width + gap) / (min + gap)));
    cell = (width - gap * (cols - 1)) / cols;
    grid.style.height = `${Math.ceil(order.length / cols) * rowHeight()}px`;
    clear();
    paint();
  };

  const rebuild = () => {
    order = wallOrder(picks, query.value, sort.value as WallSort);
    slotOf = new Map(order.map((i, slot) => [i, slot]));
    const searching = query.value.trim() !== '';
    $('#wall-n').textContent = searching ? `${order.length} of ${picks.length}` : '';
    $('#wall-empty').hidden = order.length > 0;
    scroll.scrollTop = 0;
    layout();
  };

  /** Scrolls so that position `slot` is in view, paints, and returns its button. */
  const reveal = (slot: number): HTMLElement => {
    const y = Math.floor(slot / cols) * rowHeight();
    const height = scroll.clientHeight;
    if (y < scroll.scrollTop || y + rowHeight() > scroll.scrollTop + height) scroll.scrollTop = Math.max(0, y - height / 3);
    paint();
    return painted.get(slot)!;
  };

  // While scrolling, a big readout of where you are, in the terms of the order: heard number, year or letter.
  let hideWhere: ReturnType<typeof setTimeout> | undefined;
  scroll.addEventListener(
    'scroll',
    () => {
      paint();
      const slot = Math.min(order.length - 1, Math.floor((scroll.scrollTop + (scroll.clientHeight || 800) / 2) / rowHeight()) * cols);
      const p = picks[order[slot]];
      if (!p) return;
      where.textContent =
        sort.value === 'year' ? String(recordingYear(p.recording)) : sort.value === 'title' ? p.song.title.charAt(0).toUpperCase() : `#${order[slot] + 1}`;
      where.classList.add('on');
      clearTimeout(hideWhere);
      hideWhere = setTimeout(() => where.classList.remove('on'), 700);
    },
    { passive: true },
  );

  grid.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.wall-item');
    if (b) o.onStory(order[Number(b.dataset.slot)], b);
  });

  // Arrow keys move between sleeves like a grid; Home and End go to the ends.
  grid.addEventListener('keydown', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.wall-item');
    if (!b) return;
    const slot = Number(b.dataset.slot);
    const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols, Home: -slot, End: order.length - 1 - slot };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const to = Math.min(order.length - 1, Math.max(0, slot + moves[e.key]));
    reveal(to).focus({ preventScroll: true });
  });

  query.addEventListener('input', rebuild);
  // The keys typed into the search are for the search, not the game's shortcuts.
  query.addEventListener('keydown', (e) => e.key !== 'Escape' && e.stopPropagation());
  sort.addEventListener('change', rebuild);
  $('#wall-close').addEventListener('click', () => o.onClose());
  window.addEventListener('resize', layout);
  o.parent.append(el);
  rebuild();

  return {
    el,
    step(i, d) {
      const slot = slotOf.get(i);
      if (slot === undefined) return null;
      return order[slot + d] ?? null;
    },
    show(i) {
      const slot = slotOf.get(i);
      return slot === undefined ? null : reveal(slot);
    },
    destroy() {
      window.removeEventListener('resize', layout);
      clearTimeout(hideWhere);
      el.remove();
    },
  };
}
