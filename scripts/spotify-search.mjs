// Spotify track search helper for researching catalog entries (client-credentials flow).
//
//   npm run tracks:search < queries.txt
//
// Each input line: key | title | artist | album hint (optional) | earliest plausible year (optional)
// Prints the top candidates per line, scored by title/artist/album match:
//   score  spotifyId | track name | artists | album (Spotify release date — a REISSUE date, not the recording date) | length
// Lines starting with # are ignored. Availability is checked for SPOTIFY_MARKET (default PL).

import { readFileSync } from 'node:fs';

// A separate app can be used for searching, so a search rate-limit ban doesn't affect playback or verification.
const id = process.env.SPOTIFY_SEARCH_CLIENT_ID || process.env.SPOTIFY_CLIENT_ID;
const secret = process.env.SPOTIFY_SEARCH_CLIENT_SECRET || process.env.SPOTIFY_CLIENT_SECRET;
// Minimum gap between API requests. Only ONE search process should run at a time.
const GAP_MS = Number(process.env.SPOTIFY_SEARCH_GAP_MS || 1200);
let last = 0;
const market = process.env.SPOTIFY_MARKET || 'PL';
if (!id || !secret) {
  console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env first.');
  process.exit(1);
}

const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
  },
  body: 'grant_type=client_credentials',
});
const token = (await tokenRes.json()).access_token;

// Several researchers may share this app's rate limit, so back off politely and give up on long bans.
async function api(path) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const wait0 = last + GAP_MS - Date.now();
    if (wait0 > 0) await new Promise((s) => setTimeout(s, wait0));
    last = Date.now();
    const r = await fetch('https://api.spotify.com/v1' + path, { headers: { Authorization: 'Bearer ' + token } });
    if (r.status === 429) {
      const wait = Number(r.headers.get('retry-after') || 2);
      if (wait > 120) {
        console.error(`RATE LIMITED: Spotify asked to wait ${wait}s. Stop and report this.`);
        process.exit(2);
      }
      await new Promise((s) => setTimeout(s, (wait + 1) * 1000));
      continue;
    }
    if (!r.ok) return { err: r.status + ' ' + (await r.text()) };
    return r.json();
  }
  return { err: 'too many retries' };
}

const norm = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const len = (ms) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;

const lines = readFileSync(0, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
for (const line of lines) {
  const [key, title, artist, album = '', year = ''] = line.split('|').map((s) => s.trim());
  // Two queries per line keeps request volume low.
  const queries = [`track:${title} artist:${artist}`, album ? `track:${title} album:${album}` : `${title} ${artist}`];
  const found = new Map();
  for (const q of queries) {
    const j = await api(`/search?type=track&limit=10&market=${market}&q=${encodeURIComponent(q)}`);
    if (j.err) {
      console.log('ERR', j.err);
      continue;
    }
    for (const t of j.tracks.items) found.set(t.id, t);
  }
  const tw = norm(title).split(' ').filter((w) => w.length > 2);
  const aw = norm(artist).split(' ').filter((w) => w.length > 2);
  const al = norm(album);
  const score = (t) => {
    let s = 0;
    const n = norm(t.name), a = norm(t.artists.map((x) => x.name).join(' ')), b = norm(t.album.name);
    if (tw.every((w) => n.includes(w))) s += 3;
    if (aw.some((w) => a.includes(w))) s += 3;
    if (al && b.includes(al)) s += 4;
    if (al && al.split(' ').filter((w) => w.length > 3).some((w) => b.includes(w))) s += 1;
    if (/live|alternate|take [2-9]|version|remix|edit\b/.test(n) && !/live/.test(al)) s -= 1;
    if (year && Number(t.album.release_date.slice(0, 4)) < Number(year)) s -= 5;
    return s;
  };
  const ranked = [...found.values()].sort((x, y) => score(y) - score(x)).slice(0, 6);
  console.log(`\n## ${key}  [${title} / ${artist} / ${album} / ${year}]`);
  for (const t of ranked)
    console.log(
      `  ${score(t)} ${t.id} | ${t.name} | ${t.artists.map((a) => a.name).slice(0, 3).join(', ')} | ${t.album.name} (${t.album.release_date}) | ${len(t.duration_ms)}`,
    );
}
