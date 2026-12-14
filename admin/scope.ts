// Which recordings the dashboard counts. Read from the URL once (`?live=1`): the header's live switch reloads the
// page to change it. Kept apart from state.ts so modules that run outside a browser (credits.ts) can use it.

import { isPlayable, type Recording } from '../src/catalog.ts';

/** Every tab counts live recordings only. */
export const liveOnly = typeof location !== 'undefined' && new URLSearchParams(location.search).get('live') === '1';

/** A recording the dashboard counts: playable, and live when the live-only switch is on. */
export const inScope = (r: Recording): boolean => isPlayable(r) && (!liveOnly || r.live === true);
