import { readFileSync } from 'node:fs';
import { tunesFor } from './titlematch.ts';
let album = '';
for (const l of readFileSync(new URL('../albums-all-out.txt', import.meta.url), 'utf8').split('\n')) {
  if (l.startsWith('## ')) album = l.slice(3, 7);
  const m = l.match(/^  (\w{22}) \| (\S+) (.*?) \| (.*?) \| (\d+:\d\d)/);
  if (!m) continue;
  const t = tunesFor(m[3]);
  console.log(`${t.length ? 'MATCH' : '     '}\t${album}\t${m[1]}\t${m[2]}\t${m[3]}\t${m[4]}\t${m[5]}\t${t.map((s) => `#${s.rank} ${s.id} (${s.recordings.filter((r) => r.live).map((r) => r.performer.slice(0, 25)).join('; ')})`).join(' | ')}`);
}
