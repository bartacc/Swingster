// The parts of scripts/build-albums.ts that work without reading files, so tests can check albums.json is up to date.

import { normalize } from '../admin/credits.ts';
import type { Album } from '../admin/albums-data.ts';
import type { Recording } from '../src/catalog.ts';
import type { ExploreAlbum, Mood, Occasion, Sound, Vocals } from '../src/explore/match.ts';

const MOODS: Record<string, Mood> = { H: 'happy', M: 'mellow', R: 'romantic', B: 'blue', A: 'adventurous' };
const OCCASIONS: Record<string, Occasion> = { L: 'listening', G: 'background', N: 'late-night' };
const SOUNDS: Record<string, Sound> = { S: 'swing', C: 'classic', G: 'groovy', M: 'modern' };
const VOCALS: Record<string, Vocals> = { V: 'vocal', I: 'instrumental', X: 'mixed' };

/** A compilation or single is where Spotify has recordings that first came out on a 78, or whose own album isn't known. */
export type Kind = 'album' | 'compilation' | 'single';

export interface AlbumTags {
  /** False until the album has been given moods ("?" in the file): it isn't suggested before that. */
  tagged: boolean;
  kind: Kind;
  moods: Mood[];
  occasions: Occasion[];
  sound: Sound[];
  vocals: Vocals;
  title: string;
}

/** The id to give a new album: from its title, first billed artist and first recording year. Once given, an id stays. */
export function albumId(a: Pick<Album, 'title' | 'artists' | 'first'>): string {
  const slug = (s: string) => normalize(s).normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
  return [slug(a.title).slice(0, 120), slug(a.artists[0] ?? 'unknown').slice(0, 30), a.first.slice(0, 4)].join('--');
}

/**
 * Reads album-tags.txt: `id|moods|occasions|sound|vocals|title`, letters as in the tables above.
 * `id|moods|occasions|sound|vocals|title|kind` when it isn't an ordinary album; `id|?||||title|kind` waits for its tags.
 */
export function parseTags(text: string): Map<string, AlbumTags> {
  const tags = new Map<string, AlbumTags>();
  text.split('\n').forEach((line, i) => {
    if (!line.trim() || line.startsWith('#')) return;
    const [id, moods, occasions, sound, vocals, title, kind = 'album'] = line.split('|').map((s) => s.trim());
    const fail = (why: string): never => {
      throw new Error(`album-tags.txt line ${i + 1}: ${why}: ${line}`);
    };
    if (tags.has(id)) fail('duplicate id');
    const letters = <T>(s: string | undefined, table: Record<string, T>, max: number): T[] => {
      const found = [...(s ?? '')].map((c) => table[c] ?? fail(`unknown letter "${c}"`));
      if (!found.length || found.length > max || new Set(found).size !== found.length) fail(`expected 1 to ${max} different letters in "${s}"`);
      return found;
    };
    if (!title) fail('no title');
    if (kind !== 'album' && kind !== 'compilation' && kind !== 'single') return fail(`unknown kind "${kind}"`);
    if (moods === '?') return void tags.set(id, { tagged: false, kind, moods: [], occasions: [], sound: [], vocals: 'mixed', title });
    tags.set(id, {
      tagged: true,
      kind,
      moods: letters(moods, MOODS, 3),
      occasions: letters(occasions, OCCASIONS, 3),
      sound: letters(sound, SOUNDS, 2),
      vocals: letters(vocals, VOCALS, 1)[0],
      title,
    });
  });
  return tags;
}

/** An album title without what a reissue adds: "Bluesville (Remastered 2009)", "Candy [RVG Edition]". */
export function cleanTitle(title: string): string {
  const extra = /\s*(?:[([][^()[\]]*\b(?:remaster(?:ed|s)?|edition|version|expanded|deluxe|reissue|mono|stereo|bonus tracks?|rvg|ojc)\b[^()[\]]*[)\]]|\s-\s(?:remaster(?:ed)?|expanded edition|deluxe edition)[^-]*)$/i;
  let t = title.trim();
  while (extra.test(t) && t.replace(extra, '').trim()) t = t.replace(extra, '').trim();
  return t;
}

/** The label and number of an LP or CD ("blue note blp 1556"), which every recording on it shares. Not for 78s and singles. */
export function releaseNumber(r: Pick<Recording, 'originalRelease' | 'recorded'>): string | null {
  const o = r.originalRelease;
  if (!o || Number(r.recorded.slice(0, 4)) < 1950 || /\b(?:78|45|single|7-inch|matrix)\b|45-\d|rpm/i.test(o)) return null;
  const m = /^([A-Za-z][^\d(,;/]*?)\s?-?((?:[A-Z]+[ -]?)?\d[\d-]{2,})\b/.exec(o);
  // "Clef, 1953" and "King 1958" give a year, not a number.
  return m && !/^(?:19|20)\d\d$/.test(m[2]) ? `${m[1]} ${m[2]}`.toLowerCase().replace(/[\s-]+/g, ' ') : null;
}

const COLLECTION = /\b(?:complete|best|greatest|hits|essential|collect(?:ion|ed|ors?)|anthology|masters?|jewels|classics?|years|chronolog\w*|sessions?|recordings|singles|(?:19|20)\d\d\s*[-–]\s*(?:(?:19|20)\d\d|\d\d))\b/i;

/** What Spotify's release is to a recording. It calls most reissue collections "album", so their title and date decide. */
export function releaseKind(r: Recording, song: string, title: string, released: string, spotifyType?: string): Kind {
  if (spotifyType === 'single') return 'single';
  const late = Number(released.slice(0, 4)) - Number(r.recorded.slice(0, 4)) > 3;
  if (!late) return title.toLowerCase() === song.toLowerCase() ? 'single' : 'album';
  // From an LP of the time: a late date is then just a reissue, unless the title says it's a collection.
  if (spotifyType !== 'compilation' && releaseNumber(r) && !COLLECTION.test(title)) return 'album';
  return 'compilation';
}

/** album-links.json: album id → its Spotify album. `on` is that album's title when it's a reissue or compilation with another name. */
export type Links = Record<string, { album: string; on?: string }>;

/** Joins the albums the catalog's recordings point to with their tags and links, and finds what doesn't add up. */
export function toExploreAlbums(
  source: Album[],
  tags: Map<string, AlbumTags>,
  links: Links,
): { albums: ExploreAlbum[]; problems: string[] } {
  const used = source.filter((a): a is Album & { id: string } => a.id !== undefined);
  const ids = new Set(used.map((a) => a.id));
  const problems = [
    ...used.filter((a) => !tags.get(a.id)).map((a) => `albumId "${a.id}" isn't in album-tags.txt`),
    ...[...tags].filter(([id]) => !ids.has(id)).map(([id]) => `no recording has the albumId "${id}"`),
  ];
  const albums = used.flatMap(({ id, artists, items }): ExploreAlbum[] => {
    const t = tags.get(id);
    // Singles are only there for recordings to point to: the page suggests albums and compilations.
    if (!t?.tagged || t.kind === 'single') return [];
    const rs = items.map((i) => i.recording);
    const years = rs.map((r) => Number(r.recorded.slice(0, 4)));
    const [from, to] = [Math.min(...years), Math.max(...years)];
    const link = links[id];
    return [{
      id,
      title: t.title,
      artist: artists.length > 3 ? `${artists.slice(0, 3).join(', ')} and others` : artists.join(', '),
      years: from === to ? String(from) : `${from}–${to}`,
      ...(rs.every((r) => r.dateIsRelease) ? { released: true as const } : {}),
      ...(t.kind === 'compilation' ? { compilation: true as const } : {}),
      genre: mostCommon(rs.map((r) => r.genre)),
      ...(rs.filter((r) => r.live).length * 2 > rs.length ? { live: true as const } : {}),
      tunes: [...new Set(items.map((i) => i.song.title))].slice(0, 4),
      spotifyTrackId: rs[0].spotifyId,
      ...(link ? { spotifyAlbumId: link.album } : {}),
      ...(link?.on ? { spotifyTitle: link.on } : {}),
      moods: t.moods,
      occasions: rs.filter((r) => r.danceable).length * 2 > rs.length ? [...t.occasions, 'dancing'] : t.occasions,
      vocals: t.vocals,
      sound: t.sound,
    }];
  });
  return { albums: albums.sort((a, b) => (a.id < b.id ? -1 : 1)), problems };
}

function mostCommon(xs: string[]): string {
  const n = new Map<string, number>();
  for (const x of xs) n.set(x, (n.get(x) ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1])[0][0];
}
