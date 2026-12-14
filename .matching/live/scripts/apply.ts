// Writes recordings from ../matched.jsonl (or a file given as arg) into src/data/songs-*.ts, skipping any already there.
// Genre = the artist's most common genre in the catalog; style "<genre> (live)". Every entry is live: true.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { songs, stem } from './titlematch.ts';
const here = (f: string) => new URL(`../${f}`, import.meta.url);
const DATA = new URL('../../../src/data/', import.meta.url);
const file = process.argv[2] ? new URL(process.argv[2], `file://${process.cwd()}/`) : here('matched.jsonl');
const ids = new Set(songs.flatMap((s) => s.recordings.map((r) => r.id)));
const spotify = new Set(songs.flatMap((s) => s.recordings.map((r) => r.spotifyId)));
const genres = new Map<string, Map<string, number>>();
for (const s of songs) for (const r of s.recordings) { const k = stem(r.performer); const m = genres.get(k) ?? new Map(); m.set(r.genre, (m.get(r.genre) ?? 0) + 1); genres.set(k, m); }
const genreOf = (artist: string) => [...(genres.get(stem(artist)) ?? new Map([['Mainstream jazz', 1]]))].sort((a, b) => b[1] - a[1])[0][0];
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
// ../rejects.txt: "<key> # reason" lines for matches reviewed and turned down; they are never written again.
const rejects = new Set(existsSync(new URL('../rejects.txt', import.meta.url)) ? readFileSync(new URL('../rejects.txt', import.meta.url), 'utf8').split('\n').map((l) => l.split('#')[0].trim()).filter(Boolean) : []);
// A tune keeps one recording per live performance: same tune and same full date means the same concert on another release.
const liveDates = new Set(songs.flatMap((s) => s.recordings.filter((r) => r.live && /^\d{4}-\d\d-\d\d/.test(String(r.recorded))).map((r) => `${s.id}|${String(r.recorded).slice(0, 10)}`)));
const bySong = new Map<string, string[]>();
let added = 0;
for (const l of readFileSync(file, 'utf8').trim().split('\n').filter(Boolean)) {
  const m = JSON.parse(l);
  if (spotify.has(m.spotifyId) || rejects.has(m.key)) continue;
  if (/^\d{4}-\d\d-\d\d/.test(m.date)) { const k = `${m.song}|${m.date.slice(0, 10)}`; if (liveDates.has(k)) continue; liveDates.add(k); }
  let id = `${m.song}--${slug(m.artist)}-live-${m.date.slice(0, 4)}`;
  for (let i = 2; ids.has(id); i++) id = `${m.song}--${slug(m.artist)}-live-${m.date.slice(0, 4)}-${i}`;
  ids.add(id); spotify.add(m.spotifyId);
  const genre = m.genre ?? genreOf(m.artist);
  const sources = [m.mbid ? `https://musicbrainz.org/recording/${m.mbid}` : '', m.wiki || '', ...(m.sources ?? [])].filter(Boolean);
  const how = m.how?.startsWith('wiki') ? 'Concert date from the album’s Wikipedia article' : 'Concert date from MusicBrainz (crowd-edited)';
  const lines = [
    `      {`,
    `        id: ${q(id)},`,
    `        spotifyId: ${q(m.spotifyId)},`,
    `        performer: ${q(m.performer ?? m.artist)},`,
    ...(m.personnel ? [`        personnel: ${q(m.personnel)},`] : []),
    `        recorded: ${q(m.date)},`,
    ...(m.venue ? [`        location: ${q(m.venue)},`] : []),
    ...(m.release ? [`        originalRelease: ${q(m.release)},`] : []),
    `        genre: ${q(genre)},`,
    `        style: ${q(m.style ?? `${genre} (live)`)},`,
    `        live: true,`,
    `        note: ${q(m.note ?? `${how}; Spotify: ${m.album}, ${m.len}.`)},`,
    `        sources: [${sources.map(q).join(', ')}],`,
    `      },`,
  ];
  bySong.set(m.song, [...(bySong.get(m.song) ?? []), ...lines]);
  added++;
}
for (const f of readdirSync(DATA).filter((f) => /^songs-\d+-\d+\.ts$/.test(f))) {
  const path = new URL(f, DATA); const src = readFileSync(path, 'utf8').split('\n'); let changed = false;
  for (const [song, lines] of bySong) {
    const at = src.findIndex((l) => l === `    id: ${q(song)},`);
    if (at < 0) continue;
    const open = src.findIndex((l, i) => i > at && /^    recordings: \[/.test(l));
    let close = -1;
    for (let i = open + 1; i < src.length; i++) if (/^    \],?$/.test(src[i])) { close = i; break; }
    if (open < 0 || close < 0) { console.error('cannot place', song); continue; }
    if (/\[\],?(\s*\/\/.*)?$/.test(src[open])) { src[open] = "    recordings: ["; src.splice(open + 1, 0, ...lines, '    ],'); }
    else src.splice(close, 0, ...lines);
    bySong.delete(song); changed = true;
  }
  if (changed) writeFileSync(path, src.join('\n'));
}
if (bySong.size) console.error('songs not found:', [...bySong.keys()]);
console.log('added', added);
