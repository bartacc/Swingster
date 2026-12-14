// Picks live candidates per tune from mb-live.jsonl: catalog-known artists only, best per artist, ranked by impact.
import { readFileSync, writeFileSync } from 'node:fs';
import { songs, norm, stem } from './titlematch.ts';
const freq = new Map<string, number>();
for (const s of songs) for (const r of s.recordings) { const k = stem(r.performer); if (k.length > 3) freq.set(k, (freq.get(k) ?? 0) + 1); }
const bySong = new Map(songs.map((s) => [s.id, s]));
const out: string[] = ['score\trank\tsong\tmbid\tartist\tlen\tdis\tfirst\tnrel\tcatalogRecs\trels'];
let n = 0;
const quota = (rank: number) => (rank <= 100 ? 4 : rank <= 300 ? 3 : 2);
for (const line of readFileSync(process.argv[2], 'utf8').trim().split('\n')) {
  const d = JSON.parse(line); const song = bySong.get(d.id)!;
  const haveLive = new Set(song.recordings.filter((r) => r.live).map((r) => stem(r.performer)));
  const best = new Map<string, any>();
  for (const r of d.recs) {
    if (norm(r.title) !== norm(song.title) && norm(r.title) !== norm(song.title.replace(/\s*\(.*?\)\s*/g, ' '))) continue;
    const k = stem(r.artist); const f = freq.get(k) ?? 0;
    if (f < 3 || haveLive.has(k)) continue; // artist must already be in the game with a few recordings
    if (/\bstudio\b/i.test(r.dis)) continue;
    if (r.len && (r.len < 90 || r.len > 1500)) continue;
    const famous = /newport|carnegie|village vanguard|birdland|massey|town hall|monterey|montreux|half note|blackhawk|olympia|philharmonic|five spot|plugged nickel|storyville|berlin|sands|mister kelly|concertgebouw|royal roost|apollo/i.test(r.dis + ' ' + r.rels.join(' '));
    const score = Math.log2(1 + r.nrel) * 2 + Math.log2(f) + (famous ? 3 : 0) + (/\d{4}-\d\d/.test(r.dis) ? 1 : 0);
    if (!best.has(k) || best.get(k).score < score) best.set(k, { ...r, score, f });
  }
  const picks = [...best.values()].sort((a, b) => b.score - a.score).slice(0, quota(song.rank));
  for (const r of picks) { n++; out.push([r.score.toFixed(1), song.rank, song.id, r.mbid, r.artist, r.len, r.dis, r.first, r.nrel, r.f, r.rels.join(' ; ')].join('\t')); }
}
writeFileSync(process.argv[3], out.join('\n') + '\n');
console.log('candidates', n);
