// Turns the free-text `performer` and `personnel` fields of the catalog into per-artist credits, so the admin
// dashboard can answer "how many songs of Count Basie do we support?".
//
// A performer string such as "Ella Fitzgerald with Count Basie and His Orchestra" credits two artists (Ella
// Fitzgerald and Count Basie). Band names are reduced to their leader ("Art Blakey’s Jazz Messengers",
// "Art Blakey & the Jazz Messengers" and "Art Blakey Quintet" all become Art Blakey), so spelling variants of
// one artist land in one group.
//
// Credits come in two kinds:
// - billed: named in the performer string outside parentheses.
// - featured: named in the performer string's parentheses ("Artie Shaw and His Orchestra (Billie Holiday,
//   vocal)") or in the recording's `personnel` list.

import { songs, type Recording, type Song } from '../src/catalog.ts';
import { inScope } from './scope.ts';

export type CreditKind = 'billed' | 'featured';

/** Which credits count: only billed ones, or featured ones too. */
export type Mode = 'billed' | 'all';

export interface Credit {
  song: Song;
  recording: Recording;
  kind: CreditKind;
}

export interface Artist {
  key: string;
  /** The most common spelling of the name across the catalog. */
  name: string;
  credits: Credit[];
}

/** Lowercase, accent-free, punctuation-free form used to match names and search queries. */
export function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'`.“”"]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

// Words that may appear inside a name without being capitalized ("Agostinho dos Santos", "Jan van der Berg").
const PARTICLES = new Set(['de', 'da', 'das', 'do', 'dos', 'di', 'del', 'della', 'van', 'von', 'der', 'den', 'la', 'le', 'du', 'y', 'e', 'st']);

// Ensemble words that follow a leader's name ("Benny Goodman Quartet" → Benny Goodman).
const ENSEMBLE_SUFFIX =
  /\s+(?:trio|quartet|quartette|quintet|sextet|septet|octet|nonet|tentet|saxtet|orchestra|big band|band|all[- ]?stars|ensemble|group|combo|unit|singers|swing quartet|kansas city seven|kansas city six)$/i;

// Words that show a parenthetical names people ("(Helen Ward, vocal)", "(Toots Camarata conducting)").
const ROLE_WORD =
  /\b(?:vocals?|sings?|piano|guitar|trumpet|trombone|sax(?:ophone)?|alto|tenor|baritone|soprano|clarinet|bass|drums|vibraphone|vibes|xylophone|organ|violin|cornet|congas|flute|harmonica|arrang\w*|conduct\w*|direct\w*|orchestra|with|by|featuring)\b/i;

/**
 * Keeps the leading run of capitalized words: "Toots Camarata conducting" → "Toots Camarata",
 * "Benny Goodman jam session" → "Benny Goodman". Returns '' when the text doesn't start with a name.
 */
function leadingName(text: string): string {
  const words = text.trim().split(/\s+/);
  const out: string[] = [];
  for (const w of words) {
    const bare = w.replace(/^[“"(]+|[”",)]+$/g, '');
    if (!bare) break;
    if (/^\p{Lu}/u.test(bare) || /^\d/.test(bare) || (out.length > 0 && PARTICLES.has(bare.toLowerCase()))) out.push(w);
    else break;
  }
  while (out.length && PARTICLES.has(out[out.length - 1].toLowerCase())) out.pop();
  return out.join(' ');
}

/**
 * Possessive band names become their leader: "Art Blakey’s Jazz Messengers" → "Art Blakey". A one-word
 * owner is kept as a band name ("McKinney’s Cotton Pickers").
 */
function stripPossessive(s: string): string {
  const m = /^(.+?)[’']s\s+.*$/u.exec(s);
  return m && /\s/.test(m[1].trim()) ? m[1] : s;
}

// Groups whose names would otherwise be split into their members.
const GROUP_NAMES = ['Lambert, Hendricks & Ross', 'Lambert, Hendricks & Bavan'];

// Pieces that are accompaniment, not an artist ("Charlie Parker with Strings").
const NOT_A_NAME = new Set(['strings', 'orchestra', 'choir', 'chorus', 'rhythm section', 'eleven']);

/** Reduces one name-ish piece to an artist name, or '' if nothing usable is left. */
function cleanName(piece: string): string {
  // A group's name is whole as it is; the steps below would cut "Lambert, Hendricks & Ross" at the "&".
  if (GROUP_NAMES.includes(piece.trim())) return piece.trim();
  let s = piece.trim().replace(/^[–-]\s*/, '');
  // Leading lowercase words: "with ", "vocal by ", "sextet with ".
  s = s.replace(/^(?:[a-z][\w/:-]*\s+)+/u, '');
  s = s.replace(/^the\s+/i, '');
  s = stripPossessive(s);
  s = leadingName(s);
  for (let prev = ''; prev !== s; ) {
    prev = s;
    s = s.replace(ENSEMBLE_SUFFIX, '').trim();
  }
  s = s.replace(/[,;:]+$/, '').trim();
  return NOT_A_NAME.has(normalize(s)) ? '' : s;
}

/**
 * Splits a list of names on "and", "&", "+", commas, slashes and joining dashes ("Clifford Brown–Max Roach").
 * A lone first name before a full name shares its surname: "Ellis and Branford Marsalis" → Ellis Marsalis.
 */
function splitNames(text: string): string[] {
  for (const g of GROUP_NAMES) if (text.includes(g)) return [g, ...splitNames(text.replace(g, ''))];
  const parts = text.split(/\s*,\s*|\s+(?:and|&|\+)\s+|\s*\/\s*|(?<=\p{Ll})–(?=\p{Lu})/iu).filter((p) => p.trim());
  const last = parts.at(-1)?.trim().split(/\s+/) ?? [];
  if (last.length === 2 && /^\p{Lu}/u.test(last[1])) {
    for (let i = 0; i < parts.length - 1; i++) {
      if (/^\p{Lu}[\p{Ll}]+$/u.test(parts[i].trim())) parts[i] = `${parts[i].trim()} ${last[1]}`;
    }
  }
  return parts;
}

/** Artists billed in a performer string, ignoring its parentheses. */
export function billedNames(performer: string): string[] {
  const text = performer
    .replace(/\([^)]*\)/g, ' ')
    .replace(/,?\s+as\s+.*$/i, '') // "Ben Selvin as the Broadway Nitelites", "…, as “C Blues”"
    .replace(/\s+/g, ' ')
    .trim();
  const names: string[] = [];
  for (let seg of text.split(/,?\s+(?:with|featuring|feat\.)\s+|\s*;\s*/i)) {
    seg = stripPossessive(seg);
    // "Count Basie and His Orchestra", "Art Blakey and the Jazz Messengers" → the leader.
    seg = seg.replace(/\s+(?:and|&)\s+(?:his|her|their|the)\b.*$/i, '');
    for (const piece of splitNames(seg)) {
      const name = cleanName(piece);
      if (name) names.push(name);
    }
  }
  return names;
}

/**
 * People named inside parentheses or a personnel list. A piece is kept when its text carries a role
 * ("vocal", "piano", "with", "conducting"…) and the name has at least two words, or when the name is
 * also billed somewhere in the catalog; that drops label and album notes such as "(Commodore)".
 */
function featuredNames(text: string, known: Set<string>): string[] {
  const names: string[] = [];
  for (const part of text.split(/\s*;\s*/)) {
    const hasRole = ROLE_WORD.test(part);
    const seg = part.replace(/\s+(?:and|&)\s+(?:his|her|their)\b.*$/i, '');
    for (const piece of splitNames(seg)) {
      const name = cleanName(piece);
      if (!name) continue;
      const key = normalize(name);
      if (known.has(key) || (hasRole && name.split(/\s+/).length >= 2)) names.push(name);
    }
  }
  return names;
}

function parentheticals(performer: string): string[] {
  return [...performer.matchAll(/\(([^)]*)\)/g)].map((m) => m[1]);
}

/** Every artist credited on a playable recording, most songs first. */
export function buildArtists(catalog: Song[] = songs): Artist[] {
  const playable = catalog.flatMap((song) => song.recordings.filter(inScope).map((recording) => ({ song, recording })));

  const known = new Set<string>();
  for (const { recording } of playable) for (const n of billedNames(recording.performer)) known.add(normalize(n));

  const byKey = new Map<string, { spellings: Map<string, number>; credits: Credit[] }>();
  for (const { song, recording } of playable) {
    const kinds = new Map<string, { name: string; kind: CreditKind }>();
    for (const name of billedNames(recording.performer)) kinds.set(normalize(name), { name, kind: 'billed' });
    const featuredText = [...parentheticals(recording.performer), recording.personnel ?? ''];
    for (const text of featuredText) {
      for (const name of featuredNames(text, known)) {
        const key = normalize(name);
        if (!kinds.has(key)) kinds.set(key, { name, kind: 'featured' });
      }
    }
    for (const [key, { name, kind }] of kinds) {
      if (!key) continue;
      const a = byKey.get(key) ?? { spellings: new Map<string, number>(), credits: [] as Credit[] };
      a.spellings.set(name, (a.spellings.get(name) ?? 0) + 1);
      a.credits.push({ song, recording, kind });
      byKey.set(key, a);
    }
  }

  return [...byKey].map(([key, a]) => ({
    key,
    name: [...a.spellings].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]))[0][0],
    credits: a.credits,
  }));
}

export interface Tally {
  songs: number;
  recordings: number;
}

export function tally(credits: Credit[]): Tally {
  return { songs: new Set(credits.map((c) => c.song.id)).size, recordings: new Set(credits.map((c) => c.recording.id)).size };
}

/** Whether every word of the (normalized) query appears in the text, as a word prefix. */
export function matchesQuery(text: string, query: string): boolean {
  if (!query) return true;
  const hay = ` ${normalize(text)}`;
  return query.split(' ').every((w) => hay.includes(` ${w}`));
}

/**
 * Everything matching the search, counted once per recording: `artistCredits` (the credits of every artist whose
 * name matches), plus any recording whose credit text mentions the query (in case a name wasn't recognised as an
 * artist). `mode` decides whether the text includes the parentheses and the personnel list.
 */
export function matchedCredits(q: string, artistCredits: Credit[], mode: Mode): Credit[] {
  const byRecording = new Map<string, Credit>();
  for (const c of artistCredits) if (!byRecording.has(c.recording.id) || c.kind === 'billed') byRecording.set(c.recording.id, c);
  for (const song of songs) {
    for (const recording of song.recordings) {
      if (!inScope(recording) || byRecording.has(recording.id)) continue;
      const text = mode === 'billed' ? recording.performer.replace(/\([^)]*\)/g, '') : `${recording.performer} ${recording.personnel ?? ''}`;
      if (matchesQuery(text, q)) byRecording.set(recording.id, { song, recording, kind: 'billed' });
    }
  }
  return [...byRecording.values()];
}
