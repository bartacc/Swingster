import { songs as rawSongs } from './data/songs.ts';

/**
 * The fixed set of genres a recording can belong to, roughly in chronological order (the order the genre
 * picker shows them in). To add a genre, add it here; the picker lists every genre that has at least one
 * playable recording, so nothing else needs to change.
 */
export const GENRES = [
  'Early jazz',
  'Swing',
  'Swing (modern)',
  'Jump blues',
  'Rhythm and blues',
  'Bebop',
  'Latin jazz',
  'Cool jazz',
  'Hard bop',
  'Soul jazz',
  'Modal & post-bop',
  'Mainstream jazz',
  'Avant-garde & free jazz',
  'Contemporary jazz',
  'Vocal jazz',
  'Other',
] as const;

export type Genre = (typeof GENRES)[number];

export interface Recording {
  /** Stable id, unique across the catalog. */
  id: string;
  spotifyId: string;
  performer: string;
  /** Key sidemen / featured players, optional. */
  personnel?: string;
  /** Original recording date: "YYYY-MM-DD", "YYYY-MM" or "YYYY", as precisely as it's documented. */
  recorded: string;
  /**
   * True when no session date is known and `recorded` holds the date the recording was first released
   * (its original issue, never a reissue). Shown as "Released" instead of "Recorded".
   */
  dateIsRelease?: boolean;
  location?: string;
  /** Record or album the recording was first issued on (not a later reissue). */
  originalRelease?: string;
  /**
   * The album `originalRelease` names: an id from src/data/album-tags.txt, which src/data/albums.json has too.
   * Missing when it names no album (a single, a 78, a label and number).
   */
  albumId?: string;
  /** One of GENRES; used by the genre filter. Classified by the band's style, even when there's a vocal. */
  genre: Genre;
  /** Free-text description of the style, more detailed than the genre (e.g. "Hard bop (live)"). */
  style: string;
  isFirstRecording?: boolean;
  /**
   * True for a recording made in front of an audience: a concert, festival, club or ballroom date, or a
   * broadcast from one. Studio sessions, studio broadcasts and transcriptions without an audience are not live.
   */
  live?: boolean;
  /**
   * Whether swing and blues dancers (Lindy Hop, Balboa, Collegiate Shag, Boogie Woogie, blues) can dance to it:
   * a strong, steady rhythm section (bass, drums or rhythm guitar) keeping a 4/4 pulse from start to end. Tempo
   * doesn't matter. Every recording says yes or no; research/danceability.md has the rules for deciding.
   */
  danceable: boolean;
  /**
   * Whether it's a Christmas recording: a Christmas or holiday-season tune (carols, Santa and snow songs, New Year's
   * songs), or any tune recorded for a Christmas album or concert. Every recording says yes or no;
   * research/christmas.md has the rules for deciding.
   */
  christmas: boolean;
  note?: string;
  /** Where the recording date/details come from. */
  sources: string[];
}

export interface Source {
  label: string;
  url: string;
}

export interface FirstRecording {
  performer: string;
  recorded: string;
  /** "documented": sources name it as the first recording. "earliest-known": the earliest dated one we found. */
  certainty: 'documented' | 'earliest-known';
  note?: string;
}

export interface Song {
  id: string;
  /** Position on JazzStandards.com's list (1–1000); 1001 and up for tunes added from outside that list. */
  rank: number;
  title: string;
  /** Year of composition; null for traditional tunes ("Trad." on JazzStandards.com). */
  year: number | null;
  music: string[];
  lyrics: string[];
  origin?: string;
  /** Missing for tunes that aren't on JazzStandards.com (rank 1001 and up). */
  jazzStandardsUrl?: string;
  /** null when no source dates the first recording; the reveal card then says it's unknown. */
  firstRecording: FirstRecording | null;
  facts: string[];
  sources: Source[];
  recordings: Recording[];
}

export const songs: Song[] = rawSongs;

export interface Pick {
  song: Song;
  recording: Recording;
}

/** A recording the game can play (it has a matched Spotify track). */
export function isPlayable(r: Recording): boolean {
  return Boolean(r.spotifyId);
}

/** Year a recording was made, from its `recorded` date ("YYYY…"). */
export function recordingYear(r: Recording): number {
  return Number(r.recorded.slice(0, 4));
}

export interface YearBounds {
  min: number;
  max: number;
}

let bounds: YearBounds | null | undefined;

/**
 * Earliest and latest recording year among playable recordings, derived from the catalog so the year
 * filter's limits follow whatever songs are added. null when nothing is playable.
 */
export function yearBounds(): YearBounds | null {
  if (bounds !== undefined) return bounds;
  let min = Infinity;
  let max = -Infinity;
  for (const song of songs) {
    for (const r of song.recordings) {
      if (!isPlayable(r)) continue;
      const y = recordingYear(r);
      if (!Number.isFinite(y)) continue;
      min = Math.min(min, y);
      max = Math.max(max, y);
    }
  }
  bounds = Number.isFinite(min) ? { min, max } : null;
  return bounds;
}

export interface GenreStat {
  genre: string;
  /** Tunes with at least one playable recording in this genre (a tune can count in several genres). */
  songs: number;
  recordings: number;
}

/**
 * Every genre that has at least one playable recording (and passes `include`, if given), in GENRES order. Derived from the catalog, so new
 * songs and genres show up without changes here. A genre missing from GENRES (only possible if the type
 * check is bypassed) is listed last rather than dropped.
 */
export function genreStats(include: (r: Recording) => boolean = () => true): GenreStat[] {
  const stats = new Map<string, { songs: Set<string>; recordings: number }>();
  for (const song of songs) {
    for (const r of song.recordings) {
      if (!isPlayable(r) || !include(r)) continue;
      const s = stats.get(r.genre) ?? { songs: new Set(), recordings: 0 };
      s.songs.add(song.id);
      s.recordings++;
      stats.set(r.genre, s);
    }
  }
  const order = (g: string) => {
    const i = (GENRES as readonly string[]).indexOf(g);
    return i === -1 ? GENRES.length : i;
  };
  return [...stats]
    .map(([genre, s]) => ({ genre, songs: s.songs.size, recordings: s.recordings }))
    .sort((a, b) => order(a.genre) - order(b.genre) || a.genre.localeCompare(b.genre));
}

const PLAYED_KEY = 'swingster.played';
/** Recordings Spotify refused to play this session: skipped until Reset session or a new tab, not counted as heard. */
const UNPLAYABLE_KEY = 'swingster.unplayable';
/** When each recording was last heard, across sessions ({ id: epoch ms }), so the picker can let recent ones rest. */
const LAST_HEARD_KEY = 'swingster.lastHeard';
/** Genres the player switched off. Stored as exclusions so genres added later are on by default. */
const EXCLUDED_GENRES_KEY = 'swingster.excludedGenres';
/**
 * Year range as {from, to}; either end is null when it's at the catalog's limit, so a range left open
 * at an end keeps covering recordings added later outside the current bounds.
 */
const YEAR_RANGE_KEY = 'swingster.yearRange';
/** "1" when the player wants live recordings only. */
const LIVE_ONLY_KEY = 'swingster.liveOnly';
/** "1" when the player wants danceable recordings only. */
const DANCEABLE_ONLY_KEY = 'swingster.danceableOnly';
/** Recordings the player marked as not danceable (ids, oldest first): Danceable only skips them in this browser. */
const NOT_DANCEABLE_KEY = 'swingster.notDanceable';
/** "1" when the player wants Christmas recordings only. */
const CHRISTMAS_ONLY_KEY = 'swingster.christmasOnly';

const DAY = 24 * 60 * 60 * 1000;

/**
 * Tuning for Session.next(). Every weight is worked out only from recordings that pass the filters.
 * `npm run picks:simulate` shows how a change plays out over a few hundred picks.
 */
export const PICK_TUNING = {
  /** A tune's weight grows with its number of versions (within the filters) to this power: a slight preference. */
  popularity: 0.3,
  /** Each version of a tune heard this session (within the filters) multiplies the tune's weight by this. */
  freshness: 0.35,
  /** A tune heard in the last this many picks is left out, unless nothing else is left. */
  tuneCooldown: 15,
  /** A performer heard in the last this many picks... */
  artistCooldown: 5,
  /** ...has their versions' weight multiplied by this. */
  artistPenalty: 0.1,
  /** When the last this many picks all came from one decade... */
  decadeRun: 2,
  /** ...versions from that decade have their weight multiplied by this. */
  decadePenalty: 0.1,
  /** A version's weight is divided by (versions from its decade within the filters) to this power, so busy decades don't crowd out the rest. */
  eraBalance: 0.5,
  /** A recording heard in an earlier session rests this many days (left out unless nothing else is left)... */
  restDays: 14,
  /** ...then comes back at this share of its weight... */
  returnWeight: 0.1,
  /** ...rising to its full weight after this many days. */
  fullDays: 60,
  /** Weight that a left-out tune or version gets when nothing else is left, so the session never runs dry early. */
  lastResort: 1e-6,
};

interface StoredYearRange {
  from: number | null;
  to: number | null;
}

/** A tune with recordings that pass the filters. */
interface FilteredSong {
  song: Song;
  recordings: Recording[];
}

/** What the filters leave, worked out once per filter change. */
interface Filtered {
  songs: FilteredSong[];
  /** Recordings passing the filters, per decade (for era balance). */
  perDecade: Map<number, number>;
}

/** A tune that can be picked now, with the weight of picking it. */
interface Candidate {
  song: Song;
  /** Its recordings that pass the filters and haven't been heard or refused this session. */
  left: Recording[];
  weight: number;
}

/** What the last few picks were, for the cooldowns. */
interface Recent {
  songs: Set<string>;
  performers: Set<string>;
  /** The decade the last `decadeRun` picks all came from, or null. */
  decadeRun: number | null;
}

let index: Map<string, Pick> | undefined;

/** Every recording in the catalog by id, with its tune. */
function pickIndex(): Map<string, Pick> {
  index ??= new Map(songs.flatMap((song) => song.recordings.map((recording) => [recording.id, { song, recording }] as const)));
  return index;
}

function decadeOf(r: Recording): number {
  return Math.floor(recordingYear(r) / 10) * 10;
}

/**
 * Recordings already played in this browser session (survives reloads, not new tabs), when each recording
 * was last heard (across sessions), and the genre and year filters (remembered across sessions).
 */
export class Session {
  private played: Set<string>;
  private unplayable: Set<string>;
  private lastHeard: Map<string, number>;
  private excluded: Set<string>;
  private yearRange: StoredYearRange;
  private live: boolean;
  private dance: boolean;
  private flops: Set<string>;
  private xmas: boolean;
  private cache: Filtered | null = null;

  constructor() {
    this.played = new Set(readJson(() => sessionStorage, PLAYED_KEY));
    this.unplayable = new Set(readJson(() => sessionStorage, UNPLAYABLE_KEY));
    this.lastHeard = readLastHeard(Date.now());
    this.excluded = new Set(readJson(() => localStorage, EXCLUDED_GENRES_KEY));
    this.yearRange = readYearRange();
    this.live = readFlag(LIVE_ONLY_KEY);
    this.dance = readFlag(DANCEABLE_ONLY_KEY);
    // Marks the catalog has caught up with (or whose recording is gone) are dropped.
    this.flops = new Set(readJson(() => localStorage, NOT_DANCEABLE_KEY).filter((id) => pickIndex().get(id)?.recording.danceable));
    this.xmas = readFlag(CHRISTMAS_ONLY_KEY);
  }

  private persist(): void {
    writeJson(() => sessionStorage, PLAYED_KEY, [...this.played]);
    writeJson(() => sessionStorage, UNPLAYABLE_KEY, [...this.unplayable]);
    writeJson(() => localStorage, LAST_HEARD_KEY, Object.fromEntries(this.lastHeard));
  }

  /**
   * Whether a recording passes the current filters (playable, in a selected genre and in the year range).
   * The one place a filter is defined: a new filter is a new condition here, set through `changeFilters`,
   * and the counts and every weight of the picker follow it.
   */
  matches(r: Recording): boolean {
    return isPlayable(r) && !this.excluded.has(r.genre) && this.inYearRange(r) && this.inLiveFilter(r) && this.inDanceFilter(r) && this.inChristmasFilter(r);
  }

  /** Whether a recording passes the live-only switch (every recording does while it's off). */
  inLiveFilter(r: Recording): boolean {
    return !this.live || r.live === true;
  }

  /** Whether the game plays live recordings only. */
  get liveOnly(): boolean {
    return this.live;
  }

  setLiveOnly(on: boolean): void {
    this.changeFilters(() => (this.live = on));
  }

  /**
   * Whether a recording passes the danceable-only switch (every recording does while it's off). One marked not
   * danceable after it was heard this session still counts, so the heard count doesn't drop; Reset session ends that.
   */
  inDanceFilter(r: Recording): boolean {
    return !this.dance || this.isDanceable(r) || (r.danceable && this.played.has(r.id));
  }

  /** Whether a recording counts as danceable here: the catalog says so and the player hasn't marked it otherwise. */
  isDanceable(r: Recording): boolean {
    return r.danceable && !this.flops.has(r.id);
  }

  /** The recordings the player marked as not danceable, oldest first. */
  notDanceable(): Pick[] {
    return [...this.flops].flatMap((id) => pickIndex().get(id) ?? []);
  }

  /** Marks a recording as not danceable, or takes the mark back. Kept across sessions; Reset session leaves it. */
  setNotDanceable(recordingId: string, on: boolean): void {
    this.changeFilters(() => (on ? this.flops.add(recordingId) : this.flops.delete(recordingId)));
  }

  /** Whether the game plays danceable recordings only. */
  get danceableOnly(): boolean {
    return this.dance;
  }

  setDanceableOnly(on: boolean): void {
    this.changeFilters(() => (this.dance = on));
  }

  /** Whether a recording passes the Christmas-only switch (every recording does while it's off). */
  inChristmasFilter(r: Recording): boolean {
    return !this.xmas || r.christmas;
  }

  /** Whether the game plays Christmas recordings only. */
  get christmasOnly(): boolean {
    return this.xmas;
  }

  setChristmasOnly(on: boolean): void {
    this.changeFilters(() => (this.xmas = on));
  }

  /** Whether a recording was made within the selected years (ignores the genre filter). */
  inYearRange(r: Recording): boolean {
    const y = recordingYear(r);
    const { from, to } = this.yearRange;
    return (from === null || y >= from) && (to === null || y <= to);
  }

  /** Every filter setter goes through here: it applies the change, saves the filters and drops the cached counts. */
  private changeFilters(change: () => void): void {
    change();
    this.cache = null;
    writeJson(() => localStorage, EXCLUDED_GENRES_KEY, [...this.excluded]);
    writeJson(() => localStorage, YEAR_RANGE_KEY, this.yearRange);
    writeJson(() => localStorage, NOT_DANCEABLE_KEY, [...this.flops]);
    try {
      if (this.live) localStorage.setItem(LIVE_ONLY_KEY, '1');
      else localStorage.removeItem(LIVE_ONLY_KEY);
      if (this.dance) localStorage.setItem(DANCEABLE_ONLY_KEY, '1');
      else localStorage.removeItem(DANCEABLE_ONLY_KEY);
      if (this.xmas) localStorage.setItem(CHRISTMAS_ONLY_KEY, '1');
      else localStorage.removeItem(CHRISTMAS_ONLY_KEY);
    } catch {
      /* ignore */
    }
  }

  /** First year of the selected range, clamped to the catalog's bounds. */
  get yearFrom(): number {
    const b = yearBounds();
    if (!b) return NaN;
    return clamp(this.yearRange.from ?? b.min, b.min, b.max);
  }

  /** Last year of the selected range, clamped to the catalog's bounds. */
  get yearTo(): number {
    const b = yearBounds();
    if (!b) return NaN;
    return clamp(this.yearRange.to ?? b.max, b.min, b.max);
  }

  /** Whether the year range excludes any year of the catalog. */
  get isYearFiltered(): boolean {
    const b = yearBounds();
    return b !== null && (this.yearFrom > b.min || this.yearTo < b.max);
  }

  /** Sets the year range (inclusive). An end at the catalog's limit is stored as open. */
  setYearRange(from: number, to: number): void {
    const b = yearBounds();
    if (!b) return;
    if (from > to) [from, to] = [to, from];
    from = clamp(Math.round(from), b.min, b.max);
    to = clamp(Math.round(to), b.min, b.max);
    this.changeFilters(() => (this.yearRange = { from: from <= b.min ? null : from, to: to >= b.max ? null : to }));
  }

  isGenreSelected(genre: string): boolean {
    return !this.excluded.has(genre);
  }

  setGenreSelected(genre: string, selected: boolean): void {
    this.changeFilters(() => (selected ? this.excluded.delete(genre) : this.excluded.add(genre)));
  }

  /** Marks a recording as heard: this session (so it won't come up again) and in the history across sessions. */
  markPlayed(recordingId: string): void {
    this.played.add(recordingId);
    this.lastHeard.set(recordingId, Date.now());
    this.persist();
  }

  /** Spotify refused a recording: it doesn't count as heard, and is skipped until the next session. */
  markUnplayable(recordingId: string): void {
    this.played.delete(recordingId);
    this.lastHeard.delete(recordingId);
    this.unplayable.add(recordingId);
    this.persist();
  }

  /** The recordings heard this session, oldest first: the order they were played in. */
  history(): Pick[] {
    const picks = pickIndex();
    return [...this.played].flatMap((id) => picks.get(id) ?? []);
  }

  /** Tunes and recordings that pass the filters, worked out once per filter change. */
  private filtered(): Filtered {
    if (this.cache) return this.cache;
    const perDecade = new Map<number, number>();
    const filtered: FilteredSong[] = [];
    for (const song of songs) {
      const recordings = song.recordings.filter((r) => this.matches(r));
      if (recordings.length === 0) continue;
      filtered.push({ song, recordings });
      for (const r of recordings) perDecade.set(decadeOf(r), (perDecade.get(decadeOf(r)) ?? 0) + 1);
    }
    this.cache = { songs: filtered, perDecade };
    return this.cache;
  }

  /** Recordings matching the filters, minus those Spotify refused this session. */
  private selected(): Recording[] {
    return this.filtered().songs.flatMap((s) => s.recordings.filter((r) => !this.unplayable.has(r.id)));
  }

  /** Recordings heard this session, across all genres (what Reset session clears). */
  get playedCount(): number {
    return this.played.size;
  }

  /** Recordings matching the filters (and not refused by Spotify this session). */
  get totalCount(): number {
    return this.selected().length;
  }

  /** Recordings matching the filters that have been heard this session. */
  get playedSelectedCount(): number {
    return this.selected().filter((r) => this.played.has(r.id)).length;
  }

  /** Tunes with at least one recording matching the filters. */
  get selectedSongCount(): number {
    return this.filtered().songs.filter((s) => s.recordings.some((r) => !this.unplayable.has(r.id))).length;
  }

  /** Starts a fresh session: everything heard or refused can come up again (the history across sessions stays). */
  reset(): void {
    this.played.clear();
    this.unplayable.clear();
    // The danceable filter lets marked recordings through while they're heard.
    this.cache = null;
    this.persist();
  }

  /** The tunes and performers of the last few picks this session, whatever the filters are now. */
  private recent(): Recent {
    const t = PICK_TUNING;
    const picks = this.history();
    const last = (n: number) => picks.slice(Math.max(0, picks.length - n));
    const decades = last(t.decadeRun).map((p) => decadeOf(p.recording));
    return {
      songs: new Set(last(t.tuneCooldown).map((p) => p.song.id)),
      performers: new Set(last(t.artistCooldown).map((p) => p.recording.performer)),
      decadeRun: decades.length === t.decadeRun && decades.every((d) => d === decades[0]) ? decades[0] : null,
    };
  }

  /** How much a recording heard in an earlier session still holds it back: 0 while it rests, then rising to 1. */
  private rested(r: Recording, now: number, leftOut: number): number {
    const t = PICK_TUNING;
    const heard = this.lastHeard.get(r.id);
    if (heard === undefined) return 1;
    const days = (now - heard) / DAY;
    if (days < t.restDays) return leftOut;
    if (days >= t.fullDays) return 1;
    return t.returnWeight + ((1 - t.returnWeight) * (days - t.restDays)) / (t.fullDays - t.restDays);
  }

  private versionWeight(r: Recording, recent: Recent, now: number, leftOut: number): number {
    const t = PICK_TUNING;
    const decade = decadeOf(r);
    return (
      this.filtered().perDecade.get(decade)! ** -t.eraBalance *
      (recent.performers.has(r.performer) ? t.artistPenalty : 1) *
      (recent.decadeRun === decade ? t.decadePenalty : 1) *
      this.rested(r, now, leftOut)
    );
  }

  /**
   * Every tune that can be picked now, with its weight. Cooldowns and resting recordings weigh 0 at first;
   * only when that leaves nothing do they get a tiny weight instead (`leftOut`).
   */
  private candidates(recent: Recent, now: number): { tunes: Candidate[]; leftOut: number } {
    const strict = this.weigh(recent, now, 0);
    if (strict.length === 0 || strict.some((c) => c.weight > 0)) return { tunes: strict, leftOut: 0 };
    return { tunes: this.weigh(recent, now, PICK_TUNING.lastResort), leftOut: PICK_TUNING.lastResort };
  }

  private weigh(recent: Recent, now: number, leftOut: number): Candidate[] {
    const t = PICK_TUNING;
    const tunes: Candidate[] = [];
    for (const { song, recordings } of this.filtered().songs) {
      const left = recordings.filter((r) => !this.played.has(r.id) && !this.unplayable.has(r.id));
      if (left.length === 0) continue;
      const heard = recordings.filter((r) => this.played.has(r.id)).length;
      const rest = left.reduce((sum, r) => sum + this.rested(r, now, leftOut), 0) / left.length;
      const weight = recordings.length ** t.popularity * t.freshness ** heard * (recent.songs.has(song.id) ? leftOut : 1) * rest;
      tunes.push({ song, left, weight });
    }
    return tunes;
  }

  /**
   * The chance of each tune coming up next (by song id), and of each of its versions (by recording id) once
   * that tune is picked. For tests and the simulation; `next()` draws from the same weights.
   */
  chances(): { tunes: Map<string, number>; versions: Map<string, Map<string, number>> } {
    const now = Date.now();
    const recent = this.recent();
    const { tunes, leftOut } = this.candidates(recent, now);
    const share = <T>(items: T[], weight: (x: T) => number, key: (x: T) => string) => {
      const ws = items.map(weight);
      const total = ws.reduce((a, b) => a + b, 0);
      return new Map(items.map((x, i) => [key(x), ws[i] / total]));
    };
    return {
      tunes: share(tunes, (c) => c.weight, (c) => c.song.id),
      versions: new Map(
        tunes.map((c) => [c.song.id, share(c.left, (r) => this.versionWeight(r, recent, now, leftOut), (r) => r.id)]),
      ),
    };
  }

  /**
   * Picks a tune, then one of its unplayed versions, each at random by weight (see PICK_TUNING):
   * tunes with more versions come up slightly more often, tunes heard this session fade, recent tunes,
   * performers and decades step back, recordings heard in the last two weeks rest, and busy decades are evened out.
   */
  next(): Pick | null {
    const now = Date.now();
    const recent = this.recent();
    const { tunes, leftOut } = this.candidates(recent, now);
    if (tunes.length === 0) return null;
    const { song, left } = weightedPick(tunes, (c) => c.weight);
    const recording = weightedPick(left, (r) => this.versionWeight(r, recent, now, leftOut));
    return { song, recording };
  }
}

/** One item at random, each with a chance proportional to its weight (items weighing 0 never come up). */
function weightedPick<T>(items: T[], weight: (x: T) => number): T {
  const ws = items.map(weight);
  let x = Math.random() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < items.length; i++) {
    if (x < ws[i]) return items[i];
    x -= ws[i];
  }
  // Rounding can leave x just past the total: take the last item that can come up.
  let last = items.length - 1;
  while (ws[last] === 0) last--;
  return items[last];
}

function readLastHeard(now: number): Map<string, number> {
  const lastHeard = new Map<string, number>();
  try {
    const v: unknown = JSON.parse(localStorage.getItem(LAST_HEARD_KEY) ?? '{}');
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      for (const [id, at] of Object.entries(v)) {
        // Entries past fullDays no longer hold anything back, so they're dropped to keep this small.
        if (typeof at === 'number' && now - at < PICK_TUNING.fullDays * DAY) lastHeard.set(id, at);
      }
    }
  } catch {
    /* ignore */
  }
  return lastHeard;
}

function readJson(storage: () => Storage, key: string): string[] {
  try {
    const v: unknown = JSON.parse(storage().getItem(key) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function readFlag(key: string): boolean {
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function readYearRange(): StoredYearRange {
  const end = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
  try {
    const v: unknown = JSON.parse(localStorage.getItem(YEAR_RANGE_KEY) ?? 'null');
    if (v && typeof v === 'object') {
      const { from, to } = v as Record<string, unknown>;
      return { from: end(from), to: end(to) };
    }
  } catch {
    /* ignore */
  }
  return { from: null, to: null };
}

function writeJson(storage: () => Storage, key: string, value: unknown): void {
  try {
    storage().setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function formatDate(d: string): string {
  const [y, m, day] = d.split('-');
  if (day) return `${MONTHS[Number(m) - 1]} ${Number(day)}, ${y}`;
  if (m) return `${MONTHS[Number(m) - 1]} ${y}`;
  return y;
}
