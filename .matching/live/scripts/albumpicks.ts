// Builds a picks jsonl for apply.ts from albummatch.ts output and ../album-meta.tsv.
//   npx tsx scripts/albumpicks.ts <matches.tsv> > <picks.jsonl>
// album-meta.tsv (tab-separated, # comments):
//   <key>  *        <date>  <venue>  <release>  <source url>          album default
//   <key>  <regex>  <date | STUDIO | SKIP>  <venue or ->              per-track override (regex on the track name, case-insensitive;
//                                                                     a regex starting with @ is matched against the disc-track position, e.g. @^2-)
// A default date of SKIP means: only tracks with an override are taken.
// Only MATCH rows are used; the first tune match is taken. One pick per tune per album (first track wins).
import { readFileSync } from 'node:fs';
const meta = readFileSync(new URL('../album-meta.tsv', import.meta.url), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.split('\t'));
const def = new Map(meta.filter((m) => m[1] === '*').map((m) => [m[0], m]));
const over = meta.filter((m) => m[1] !== '*');
const seen = new Set<string>();
for (const l of readFileSync(process.argv[2], 'utf8').split('\n')) {
  const c = l.split('\t');
  if (c[0] !== 'MATCH') continue;
  const [, key, spotifyId, pos, track, artists, len, tunes] = c;
  const d = def.get(key.trim());
  if (!d) { console.error('no meta for', key); continue; }
  const song = tunes.match(/#\d+ (\S+)/)?.[1];
  if (!song || seen.has(`${key}|${song}`)) continue;
  let [date, venue] = [d[2], d[3]];
  const o = over.find((m) => m[0] === key.trim() && (m[1].startsWith('@') ? new RegExp(m[1].slice(1)).test(pos) : new RegExp(m[1], 'i').test(track)));
  if (!o && date === 'SKIP') continue;
  if (o) { if (o[2] === 'STUDIO' || o[2] === 'SKIP') continue; date = o[2]; if (o[3] && o[3] !== '-') venue = o[3]; }
  seen.add(`${key}|${song}`);
  const artist = artists.split(',')[0].trim();
  console.log(JSON.stringify({ key: `${key.trim()}-${song}`, spotifyId, song, artist, performer: artist, date, venue, release: d[4], album: d[4], len, sources: d[5] ? d[5].split(' ') : [], note: `Concert ${date}${venue ? `, ${venue}` : ''}; from ${d[4]}. Spotify track ${len}.` }));
}
