// Finds the Spotify album behind each explore-page album and records it in src/data/album-links.json.
//
//   npm run albums:links -- 200     look up at most 200 more albums (default 200), biggest first
//   npm run albums:build            then put the new links into albums.json
//
// It takes one request per album (the album of the album's first track), through the shared throttle: at the
// default pace and daily cap the whole list takes several days. Progress is saved after every album, so it can
// be stopped at any time and carries on where it left off. The explore page only suggests albums that have a link.
//
// Many catalog tracks are on a reissue or a compilation on Spotify. When its title doesn't match ours it's saved as
// `on`, and the page says "On Spotify it's part of …".

import { readFileSync, writeFileSync } from 'node:fs';
import { clientCredentials, spotifyGet } from './spotify-throttle.mjs';

const { SPOTIFY_CLIENT_ID: clientId, SPOTIFY_CLIENT_SECRET: secret } = process.env;
if (!clientId || !secret) {
  console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env first.');
  process.exit(1);
}

const file = (name) => new URL(`../src/data/${name}`, import.meta.url);
const albums = JSON.parse(readFileSync(file('albums.json'), 'utf8'));
let links = {};
try {
  links = JSON.parse(readFileSync(file('album-links.json'), 'utf8'));
} catch {
  /* first run */
}

const words = (s) =>
  s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/&/g, ' and ').replace(/['’‘]/g, '').replace(/\bvolume\b/g, 'vol').match(/[\p{L}\p{N}]+/gu) ?? [];
/**
 * One title contains the other, word for word: "Kind of Blue" in "Kind Of Blue (Legacy Edition)", or Spotify's shorter
 * "Last of the Whorehouse Piano" in ours. A shorter Spotify title needs three words, so "Blues" alone proves nothing.
 */
const sameAlbum = (ours, theirs) => {
  const [a, b] = [words(ours), words(theirs)];
  const within = (x, y) => x.length > 0 && ` ${y.join(' ')} `.includes(` ${x.join(' ')} `);
  return within(a, b) || (b.length >= 3 && within(b, a));
};

const max = Number(process.argv[2] ?? 200);
const market = process.env.SPOTIFY_MARKET || 'PL';
const token = clientCredentials(clientId, secret);
const todo = albums.filter((a) => !(a.id in links)).sort((a, b) => b.tunes.length - a.tunes.length).slice(0, max);
let found = 0;
for (const a of todo) {
  const t = await spotifyGet(`/tracks/${a.spotifyTrackId}?market=${market}`, token);
  if (t.err) {
    console.log(`ERR ${t.err} | ${a.title}`);
    continue;
  }
  const ok = sameAlbum(a.title, t.album.name);
  // Read again: another tool may have added links since the last request.
  links = JSON.parse(readFileSync(file('album-links.json'), 'utf8'));
  links[a.id] = ok ? { album: t.album.id } : { album: t.album.id, on: t.album.name };
  if (ok) found++;
  const sorted = Object.fromEntries(Object.entries(links).sort(([x], [y]) => (x < y ? -1 : 1)));
  writeFileSync(file('album-links.json'), `{\n${Object.entries(sorted).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
  console.log(`${ok ? 'OK ' : 'no '} ${a.title} | ${t.album.name}`);
}
console.log(`Looked up ${todo.length}, ${found} under the same title. ${albums.filter((a) => !(a.id in links)).length} albums left.`);
