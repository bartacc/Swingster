// Lists every track of an album, for matching whole live albums: two requests per album instead of one per track.
//
//   npm run tracks:album < albums.txt
//
// Each input line: key | album title | artist | earliest plausible year (optional)
// or:              key | spotify:album:<id>
// Prints the best-scored albums found, then every track of the first one:
//   spotifyId | track name | artists | length
// Lines starting with # are ignored. Every track listed is cached, so tracks:verify costs nothing for them.

import { readFileSync } from 'node:fs';
import { cacheAlbumTracks, clientCredentials, spotifyGet } from './spotify-throttle.mjs';

const id = process.env.SPOTIFY_SEARCH_CLIENT_ID || process.env.SPOTIFY_CLIENT_ID;
const secret = process.env.SPOTIFY_SEARCH_CLIENT_SECRET || process.env.SPOTIFY_CLIENT_SECRET;
const market = process.env.SPOTIFY_MARKET || 'PL';
if (!id || !secret) {
  console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env first.');
  process.exit(1);
}
const token = clientCredentials(id, secret);
const api = (path) => spotifyGet(path, token);
const norm = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const len = (ms) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;

const lines = readFileSync(0, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
for (const line of lines) {
  const [key, title, artist = '', year = ''] = line.split('|').map((s) => s.trim());
  let albumId = title.match(/^spotify:album:(\w+)$/)?.[1];
  console.log(`\n## ${key}  [${title} / ${artist} / ${year}]`);
  if (!albumId) {
    const j = await api(`/search?type=album&limit=10&market=${market}&q=${encodeURIComponent(`album:${title} artist:${artist}`)}`);
    if (j.err) {
      console.log('ERR', j.err);
      continue;
    }
    const tw = norm(title).split(' ').filter((w) => w.length > 2);
    const aw = norm(artist).split(' ').filter((w) => w.length > 2);
    const score = (a) => {
      const n = norm(a.name), ar = norm(a.artists.map((x) => x.name).join(' '));
      let s = tw.filter((w) => n.includes(w)).length / Math.max(1, tw.length) * 6;
      if (aw.some((w) => ar.includes(w))) s += 3;
      if (/best of|greatest hits|collection|essential|anthology/.test(n) && !/greatest jazz concert/.test(norm(title))) s -= 2;
      if (year && Number(a.release_date.slice(0, 4)) < Number(year)) s -= 5;
      return Math.round(s * 10) / 10;
    };
    const albums = (j.albums?.items ?? []).filter(Boolean).sort((x, y) => score(y) - score(x));
    for (const a of albums.slice(0, 5))
      console.log(`  album ${score(a)} ${a.id} | ${a.name} | ${a.artists.map((x) => x.name).slice(0, 3).join(', ')} | ${a.release_date} | ${a.total_tracks} tracks`);
    albumId = albums[0]?.id;
    if (!albumId) continue;
  }
  const album = await api(`/albums/${albumId}?market=${market}`);
  if (album.err) {
    console.log('ERR', album.err);
    continue;
  }
  const tracks = [...album.tracks.items];
  for (let next = album.tracks.next; next; ) {
    const page = await api(next.replace('https://api.spotify.com/v1', ''));
    if (page.err) break;
    cacheAlbumTracks(album, page.items);
    tracks.push(...page.items);
    next = page.next;
  }
  console.log(`  TRACKS of ${album.id} | ${album.name} (${album.release_date}) | ${album.label ?? ''}`);
  for (const t of tracks)
    console.log(
      `  ${t.id} | ${t.disc_number}-${t.track_number} ${t.name} | ${t.artists.map((a) => a.name).slice(0, 3).join(', ')} | ${len(t.duration_ms)}${t.is_playable === false ? ' | NOT PLAYABLE in ' + market : ''}`,
    );
}
