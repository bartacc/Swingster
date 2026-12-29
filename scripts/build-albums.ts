// Builds src/data/albums.json, the album list behind the explore page (/explore/), from the catalog.
//
//   npm run albums:build
//
// It joins three things:
//  - the catalog's playable recordings, grouped by their `albumId`;
//  - src/data/album-tags.txt: each album's id, title, moods, occasions, sound and voice, decided by judgement
//    (research/album-moods.md has the rules). Albums still waiting for moods, and singles, are left out;
//  - src/data/album-links.json: Spotify album ids found so far by `npm run albums:links`.
//
// Whether an album suits dancing isn't in the tags file: it follows from the recordings' `danceable`.

import { readFileSync, writeFileSync } from 'node:fs';
import { isPlayable, songs } from '../src/catalog.ts';
import { buildAlbums } from '../admin/albums-data.ts';
import { parseTags, toExploreAlbums } from './album-tags.ts';

const data = (name: string) => new URL(`../src/data/${name}`, import.meta.url);
const read = (name: string) => readFileSync(data(name), 'utf8');

const tags = parseTags(read('album-tags.txt'));
const source = buildAlbums(
  songs.flatMap((song) => song.recordings.filter(isPlayable).map((recording) => ({ song, recording }))),
  new Map([...tags].map(([id, t]) => [id, t.title])),
).albums;
const { albums, problems } = toExploreAlbums(source, tags, JSON.parse(read('album-links.json')));
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
// One album per line keeps diffs readable.
writeFileSync(data('albums.json'), `[\n${albums.map((a) => JSON.stringify(a)).join(',\n')}\n]\n`);
const pending = read('album-pending.txt').split('\n').filter(Boolean).length;
console.log(`${albums.length} albums written, ${albums.filter((a) => a.spotifyAlbumId).length} with a Spotify album link.`);
console.log(`${[...tags.values()].filter((t) => !t.tagged && t.kind !== 'single').length} albums wait for moods, ${pending} recordings for an albumId.`);
