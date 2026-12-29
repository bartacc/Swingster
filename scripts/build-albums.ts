// Builds src/data/albums.json, the album list behind the explore page (/explore/), from the catalog.
//
//   npm run albums:build                 rebuild albums.json
//   npm run albums:build -- --missing   list releases that read like an album but whose recordings have no albumId
//
// It joins three things:
//  - the catalog's playable recordings, grouped by their `albumId`;
//  - src/data/album-tags.txt: each album's id, title, moods, occasions, sound and voice, decided by judgement
//    (research/album-moods.md has the rules);
//  - src/data/album-links.json: Spotify album ids found so far by `npm run albums:links`.
//
// Whether an album suits dancing isn't in the tags file: it follows from the recordings' `danceable`.

import { readFileSync, writeFileSync } from 'node:fs';
import { isPlayable, songs } from '../src/catalog.ts';
import { buildAlbums, type Album } from '../admin/albums-data.ts';
import { albumId, parseTags, toExploreAlbums } from './album-tags.ts';

const data = (name: string) => new URL(`../src/data/${name}`, import.meta.url);
const read = (name: string, fallback: string) => {
  try {
    return readFileSync(data(name), 'utf8');
  } catch {
    return fallback;
  }
};

const source: Album[] = buildAlbums(
  songs.flatMap((song) => song.recordings.filter(isPlayable).map((recording) => ({ song, recording }))),
).albums;
const tags = parseTags(read('album-tags.txt', ''));
const { albums, unassigned, problems } = toExploreAlbums(source, tags, JSON.parse(read('album-links.json', '{}')));

if (process.argv.includes('--missing')) {
  const uniq = (xs: (string | undefined)[]) => [...new Set(xs.filter((x): x is string => Boolean(x)))];
  for (const a of unassigned) {
    const rs = a.items.map((i) => i.recording);
    const flags = (rs.filter((r) => r.danceable).length * 2 >= rs.length ? 'dance ' : '') + (rs.some((r) => r.live) ? 'live' : '');
    console.log(
      [albumId(a), a.title, a.artists.slice(0, 3).join(', '), a.first.slice(0, 4), uniq(rs.map((r) => r.genre)).slice(0, 2).join('/'), uniq(rs.map((r) => r.style)).slice(0, 2).join('; ').slice(0, 90), flags.trim(), a.items.map((i) => i.recording.id).join(' ')].join(' | '),
    );
  }
} else {
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  // One album per line keeps diffs readable.
  writeFileSync(data('albums.json'), `[\n${albums.map((a) => JSON.stringify(a)).join(',\n')}\n]\n`);
  console.log(`${albums.length} albums written, ${albums.filter((a) => a.spotifyAlbumId).length} with an exact Spotify album link.`);
  if (unassigned.length) console.log(`${unassigned.length} releases without an albumId: npm run albums:build -- --missing`);
}
