// The parts of scripts/build-albums.ts that work without reading files, so tests can check albums.json is up to date.

import { normalize } from '../admin/credits.ts';
import type { Album } from '../admin/albums-data.ts';
import type { ExploreAlbum, Mood, Occasion, Sound, Vocals } from '../src/explore/match.ts';

const MOODS: Record<string, Mood> = { H: 'happy', M: 'mellow', R: 'romantic', B: 'blue', A: 'adventurous' };
const OCCASIONS: Record<string, Occasion> = { L: 'listening', G: 'background', N: 'late-night' };
const SOUNDS: Record<string, Sound> = { S: 'swing', C: 'classic', G: 'groovy', M: 'modern' };
const VOCALS: Record<string, Vocals> = { V: 'vocal', I: 'instrumental', X: 'mixed' };

export interface AlbumTags {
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
 * `id|-` says a release that looks like an album isn't one (a single, a radio transcription): null here.
 */
export function parseTags(text: string): Map<string, AlbumTags | null> {
  const tags = new Map<string, AlbumTags | null>();
  text.split('\n').forEach((line, i) => {
    if (!line.trim() || line.startsWith('#')) return;
    const [id, moods, occasions, sound, vocals, title] = line.split('|').map((s) => s.trim());
    const fail = (why: string): never => {
      throw new Error(`album-tags.txt line ${i + 1}: ${why}: ${line}`);
    };
    if (tags.has(id)) fail('duplicate id');
    if (moods === '-') return void tags.set(id, null);
    const letters = <T>(s: string | undefined, table: Record<string, T>, max: number): T[] => {
      const found = [...(s ?? '')].map((c) => table[c] ?? fail(`unknown letter "${c}"`));
      if (!found.length || found.length > max || new Set(found).size !== found.length) fail(`expected 1 to ${max} different letters in "${s}"`);
      return found;
    };
    if (!title) fail('no title');
    tags.set(id, {
      moods: letters(moods, MOODS, 3),
      occasions: letters(occasions, OCCASIONS, 3),
      sound: letters(sound, SOUNDS, 2),
      vocals: letters(vocals, VOCALS, 1)[0],
      title,
    });
  });
  return tags;
}

/** album-links.json: album id → its Spotify album. `on` is that album's title when it's a reissue or compilation with another name. */
export type Links = Record<string, { album: string; on?: string }>;

/** Joins the albums the catalog's recordings point to with their tags and links, and finds what doesn't add up. */
export function toExploreAlbums(
  source: Album[],
  tags: Map<string, AlbumTags | null>,
  links: Links,
): { albums: ExploreAlbum[]; unassigned: Album[]; problems: string[] } {
  // Releases that read like an album, but whose recordings have no albumId.
  const unassigned = source.filter((a) => !a.id && tags.get(albumId(a)) !== null);
  const used = source.filter((a): a is Album & { id: string } => a.id !== undefined);
  const ids = new Set(used.map((a) => a.id));
  const problems = [
    ...used.filter((a) => !tags.get(a.id)).map((a) => `albumId "${a.id}" isn't in album-tags.txt`),
    ...[...tags].filter(([id, t]) => t && !ids.has(id)).map(([id]) => `no recording has the albumId "${id}"`),
  ];
  const albums = used.flatMap(({ id, artists, items }): ExploreAlbum[] => {
    const t = tags.get(id);
    if (!t) return [];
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
  return { albums: albums.sort((a, b) => (a.id < b.id ? -1 : 1)), unassigned, problems };
}

function mostCommon(xs: string[]): string {
  const n = new Map<string, number>();
  for (const x of xs) n.set(x, (n.get(x) ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1])[0][0];
}
