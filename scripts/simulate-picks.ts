// Plays many simulated sessions against the real catalog and compares the weighted picker (Session.next)
// with the old one (every tune equally likely, only the last tune skipped), so PICK_TUNING can be tuned on numbers.
//
//   npm run picks:simulate                     300 picks × 20 sessions over the whole catalog
//   npm run picks:simulate -- --picks 100 --sessions 50 --from 1930 --to 1945
//
// Runs in plain Node. Node 26 has an in-memory sessionStorage (and no localStorage without a file), so it's cleared
// before each simulated session to start every one fresh.
// Picks use a seeded random number generator, so the same options give the same numbers.

import { parseArgs } from 'node:util';
import { isPlayable, recordingYear, Session, songs, type Pick, type Recording } from '../src/catalog.ts';

const { values } = parseArgs({
  options: {
    picks: { type: 'string', default: '300' },
    sessions: { type: 'string', default: '20' },
    from: { type: 'string' },
    to: { type: 'string' },
  },
});
const picks = Number(values.picks);
const sessions = Number(values.sessions);

function seeded(seed: number): () => number {
  // mulberry32
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function newSession(): Session {
  globalThis.sessionStorage?.clear();
  const s = new Session();
  if (values.from || values.to) s.setYearRange(Number(values.from ?? 0), Number(values.to ?? 9999));
  return s;
}

/** The picker before weighting: a tune uniformly at random (not the last one), then one of its unplayed versions. */
function oldPicker(s: Session): () => Pick | null {
  const played = new Set<string>();
  let last: string | null = null;
  return () => {
    const candidates = songs
      .map((song) => ({ song, left: song.recordings.filter((r) => s.matches(r) && !played.has(r.id)) }))
      .filter((c) => c.left.length > 0);
    if (candidates.length === 0) return null;
    const pool = candidates.length > 1 ? candidates.filter((c) => c.song.id !== last) : candidates;
    const { song, left } = pool[Math.floor(Math.random() * pool.length)];
    const recording = left[Math.floor(Math.random() * left.length)];
    last = song.id;
    played.add(recording.id);
    return { song, recording };
  };
}

function newPicker(s: Session): () => Pick | null {
  return () => {
    const pick = s.next();
    if (pick) s.markPlayed(pick.recording.id);
    return pick;
  };
}

interface Stats {
  distinctTunes: number;
  /** Picks that repeat a tune heard within the last 15 picks. */
  quickRepeats: number;
  /** Picks by the same performer as the pick before. */
  sameArtistInARow: number;
  /** Picks from the same decade as the two before. */
  sameDecadeThreeInARow: number;
  /** Median number of versions (within the filters) of the tunes picked. */
  medianVersions: number;
  decades: Map<number, number>;
  /** Distinct tunes among the last 100 picks (shows whether late picks still vary). */
  distinctInLast100: number;
}

const decade = (r: Recording) => Math.floor(recordingYear(r) / 10) * 10;

function run(make: (s: Session) => () => Pick | null, seed: number): Stats {
  Math.random = seeded(seed);
  const s = newSession();
  const versions = new Map(songs.map((song) => [song.id, song.recordings.filter((r) => s.matches(r)).length]));
  const next = make(s);
  const list: Pick[] = [];
  for (let i = 0; i < picks; i++) {
    const p = next();
    if (!p) break;
    list.push(p);
  }
  const decades = new Map<number, number>();
  let quickRepeats = 0;
  let sameArtistInARow = 0;
  let sameDecadeThreeInARow = 0;
  list.forEach((p, i) => {
    const d = decade(p.recording);
    decades.set(d, (decades.get(d) ?? 0) + 1);
    if (list.slice(Math.max(0, i - 15), i).some((q) => q.song.id === p.song.id)) quickRepeats++;
    if (i > 0 && list[i - 1].recording.performer === p.recording.performer) sameArtistInARow++;
    if (i > 1 && decade(list[i - 1].recording) === d && decade(list[i - 2].recording) === d) sameDecadeThreeInARow++;
  });
  const v = list.map((p) => versions.get(p.song.id)!).sort((a, b) => a - b);
  return {
    distinctTunes: new Set(list.map((p) => p.song.id)).size,
    quickRepeats,
    sameArtistInARow,
    sameDecadeThreeInARow,
    medianVersions: v[Math.floor(v.length / 2)] ?? 0,
    decades,
    distinctInLast100: new Set(list.slice(-100).map((p) => p.song.id)).size,
  };
}

function average(make: (s: Session) => () => Pick | null): Stats {
  const all = Array.from({ length: sessions }, (_, i) => run(make, i + 1));
  const mean = (f: (s: Stats) => number) => all.reduce((sum, s) => sum + f(s), 0) / all.length;
  const decades = new Map<number, number>();
  for (const s of all) for (const [d, n] of s.decades) decades.set(d, (decades.get(d) ?? 0) + n / all.length);
  return {
    distinctTunes: mean((s) => s.distinctTunes),
    quickRepeats: mean((s) => s.quickRepeats),
    sameArtistInARow: mean((s) => s.sameArtistInARow),
    sameDecadeThreeInARow: mean((s) => s.sameDecadeThreeInARow),
    medianVersions: mean((s) => s.medianVersions),
    decades,
    distinctInLast100: mean((s) => s.distinctInLast100),
  };
}

const catalog = newSession();
const pool = songs.flatMap((s) => s.recordings).filter((r) => isPlayable(r) && catalog.matches(r));
console.log(`${catalog.selectedSongCount} tunes, ${pool.length} recordings within the filters; ${picks} picks × ${sessions} sessions (averages)\n`);

const before = average(oldPicker);
const after = average(newPicker);
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
const rows: [string, (s: Stats) => number][] = [
  ['Different tunes', (s) => s.distinctTunes],
  ['Different tunes in the last 100 picks', (s) => s.distinctInLast100],
  ['Tune repeated within 15 picks', (s) => s.quickRepeats],
  ['Same performer twice in a row', (s) => s.sameArtistInARow],
  ['Same decade three in a row', (s) => s.sameDecadeThreeInARow],
  ['Median versions of tunes picked', (s) => s.medianVersions],
];
const width = Math.max(...rows.map(([label]) => label.length));
console.log(`${''.padEnd(width)}   before    after`);
for (const [label, f] of rows) console.log(`${label.padEnd(width)}  ${fmt(f(before)).padStart(7)}  ${fmt(f(after)).padStart(7)}`);

const total = pool.length;
const inPool = new Map<number, number>();
for (const r of pool) inPool.set(decade(r), (inPool.get(decade(r)) ?? 0) + 1);
console.log(`\nShare of picks per decade (catalog / before / after)`);
for (const d of [...inPool.keys()].sort((a, b) => a - b)) {
  const pct = (n: number, of: number) => `${((100 * n) / of).toFixed(1)}%`.padStart(6);
  console.log(`${d}s  ${pct(inPool.get(d)!, total)} ${pct(before.decades.get(d) ?? 0, picks)} ${pct(after.decades.get(d) ?? 0, picks)}`);
}
