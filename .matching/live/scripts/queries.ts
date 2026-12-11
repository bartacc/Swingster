// enriched.jsonl (dated candidates) -> ../queries-all.txt (search lines) and ../candidates.json (key -> candidate).
// Candidates without a concert date are left out: a live record's release year can be decades after the concert.
import { readFileSync, writeFileSync } from 'node:fs';
import { songs } from './titlematch.ts';
const here = (f: string) => new URL(`../${f}`, import.meta.url);
const byId = new Map(songs.map((s) => [s.id, s]));
const lines: string[] = []; const meta: Record<string, any> = {}; const count = new Map<number, number>();
const cands = readFileSync(here('enriched.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l))
  .filter((c) => /^(19|20)\d\d/.test(c.date)).sort((a, b) => Number(a.rank) - Number(b.rank) || Number(b.score) - Number(a.score));
for (const c of cands) {
  const song = byId.get(c.song)!; const rank = Number(c.rank);
  const n = (count.get(rank) ?? 0) + 1; count.set(rank, n);
  const key = `L${rank}-${String(n).padStart(2, '0')}`;
  const artist = c.artist.split(/,| & | and | with | feat\. /)[0].trim();
  const album = (c.release || '').replace(/\s*\(\d{4}\)$/, '').replace(/[|]/g, ' ');
  lines.push(`${key} | ${song.title.replace(/\s*\(.*?\)\s*/g, ' ').trim()} | ${artist} | ${album} | ${c.date.slice(0, 4)}`);
  meta[key] = c;
}
writeFileSync(here('queries-all.txt'), lines.join('\n') + '\n');
writeFileSync(here('candidates.json'), JSON.stringify(meta, null, 1));
console.log('query lines', lines.length, 'tunes', count.size);
