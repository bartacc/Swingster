// Reads search outputs (args) and ../candidates.json, accepts hits that are clearly the candidate's live recording.
// Writes ../matched.jsonl (appends, one per key) and ../unmatched.tsv (appends, with why).
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import { norm, songs, stem } from './titlematch.ts';
const here = (f: string) => new URL(`../${f}`, import.meta.url);
const meta = JSON.parse(readFileSync(here('candidates.json'), 'utf8'));
const used = new Set(songs.flatMap((s) => s.recordings.map((r) => r.spotifyId)));
const doneKeys = new Set<string>();
if (existsSync(here('matched.jsonl'))) for (const l of readFileSync(here('matched.jsonl'), 'utf8').trim().split('\n').filter(Boolean)) { const m = JSON.parse(l); used.add(m.spotifyId); doneKeys.add(m.key); }
const secs = (s: string) => { const [m, x] = s.split(':').map(Number); return m * 60 + x; };
let ok = 0, bad = 0;
for (const file of process.argv.slice(2)) {
  for (const block of readFileSync(file, 'utf8').split('\n## ').slice(1)) {
    const key = block.split(/\s/)[0]; const c = meta[key]; if (!c || doneKeys.has(key)) continue;
    const hits = block.split('\n').slice(1).map((l) => l.match(/^\s+(-?\d+) (\w{22}) \| (.*?) \| (.*?) \| (.*) \((\d{4})[\d-]*\) \| (\d+:\d\d)( \| NOT PLAYABLE.*)?$/)).filter(Boolean) as RegExpMatchArray[];
    const aw = stem(c.artist).split(' ').filter((w) => w.length > 2);
    const hint = norm(c.release || '').split(' ').filter((w) => w.length > 3);
    const why: string[] = [];
    const good = hits.filter((h) => {
      const [, , id, name, artists, album, year, len, np] = h;
      const t = norm(name), a = norm(artists + ' ' + album), al = norm(album);
      const tw = norm(songs.find((s) => s.id === c.song)!.title.replace(/\s*\(.*?\)\s*/g, ' ')).split(' ').filter((w) => w.length > 2);
      if (!tw.every((w) => t.includes(w))) return why.push('title'), false;
      if (!aw.some((w) => a.includes(w))) return why.push('artist'), false;
      if (np) return why.push('not playable'), false;
      if (used.has(id)) return why.push('id in use'), false;
      if (Number(year) < Number(c.date.slice(0, 4))) return why.push('album before concert'), false;
      const lenOk = c.len ? Math.abs(secs(len) - Number(c.len)) <= 10 : false;
      const albumOk = hint.length > 0 && hint.filter((w) => al.includes(w)).length >= Math.min(2, hint.length);
      const liveWord = /\blive\b|concert|newport|carnegie|vanguard|birdland|festival|\bat\b/.test(t + ' ' + al);
      if (c.len ? !lenOk : !(albumOk && liveWord)) return why.push(`len ${len} vs ${c.len ?? '?'}`), false;
      if (!albumOk && !liveWord) return why.push('no live/album sign'), false;
      return true;
    });
    if (good.length) {
      const [, score, id, name, artists, album, year, len] = good[0];
      used.add(id); ok++;
      appendFileSync(here('matched.jsonl'), JSON.stringify({ key, spotifyId: id, track: name, artists, album, albumYear: year, len, ...c }) + '\n');
    } else { bad++; appendFileSync(here('unmatched.tsv'), `${key}\t${c.song}\t${c.artist}\t${c.release}\t${[...new Set(why)].join(',') || 'no hits'}\n`); }
  }
}
console.log({ matched: ok, unmatched: bad });
