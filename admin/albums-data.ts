// Turns the free-text `originalRelease` field of the catalog into albums, for the Albums tab.
//
// The field is written many ways: "Concert by the Sea (Columbia, 1956)", "Columbia (Concert by the Sea, 1956)",
// "CTI 6039, Skylark (1974)", "Prestige PRLP 7191 The Tenor Scene", "Twelve Nights in Hollywood". The title is
// what's left after the label, catalog number, format and year are taken off. Releases that name only a label
// and a number ("Victor 26304 (78)", "Blue Note BLP 1528") have no album title and aren't albums here.
//
// A recording with an `albumId` belongs to that album, whatever its release text says. For the rest,
// recordings whose titles match are one album when they share a billed artist or a release year, so
// "Live in Paris (2002)" by Diana Krall and "Live in Paris (1996)" by Stan Getz stay two albums while
// "Twelve Nights in Hollywood" and "Twelve Nights in Hollywood (2009)" are one.

import { billedNames, normalize } from './credits.ts';
import type { SongRecording } from './charts.ts';

const LABELS = [
  'A&M', 'ABC-Paramount', 'ABC', 'Arabesque', 'Arbors', 'Argo', 'Atco', 'Atlantic', 'Bethlehem', 'Bet-Car', 'Black Lion', 'Black Saint',
  'Blue Note', 'Bluebird', 'Brunswick', 'Cadet', 'Candid', 'Capitol', 'Chess', 'Chiaroscuro', 'Clef', 'Columbia/Legacy', 'Columbia', 'Commodore',
  'Concord Jazz', 'Concord', 'Contemporary', 'Coral', 'CTI', 'Debut', 'Decca', 'Dial', 'Document', 'DRG', 'ECM', 'Elektra', 'EmArcy', 'Enja',
  'Epic', 'Exclusive', 'Fantasy', 'Galaxy', 'Gitanes', 'Gennett', 'Gordy', 'GRP', 'HiFi Jazz', 'Impulse!', 'Impulse', 'Inner City', 'Jazzland',
  'Jubilee', 'Keen', 'Keynote', 'King', 'Kapp', 'Liberty', 'BYG Actuel', 'BYG', 'Private Music', 'Smash', 'Sue', 'Landmark', 'Legacy', 'Limelight', 'Mainstream', 'Mercury', 'Milestone', 'Modern', 'Motown', 'MPS', 'Muse', 'Musicraft',
  'Norgran', 'Okeh', 'OKeh', 'Pablo Today', 'Pablo', 'Pacific Jazz', 'Paramount', 'Philips', 'Prestige', 'RCA Victor', 'RCA', 'Reprise',
  'Resonance', 'Riverside', 'Roost', 'Roulette', 'Sackville', 'Savoy', 'Signature', 'Soul Note', 'SteepleChase', 'Storyville', 'Tamla',
  'Telarc', 'Timeless', 'United Artists', 'Uptown', 'Verve', 'Victor', 'Vocalion', 'Warner Bros.', 'Warner Bros', 'Xanadu',
  // Labels seen in the catalog that the list above missed.
  'MetroJazz', 'Metrojazz', 'Groove Merchant', 'Novus/RCA', 'Novus', 'HighNote', 'Elektra Nonesuch', 'Nonesuch', 'Chaz Jazz', 'Solid State', 'Sire',
  'Prestige Moodsville', 'Prestige/Swingville', 'Swingville', 'Moodsville', 'Master Jazz', 'Asylum', 'Headfirst', 'Everest', 'El Saturn', 'Saturn', 'Justin Time', 'RCA Italiana',
  'MGM', 'Imperial', 'Dot', 'Palmetto', 'New Jazz', 'Cotillion', 'OJC', 'Concord Picante', 'Parrot', 'Dreyfus', 'Vanguard', 'Delmark',
  'Liberty Music Shop', 'Linn', 'Blue Thumb', 'Black & Blue', 'Qwest', 'Chrysalis', 'EMI', 'Geffen', 'Hep', 'Fontana', 'TCB', 'New World', 'Omnisound',
  'Kudu', 'N-Coded', 'Colpix', 'MCA', 'Sony Classical', 'Sony Legacy', 'Sony', 'World Pacific', 'West 54', 'Enodoc', 'Vee-Jay', 'JMT', 'Criss Cross',
  'Vogue', 'GNP Crescendo', 'Jazz Colours', 'Jazz West', 'ARC', 'Odeon', 'IPO Recordings', 'Skye', 'Dootone', 'Mack Avenue', 'Elemental', 'Warwick',
  'Nagel-Heyer', 'RSO', 'JSL', 'Pablo Live', 'Polydor', 'CBS', 'LMR', 'Audio Fidelity', 'Sheffield Lab', 'Sonet', 'Scepter', 'Cobblestone', 'Parlophone',
  'Solid State', 'Tru-Sound', 'Ace of Hearts', 'Silvertone', 'Cadence', 'Columbia (UK)',
];

const LABEL = LABELS.map((l) => l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
/** A label, or several ("Clef/Verve"), optionally followed by a catalog number ("Columbia SL-160", "Bluebird B-10075"). */
const CATALOG = `(?:LP|CD|EP|ET|rpm|single|\\/|[A-Z]{0,5}[-\\s]?\\d[\\w./-]*|[A-Z]{1,5})`;
const LABEL_ONLY = new RegExp(`^(?:${LABEL})(?:\\s*/\\s*(?:${LABEL}))*(?:\\s+${CATALOG})*$`);
/** A label and catalog number at the start, with the title after it ("Prestige PRLP 7191 The Tenor Scene"). */
const LABEL_PREFIX = new RegExp(`^(?:${LABEL})(?:\\s+(?:[A-Z]{0,5}[-\\s]?\\d[\\w./-]*|[A-Z]{1,5}(?=\\s+\\d)|\\/))+\\s+(?=\\S)`);
/** A label after the title, with whatever follows it ("The Wildest!, Capitol", "Rhythm Is Our Business, Fantasy 8712, 1960"). */
const LABEL_SUFFIX = new RegExp(`,\\s*(?:${LABEL})(?![\\w’'])[^()]*(?:\\([^()]*\\)[^()]*)*$`);
/** Notes on a 78: "(78), coupled with …", "Columbia (78), 1942", "(12-inch 78, flip side …)". */
const IS_78 = /\((?:\d+-inch )?78\b|\bthen \S+ \d+ \(78/;
/** A date: "1947", "1995-10", "April 1959", "29 June 1938", "c. 1950", "1998 CD", "issued 2017". */
const DATE = /^(?:(?:issued|released|recorded|c\.)\s+)?(?:\d{1,2}\s+)?(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+)?(?:\d{1,2},?\s+)?(?:19|20)\d\d(?:[-–/]\d+)*(?:\s+(?:CD|LP))?$/i;

const YEAR = /\b(?:19|20)\d\d\b/g;

/** One comma piece of a parenthetical that isn't a title: a year or date, a format, a label, a note. */
function isMeta(piece: string): boolean {
  const p = piece.trim();
  return (
    p === '' ||
    DATE.test(p) ||
    /^(?:LP|CD|EP|78|45|single|live|reissue|first issue|expanded edition|complete|mono|stereo|bonus track|transcription|\d+-inch.*)$/i.test(p) ||
    // Lowercase notes: "live at the Pershing Lounge", "issue not found".
    /^\p{Ll}/u.test(p) ||
    // A label this file doesn't know, with its catalog number: "Tru-Sound TRU 15009".
    (/^(?:\S+\s+){1,3}[A-Z]{0,5}-?\d{3,}[\w-]*$/.test(p) && !/\s(?:19|20)\d\d$/.test(p)) ||
    /^(?:LP|78|45|CD)\b(?!:)/i.test(p) ||
    /^(?:disc|vol\.?|side|track|this track|later|coupled|first issued|issued|released)\b/i.test(p) ||
    // "issued later", and a 78 from any label: "Guild 78".
    /^\S+(?:\s\S+)? 78$/.test(p) ||
    LABEL_ONLY.test(p)
  );
}

const pieces = (inner: string) => inner.split(/\s*[,;]\s*/);

export interface Release {
  /** The album's title, or null when the release names no album (a 78, or a label and catalog number). */
  title: string | null;
  /** A year the release string names, used to tell same-titled albums apart. */
  year?: number;
}

/** Reads an album title out of an `originalRelease` string. */
export function parseRelease(raw: string): Release {
  const years = raw.match(YEAR);
  const year = years ? Number(years[years.length - 1]) : undefined;
  // "Kapp single (1964-01); Hello, Dolly! (Kapp, 1964)": the first piece that names an album.
  for (const part of raw.split(/;\s+(?![^()]*\))/)) {
    const title = parseTitle(part);
    if (title) return { title, year };
  }
  return { title: null, year };
}

function parseTitle(raw: string): string | null {
  if (IS_78.test(raw)) return null;
  let s = raw
    .trim()
    .replace(/^.*\bissued on\s+/i, '')
    .replace(/,\s*(?:released|issued|reissued|recorded)\b[^()]*$/i, '');
  // Take off trailing years (", 1947") and parentheticals that hold only label, format and date.
  for (let prev = ''; prev !== s; ) {
    prev = s;
    const comma = /,\s*([^,]*)$/.exec(s);
    if (comma && DATE.test(comma[1].trim())) s = s.slice(0, comma.index).trim();
    const m = /\s*\(([^()]*)\)$/.exec(s);
    if (m && (pieces(m[1]).every(isMeta) || /^(?:disc|side|CD)\s*\d/i.test(m[1]))) s = s.slice(0, m.index).trim();
  }
  // "Columbia (Concert by the Sea, 1956)": the title is inside the label's parentheses.
  const inParens = /^([^()]+?)\s*\(([^()]*)\)$/.exec(s);
  if (inParens && LABEL_ONLY.test(inParens[1])) {
    // A parenthetical with no title in it was taken off above, so one piece is the title.
    return clean(pieces(inParens[2].replace(/^(?:LP|CD):\s*/i, '')).find((p) => !isMeta(p))!);
  }
  // "CTI 6039, Skylark", "Verve, Alone".
  const comma = /^([^,]+),\s*(.+)$/.exec(s);
  if (comma && LABEL_ONLY.test(comma[1])) s = pieces(comma[2]).every(isMeta) ? '' : comma[2];
  else if (!/\(/.test(s) && pieces(s).every(isMeta)) s = '';
  const unsuffixed = s.replace(LABEL_SUFFIX, '');
  if (unsuffixed && !isMeta(unsuffixed)) s = unsuffixed;
  // "Prestige PRLP 7191 The Tenor Scene".
  if (!s || isMeta(s)) return null;
  s = s.replace(LABEL_PREFIX, '');
  return clean(s);
}

const clean = (s: string) => s.replace(/^["“](.*)["”]$/, '$1').replace(/\s+/g, ' ').trim();

export interface Album {
  key: string;
  /** The recordings' `albumId`, when they have one. */
  id?: string;
  /** The most common spelling of the title. */
  title: string;
  /** Billed artists, most recordings first. */
  artists: string[];
  /** The release strings as the catalog writes them. */
  releases: string[];
  /** Venues and studios, most recordings first. */
  locations: string[];
  /** Recordings, oldest first. */
  items: SongRecording[];
  songs: number;
  first: string;
  last: string;
}

export interface Albums {
  albums: Album[];
  /** Recordings whose release names no album (a single, or a label and number). */
  noTitle: number;
  /** Recordings with no release at all. */
  noRelease: number;
}

const byCount = (m: Map<string, number>) => [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([k]) => k);
const count = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);

/** Groups recordings into albums, by `albumId` or else by the title of their release. `titles` names the albums with an id. */
export function buildAlbums(items: SongRecording[], titles: ReadonlyMap<string, string> = new Map()): Albums {
  let noTitle = 0;
  let noRelease = 0;
  const byTitle = new Map<string, { item: SongRecording; title: string; year?: number; artists: Set<string> }[]>();
  for (const item of items) {
    const raw = item.recording.originalRelease;
    const id = item.recording.albumId;
    if (!raw && !id) {
      noRelease++;
      continue;
    }
    const { title, year }: Release = raw ? parseRelease(raw) : { title: null };
    // An albumId starts with "=" here so it can't equal a title.
    const key = id ? `=${id}` : title && normalize(title);
    if (!key) {
      noTitle++;
      continue;
    }
    const list = byTitle.get(key) ?? [];
    list.push({ item, title: (id && titles.get(id)) ?? title ?? raw ?? id!, year, artists: new Set(billedNames(item.recording.performer).map(normalize)) });
    byTitle.set(key, list);
  }

  const albums: Album[] = [];
  for (const [key, list] of byTitle) {
    // Same albumId: one album. Same title: one when recordings share an artist or a release year.
    const parent = list.map((_, i) => i);
    const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i];
        const b = list[j];
        if (a.item.recording.albumId || (a.year !== undefined && a.year === b.year) || [...a.artists].some((n) => b.artists.has(n))) parent[find(j)] = find(i);
      }
    }
    const groups = new Map<number, typeof list>();
    list.forEach((e, i) => groups.set(find(i), [...(groups.get(find(i)) ?? []), e]));
    let n = 0;
    for (const group of groups.values()) {
      const names = new Map<string, number>();
      const artists = new Map<string, number>();
      const releases = new Map<string, number>();
      const locations = new Map<string, number>();
      for (const { item, title } of group) {
        count(names, title);
        for (const a of billedNames(item.recording.performer)) count(artists, a);
        if (item.recording.originalRelease) count(releases, item.recording.originalRelease);
        if (item.recording.location) count(locations, item.recording.location);
      }
      const sorted = group.map((e) => e.item).sort((a, b) => a.recording.recorded.localeCompare(b.recording.recorded));
      albums.push({
        key: groups.size > 1 ? `${key}#${++n}` : key,
        ...(sorted[0].recording.albumId ? { id: sorted[0].recording.albumId } : {}),
        title: byCount(names)[0],
        artists: byCount(artists),
        releases: byCount(releases),
        locations: byCount(locations),
        items: sorted,
        songs: new Set(sorted.map((i) => i.song.id)).size,
        first: sorted[0].recording.recorded,
        last: sorted[sorted.length - 1].recording.recorded,
      });
    }
  }
  return { albums, noTitle, noRelease };
}
