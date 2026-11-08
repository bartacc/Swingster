// The full catalog: tunes #1–#100 of https://www.jazzstandards.com/compositions/index.htm,
// split into batch files that were researched separately. See the header of songs-001-020.ts for how
// the data was collected, and research/ for the per-batch research notes.

import type { Song } from '../catalog.ts';
import { songs as b001_020 } from './songs-001-020.ts';
import { songs as b021_030 } from './songs-021-030.ts';
import { songs as b031_040 } from './songs-031-040.ts';
import { songs as b041_050 } from './songs-041-050.ts';
import { songs as b051_060 } from './songs-051-060.ts';
import { songs as b061_070 } from './songs-061-070.ts';
import { songs as b071_080 } from './songs-071-080.ts';
import { songs as b081_090 } from './songs-081-090.ts';
import { songs as b091_100 } from './songs-091-100.ts';

export const songs: Song[] = [...b001_020, ...b021_030, ...b031_040, ...b041_050, ...b051_060, ...b061_070, ...b071_080, ...b081_090, ...b091_100].sort((a, b) => a.rank - b.rank);
