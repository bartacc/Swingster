// Prints the infobox recorded/released/venue/label fields of Wikipedia articles (titles as args or on stdin).
const titles = process.argv.slice(2);
const UA = 'swingster-catalog/0.1 (jazz quiz research script)';
for (const t of titles) {
  const raw = async (x: string) => { const r = await fetch(`https://en.wikipedia.org/w/index.php?action=raw&title=${encodeURIComponent(x.replace(/ /g, '_'))}`, { headers: { 'User-Agent': UA } }); return r.ok ? r.text() : ''; };
  let name = t; let text = await raw(t);
  const red = text.match(/^#REDIRECT\s*\[\[([^\]#]+)/i); if (red) { name = red[1]; text = await raw(name); }
  const page = { title: name };
  if (!text) { console.log(`## ${t}: MISSING`); continue; }
  const field = (k: string) => (text.match(new RegExp(`\\|\\s*${k}\\s*=([^\\n]*)`, 'i'))?.[1] ?? '').replace(/<ref[^>]*\/>|<ref.*?<\/ref>|\{\{[^}]*\}\}|\[\[|\]\]|<br ?\/?>/g, ' ').replace(/\s+/g, ' ').trim();
  console.log(`## ${page.title} | https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}\n  recorded: ${field('recorded')}\n  venue: ${field('venue')} | studio: ${field('studio')}\n  released: ${field('released')} | label: ${field('label')}`);
  const tl = [...text.matchAll(/\|\s*title\d+\s*=\s*([^\n|]*)/g)].map((m) => m[1].trim());
  if (tl.length) console.log(`  tracks: ${tl.join(' / ')}`);
  await new Promise((r) => setTimeout(r, 300));
}
