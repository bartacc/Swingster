// For every tune, every official live recording MusicBrainz knows with that exact title (1.1 s between requests).
// Output: mb-live.jsonl, one line per tune: {rank, id, title, recs:[...]}; resumable.
import { songs } from '../../../src/data/songs.ts';
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
const OUT = process.argv[2] ?? 'mb-live.jsonl';
const done = new Set(existsSync(OUT) ? readFileSync(OUT, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l).id) : []);
const UA = 'swingster-catalog/0.1 (jazz quiz research script)';
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const esc = (s: string) => s.replace(/([+\-&|!(){}\[\]^"~*?:\\/])/g, '\\$1');
async function get(url: string): Promise<any> {
  for (let i = 0; i < 6; i++) {
    await sleep(1500);
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
      if (r.status === 503 || r.status === 429) { await sleep(5000 * (i + 1)); continue; }
      if (!r.ok) return { err: r.status };
      return await r.json();
    } catch (e) { await sleep(10000); }
  }
  return { err: 'retries' };
}
for (const s of songs) {
  if (done.has(s.id)) continue;
  const title = s.title.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const q = `recording:"${esc(title)}" AND secondarytype:live AND status:official`;
  const recs: any[] = [];
  let total = 0;
  for (let offset = 0; offset < 300; offset += 100) {
    const j = await get(`https://musicbrainz.org/ws/2/recording?fmt=json&limit=100&offset=${offset}&query=${encodeURIComponent(q)}`);
    if (j.err) { console.error(s.id, j.err); break; }
    total = j.count;
    for (const r of j.recordings ?? []) {
      if (r.score < 90) continue;
      recs.push({
        mbid: r.id, title: r.title, len: r.length ? Math.round(r.length / 1000) : null, dis: r.disambiguation ?? '',
        artist: (r['artist-credit'] ?? []).map((a: any) => a.name + (a.joinphrase ?? '')).join(''),
        first: r['first-release-date'] ?? '',
        rels: (r.releases ?? []).filter((x: any) => (x['release-group']?.['secondary-types'] ?? []).includes('Live')).map((x: any) => `${x.title} [${x.date ?? ''}]`).slice(0, 6),
        nrel: (r.releases ?? []).length,
      });
    }
    if (offset + 100 >= j.count) break;
  }
  appendFileSync(OUT, JSON.stringify({ rank: s.rank, id: s.id, title: s.title, total, recs }) + '\n');
}
console.error('DONE');
