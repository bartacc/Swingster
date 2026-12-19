// Which recordings the dashboard counts. Read from the URL once (`?live=1`, `?dance=1`, `?xmas=1`): the header's switches reload
// the page to change them. Kept apart from state.ts so modules that run outside a browser (credits.ts) can use it.

import { isPlayable, type Recording } from '../src/catalog.ts';

/** Every tab counts live recordings only. */
export const liveOnly = typeof location !== 'undefined' && new URLSearchParams(location.search).get('live') === '1';

/** Every tab counts danceable recordings only. */
export const danceableOnly = typeof location !== 'undefined' && new URLSearchParams(location.search).get('dance') === '1';

/** Every tab counts Christmas recordings only. */
export const christmasOnly = typeof location !== 'undefined' && new URLSearchParams(location.search).get('xmas') === '1';

/** A recording the dashboard counts: playable, and live, danceable or Christmas when those switches are on. */
export const inScope = (r: Recording): boolean =>
  isPlayable(r) && (!liveOnly || r.live === true) && (!danceableOnly || r.danceable) && (!christmasOnly || r.christmas);
