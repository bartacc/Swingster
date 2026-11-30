// Merge results/*.json into src/data/songs-*.ts (date-ordered) and print a Markdown research section per artist.
// Usage: node merge.mjs [--write] artist-slug...   (prints the Markdown to stdout)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const S = '/tmp/claude-0/-home-user-Swingster/d147eb61-488e-5800-b2ca-e43ad390c200/scratchpad';
const DATA = '/home/user/Swingster/src/data';
const write = process.argv.includes('--write');
const slugs = process.argv.slice(2).filter((a) => !a.startsWith('--'));

const files = readdirSync(DATA).filter((f) => /^songs-\d+-\d+\.ts$/.test(f));
const text = Object.fromEntries(files.map((f) => [f, readFileSync(`${DATA}/${f}`, 'utf8')]));
const allSpotify = new Set();
const allIds = new Set();
for (const t of Object.values(text)) {
  for (const m of t.matchAll(/spotifyId: '([^']*)'/g)) allSpotify.add(m[1]);
  for (const m of t.matchAll(/^ {8}id: '([^']*)'/gm)) allIds.add(m[1]);
}

const typo = (s) => s.replace(/'/g, '’');
const q = (s) => `'${String(s).replace(/\\/g, '\\\\')}'`;
const qt = (s) => q(typo(s));
const qu = (s) => q(s.replace(/'/g, '%27'));

function literal(r) {
  const L = ['      {'];
  L.push(`        id: ${q(r.id)},`);
  L.push(`        spotifyId: ${q(r.spotifyId)},`);
  L.push(`        performer: ${qt(r.performer)},`);
  if (r.personnel) L.push(`        personnel: ${qt(r.personnel)},`);
  L.push(`        recorded: ${q(r.recorded)},`);
  if (r.dateIsRelease) L.push('        dateIsRelease: true,');
  if (r.location) L.push(`        location: ${qt(r.location)},`);
  if (r.originalRelease) L.push(`        originalRelease: ${qt(r.originalRelease)},`);
  L.push(`        genre: ${q(r.genre)},`);
  L.push(`        style: ${qt(r.style)},`);
  if (r.isFirstRecording) L.push('        isFirstRecording: true,');
  if (r.note) L.push(`        note: ${qt(r.note)},`);
  L.push(`        sources: [${r.sources.map(qu).join(', ')}],`);
  L.push('      },');
  return L.join('\n');
}

function insert(songId, r) {
  const f = files.find((f) => text[f].includes(`\n    id: '${songId}',\n`));
  if (!f) throw new Error(`song ${songId} not found`);
  let t = text[f];
  const songStart = t.indexOf(`\n    id: '${songId}',\n`);
  const recStart = t.indexOf('\n    recordings: [\n', songStart) + '\n    recordings: [\n'.length;
  const recEnd = t.indexOf('\n    ],\n', recStart);
  const body = t.slice(recStart, recEnd);
  // entry starts at 6-space "{"
  let pos = recEnd + 1; // default: append before "    ],"
  const re = /^ {6}\{\n([\s\S]*?)^ {6}\},?$/gm;
  let m;
  while ((m = re.exec(body))) {
    const d = (m[1].match(/^ {8}recorded: '([^']*)'/m) ?? [])[1];
    if (d && d > r.recorded) {
      pos = recStart + m.index;
      break;
    }
  }
  text[f] = t.slice(0, pos) + literal(r) + '\n' + t.slice(pos);
  return f;
}

const changed = new Set();
const md = [];
const md5 = (s) => s.replace(/\|/g, '\\|');
for (const slug of slugs) {
  const j = JSON.parse(readFileSync(`${S}/results/${slug}.json`, 'utf8'));
  const added = [...j.added].sort((a, b) => a.rank - b.rank);
  const ok = [];
  for (const a of added) {
    const r = a.recording;
    if (allSpotify.has(r.spotifyId)) { console.error(`SKIP dup spotifyId ${r.id}`); continue; }
    if (allIds.has(r.id)) { console.error(`SKIP dup id ${r.id}`); continue; }
    allSpotify.add(r.spotifyId); allIds.add(r.id);
    changed.add(insert(a.songId, r));
    ok.push(a);
  }
  md.push(`## ${j.artist}\n`);
  if (j.musicbrainz) md.push(`- MusicBrainz: ${j.musicbrainz}`);
  md.push(`- Notes: ${j.notes}`);
  md.push(`- Added: ${ok.length} recording${ok.length === 1 ? '' : 's'}\n`);
  if (ok.length) {
    md.push('| Tune | Track | Original release | Date | Genre | Spotify | Source |', '|---|---|---|---|---|---|---|');
    for (const a of ok) {
      const r = a.recording;
      const title = (readFileSync('/tmp/claude-0/-home-user-Swingster/d147eb61-488e-5800-b2ca-e43ad390c200/scratchpad/catalog-titles.txt', 'utf8').match(new RegExp(`^#${a.rank} ${a.songId} \\| (.*) \\(`, 'm')) ?? [])[1] ?? a.songId;
      md.push(`| ${md5(title)} | ${md5(a.track)} | ${md5(r.originalRelease ?? a.release ?? '')} | ${r.recorded}${r.dateIsRelease ? ' (release)' : ''} | ${r.genre} | \`${r.spotifyId}\` | ${r.sources.map((u, i) => `[${i + 1}](${u})`).join(' ')} |`);
    }
    md.push('');
  }
  if (j.rejected?.length) {
    md.push('Left out:\n');
    for (const x of j.rejected) md.push(`- ${x.track}${x.release ? ` (${x.release})` : ''}: ${x.reason}`);
    md.push('');
  }
}
if (write) for (const f of changed) writeFileSync(`${DATA}/${f}`, text[f]);
console.log(md.join('\n'));
console.error(`files: ${[...changed].join(' ')}`);
