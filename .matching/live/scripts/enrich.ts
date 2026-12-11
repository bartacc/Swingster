// Adds a concert date and venue to each candidate: MB disambiguation, else MB "recorded at" relationships,
// else the release group's Wikipedia infobox. Resumable; output: enriched.jsonl.
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
const [inp, outp, mode] = process.argv.slice(2); // mode 'fast': only candidates MB already dates, no requests
const done = new Set(existsSync(outp) ? readFileSync(outp, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l).mbid) : []);
const UA = 'swingster-catalog/0.1 (jazz quiz research script)';
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function mb(path: string): Promise<any> {
  for (let i = 0; i < 6; i++) {
    await sleep(2000);
    try {
      const r = await fetch(`https://musicbrainz.org/ws/2/${path}`, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
      if (r.status === 503 || r.status === 429) { await sleep(4000 + 3000 * i); continue; }
      return r.ok ? r.json() : { err: r.status };
    } catch { await sleep(10000); }
  }
  return { err: 'retries' };
}
async function wikiRecorded(url: string): Promise<{ date: string; text: string } | null> {
  const title = decodeURIComponent(url.split('/wiki/')[1] ?? '');
  if (!title) return null;
  const r = await fetch(`https://en.wikipedia.org/w/index.php?action=raw&title=${encodeURIComponent(title)}`, { headers: { 'User-Agent': UA } });
  if (!r.ok) return null;
  const t = await r.text();
  const f = (t.match(/\|\s*recorded\s*=([^\n]*)/i)?.[1] ?? '').replace(/<ref.*?(<\/ref>|\/>)|\[\[|\]\]/g, '').trim();
  const d = parseDate(f);
  return d ? { date: d, text: f.slice(0, 160) } : null;
}
const MONTHS = ['january','february','march','april','may','june','july','august','september','october','november','december'];
function parseDate(s: string): string {
  let m = s.match(/(\d{4})-(\d\d)-(\d\d)/); if (m) return m[0];
  m = s.match(/([A-Z][a-z]+)\s+(\d{1,2})(?:[–-]\d{1,2})?,?\s+(\d{4})/); if (m && MONTHS.includes(m[1].toLowerCase())) return `${m[3]}-${String(MONTHS.indexOf(m[1].toLowerCase()) + 1).padStart(2, '0')}-${m[2].padStart(2, '0')}`;
  m = s.match(/(\d{1,2})(?:[–-]\d{1,2})?\s+([A-Z][a-z]+),?\s+(\d{4})/); if (m && MONTHS.includes(m[2].toLowerCase())) return `${m[3]}-${String(MONTHS.indexOf(m[2].toLowerCase()) + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  m = s.match(/([A-Z][a-z]+)\s+(\d{4})/); if (m && MONTHS.includes(m[1].toLowerCase())) return `${m[2]}-${String(MONTHS.indexOf(m[1].toLowerCase()) + 1).padStart(2, '0')}`;
  // A bare year only if it's the only year mentioned.
  const ys = [...new Set(s.match(/\b(19|20)\d\d\b/g) ?? [])]; return ys.length === 1 ? ys[0] : '';
}
const rows = readFileSync(inp, 'utf8').trim().split('\n'); const head = rows.shift()!.split('\t');
for (const row of rows) {
  const c: any = Object.fromEntries(row.split('\t').map((v, i) => [head[i], v]));
  if (done.has(c.mbid)) continue;
  let date = '', venue = '', how = '', wiki = '', release = '';
  const dm = c.dis.match(/live,?\s*((?:19|20)\d\d(?:-\d\d(?:-\d\d)?)?)(?:[^:]*):?\s*(.*)$/);
  if (dm) { date = dm[1]; venue = dm[2].trim(); how = 'mb-dis'; }
  if (mode === 'fast') {
    if (!dm) continue;
    // Earliest dated release from the harvest's release list stands in for the album hint.
    const rels = c.rels.split(' ; ').map((x: string) => x.match(/^(.*) \[(.*)\]$/)).filter(Boolean).filter((m: any) => m[2]);
    rels.sort((a: any, b: any) => a[2].localeCompare(b[2]));
    release = rels[0] ? `${rels[0][1]} (${rels[0][2].slice(0, 4)})` : '';
    appendFileSync(outp, JSON.stringify({ ...c, date, venue, how, wiki, release }) + '\n'); continue;
  }
  const rec = await mb(`recording/${c.mbid}?fmt=json&inc=place-rels+event-rels+releases+release-groups`);
  if (!rec.err) {
    for (const rel of rec.relations ?? []) {
      if (!date && rel.begin && /recorded|recording/i.test(rel.type)) { date = rel.begin; how = 'mb-rel'; }
      if (!venue && rel.place) venue = rel.place.name + (rel.place.area ? `, ${rel.place.area.name}` : '');
      if (!venue && rel.event) venue = rel.event.name;
    }
    const live = (rec.releases ?? []).filter((r: any) => (r['release-group']?.['secondary-types'] ?? []).includes('Live'))
      .sort((a: any, b: any) => (a.date || '9999').localeCompare(b.date || '9999'));
    release = live[0] ? `${live[0].title}${live[0].date ? ` (${live[0].date.slice(0, 4)})` : ''}` : '';
    if (!date) {
      for (const r of live.slice(0, 3)) {
        const rg = await mb(`release-group/${r['release-group'].id}?fmt=json&inc=url-rels`);
        const w = (rg.relations ?? []).find((x: any) => x.type === 'wikipedia' || /en\.wikipedia\.org/.test(x.url?.resource ?? ''));
        let url = w?.url?.resource ?? '';
        if (!url) {
          const wd = (rg.relations ?? []).find((x: any) => x.type === 'wikidata')?.url?.resource;
          if (wd) {
            const q = wd.split('/').pop();
            const j: any = await (await fetch(`https://www.wikidata.org/wiki/Special:EntityData/${q}.json`, { headers: { 'User-Agent': UA } })).json().catch(() => ({}));
            const t = j.entities?.[q]?.sitelinks?.enwiki?.title; if (t) url = `https://en.wikipedia.org/wiki/${t.replace(/ /g, '_')}`;
          }
        }
        if (url) { const got = await wikiRecorded(url).catch(() => null); if (got) { date = got.date; wiki = url; how = 'wiki: ' + got.text; release = r.title; break; } }
      }
    }
  }
  appendFileSync(outp, JSON.stringify({ ...c, date, venue, how, wiki, release }) + '\n');
}
console.error('DONE');
