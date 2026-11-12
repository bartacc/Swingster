// Small string helpers shared by the dashboard's HTML templates.

/** Escapes text for use inside HTML, attributes included. */
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** "1 song", "2 songs". */
export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
/** A removable filter chip; clicking it is handled by the view through `data-clear`. */
export const chip = (key: string, label: string) =>
  `<button type="button" class="chip" data-clear="${key}" aria-label="Remove filter ${esc(label)}">${esc(label)} <span aria-hidden="true">×</span></button>`;
