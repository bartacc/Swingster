// Finds the Spotify release behind the catalog's albums, and behind recordings that have no `albumId` yet.
//
//   npm run albums:links -- 200     at most 200 lookups (default 200)
//   npm run albums:assign           then give the recordings looked up their albumId
//   npm run albums:build            and put it all into albums.json
//
// Each lookup is one request, for a track, through the shared throttle; Spotify's answer names the track's album.
//  1. Albums without a link: the answer goes into src/data/album-links.json.
//  2. Recordings in src/data/album-pending.txt: the answer goes into src/data/album-lookups.json. Recordings
//     that share a label and number wait for the first one's answer, which may settle them all.
// Progress is saved after every lookup, so it can be stopped at any time and carries on where it left off.
//
// Many catalog tracks are on a reissue or a compilation on Spotify. When its title doesn't match the album's, it's
// saved as `on`, and the explore page says "On Spotify it's part of …".

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { isPlayable, songs } from '../src/catalog.ts';
import { parseTags, releaseKind, releaseNumber } from './album-tags.ts';
import { clientCredentials, spotifyGet } from './spotify-throttle.mjs';

const { SPOTIFY_CLIENT_ID: clientId, SPOTIFY_CLIENT_SECRET: secret } = process.env;
if (!clientId || !secret) {
  console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env first.');
  process.exit(1);
}

const file = (name) => new URL(`../src/data/${name}`, import.meta.url);
const json = (name) => (existsSync(file(name)) ? JSON.parse(readFileSync(file(name), 'utf8')) : {});
const save = (name, data) => {
  const lines = Object.entries(data)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`);
  writeFileSync(file(name), `{\n${lines.join(',\n')}\n}\n`);
};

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

const recordings = songs.flatMap((s) => s.recordings).filter(isPlayable);
const tags = parseTags(readFileSync(file('album-tags.txt'), 'utf8'));
const tracks = new Map();
for (const r of recordings) if (r.albumId) tracks.set(r.albumId, [...(tracks.get(r.albumId) ?? []), r.spotifyId]);

const jobs = [];
const links = json('album-links.json');
// Albums with the most recordings first.
for (const [id, ids] of [...tracks].sort((a, b) => b[1].length - a[1].length)) if (!links[id]) jobs.push({ album: id, track: ids[0] });
const lookups = json('album-lookups.json');
const done = new Set(Object.keys(lookups).map((id) => numberOf(recordings.find((r) => r.id === id))));
for (const { song, r } of songs.flatMap((s) => s.recordings.filter(isPlayable).map((r) => ({ song: s.title, r })))) {
  const number = numberOf(r);
  if (r.albumId || done.has(number)) continue;
  done.add(number);
  jobs.push({ recording: r, song, track: r.spotifyId });
}
/** What one lookup settles: every recording under the same number, else just this one. */
function numberOf(r) {
  return r && (releaseNumber(r) ?? r.id);
}

const max = Number(process.argv[2] ?? 200);
const market = process.env.SPOTIFY_MARKET || 'PL';
const token = clientCredentials(clientId, secret);
let failed = 0;
for (const job of jobs.slice(0, max)) {
  const t = await spotifyGet(`/tracks/${job.track}?market=${market}`, token);
  if (t.err) {
    failed++;
    console.log(`ERR ${t.err.slice(0, 80)} | ${job.album ?? job.recording.id}`);
    continue;
  }
  const { id, name, album_type, release_date } = t.album;
  if (job.album) {
    const title = tags.get(job.album).title;
    const now = json('album-links.json');
    now[job.album] = sameAlbum(title, name) ? { album: id } : { album: id, on: name };
    save('album-links.json', now);
    console.log(`${now[job.album].on ? 'on ' : 'OK '} ${title} | ${name}`);
  } else {
    const kind = releaseKind(job.recording, job.song, name, release_date, album_type);
    const now = json('album-lookups.json');
    now[job.recording.id] = { title: name, kind, date: release_date, spotify: id };
    save('album-lookups.json', now);
    console.log(`REC ${job.recording.id} | ${name}`);
  }
}
const n = Math.min(max, jobs.length);
console.log(`${n - failed} looked up, ${failed} failed, ${jobs.length - n + failed} lookups left.`);
