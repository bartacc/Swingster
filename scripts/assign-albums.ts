// Gives recordings without an `albumId` one, from what's been found out about them:
//
//   npm run albums:assign                  apply src/data/album-lookups.json (written by `npm run albums:links`)
//   npm run albums:assign -- found.json    apply another file of the same form
//
// The file maps recording ids to the release they're on:
//   { title, kind: "album" | "compilation" | "single", date?, spotify?, albumId? }
// A recording joins the album we already have for that Spotify id, or for that title and artist; otherwise the
// release becomes a new line in album-tags.txt, marked "?" until someone gives it moods. Waiting recordings first
// released under the same label and number as an album's join it too. Whatever is still without an album is listed in
// src/data/album-pending.txt, for the next `npm run albums:links`.

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { isPlayable, songs, type Recording } from '../src/catalog.ts';
import { billedNames, normalize } from '../admin/credits.ts';
import { albumId, cleanTitle, parseTags, releaseNumber, type Kind, type Links } from './album-tags.ts';

interface Found {
  title?: string;
  kind?: Kind;
  date?: string;
  spotify?: string;
  albumId?: string;
}

const dir = new URL('../src/data/', import.meta.url);
const file = (name: string) => new URL(name, dir);
const input = process.argv[2] ? process.argv[2] : file('album-lookups.json');
const found: Record<string, Found> = existsSync(input) ? JSON.parse(readFileSync(input, 'utf8')) : {};
const tagLines = readFileSync(file('album-tags.txt'), 'utf8').trimEnd().split('\n');
const tags = parseTags(tagLines.join('\n'));
const links: Links = JSON.parse(readFileSync(file('album-links.json'), 'utf8'));
// A git merge can bring back the link of an album that's no longer there.
for (const id of Object.keys(links)) if (!tags.has(id)) delete links[id];

const recordings = new Map<string, Recording>();
for (const s of songs) for (const r of s.recordings) if (isPlayable(r)) recordings.set(r.id, r);
const artists = (r: Recording) => billedNames(r.performer).map(normalize);

const bySpotify = new Map(Object.entries(links).map(([id, l]) => [l.album, id]));
/** Title → the albums with it, and whose they are. */
const byTitle = new Map<string, { id: string; artists: Set<string>; date?: string }[]>();
const addTitle = (title: string, id: string, names: string[], date?: string) => {
  const key = normalize(cleanTitle(title));
  const list = byTitle.get(key) ?? byTitle.set(key, []).get(key)!;
  const same = list.find((e) => e.id === id);
  if (same) names.forEach((n) => same.artists.add(n));
  else list.push({ id, artists: new Set(names), date });
};
for (const r of recordings.values()) {
  const t = r.albumId && tags.get(r.albumId);
  if (r.albumId && t) addTitle(t.title, r.albumId, artists(r));
}

const assigned = new Map<string, string>();
const waiting = new Map<string, Recording[]>();
for (const r of recordings.values()) {
  const n = !r.albumId && releaseNumber(r);
  if (n) waiting.set(n, [...(waiting.get(n) ?? []), r]);
}
let created = 0;
for (const [recId, f] of Object.entries(found)) {
  const r = recordings.get(recId);
  if (!r || r.albumId || assigned.has(recId)) continue;
  let id = f.albumId ?? (f.spotify && bySpotify.get(f.spotify));
  if (!id) {
    if (!f.title) continue;
    const title = cleanTitle(f.title);
    const names = artists(r);
    // Compilations often mix artists: the same title and release date is the same one.
    id = byTitle.get(normalize(title))?.find((e) => names.some((n) => e.artists.has(n)) || (f.date && e.date === f.date))?.id;
    if (!id) {
      const base = albumId({ title, artists: billedNames(r.performer), first: r.recorded });
      id = base;
      for (let n = 2; tags.has(id); n++) id = `${base}-${n}`;
      const line = `${id}|?||||${title.replace(/\|/g, '/')}${f.kind && f.kind !== 'album' ? `|${f.kind}` : ''}`;
      tagLines.push(line);
      parseTags(line).forEach((t, k) => tags.set(k, t));
      created++;
    }
    addTitle(title, id, names, f.date);
  }
  if (f.spotify && !links[id]) {
    links[id] = { album: f.spotify };
    bySpotify.set(f.spotify, id);
  }
  assigned.set(recId, id);
}
// Same label and number: the same album. Not for a compilation or single: there Spotify may have each track elsewhere.
const numbered = new Map<string, Set<string>>();
for (const r of recordings.values()) {
  const number = releaseNumber(r);
  const id = r.albumId ?? assigned.get(r.id);
  if (number && id && tags.get(id)!.kind === 'album') numbered.set(number, (numbered.get(number) ?? new Set()).add(id));
}
let shared = 0;
for (const [number, ids] of numbered) {
  if (ids.size !== 1) continue;
  const [id] = ids;
  const names = new Set([...recordings.values()].filter((r) => (r.albumId ?? assigned.get(r.id)) === id).flatMap(artists));
  for (const r of waiting.get(number) ?? []) {
    if (assigned.has(r.id) || !artists(r).some((n) => names.has(n))) continue;
    assigned.set(r.id, id);
    shared++;
  }
}

for (const name of readdirSync(dir).filter((f) => /^songs-.*\.ts$/.test(f))) {
  let id: string | undefined;
  const out: string[] = [];
  let changed = false;
  for (const line of readFileSync(file(name), 'utf8').split('\n')) {
    const start = /^ {8}id: (['"])(.*)\1,$/.exec(line);
    if (start) id = assigned.get(start[2].replace(/\\(.)/g, '$1'));
    // `genre` comes right after `originalRelease` in every recording.
    if (id && /^ {8}genre: /.test(line)) {
      out.push(`        albumId: '${id}',`);
      id = undefined;
      changed = true;
    }
    out.push(line);
  }
  if (changed) writeFileSync(file(name), out.join('\n'));
}

const [head, ...rest] = tagLines;
writeFileSync(file('album-tags.txt'), `${[head, ...rest.sort()].join('\n')}\n`);
writeLinks(links);
const pending = [...recordings.values()].filter((r) => !r.albumId && !assigned.has(r.id)).map((r) => r.id);
writeFileSync(file('album-pending.txt'), pending.map((id) => `${id}\n`).join(''));
if (!process.argv[2]) writeFileSync(file('album-lookups.json'), '{}\n');
console.log(`${assigned.size} recordings given an albumId (${shared} by their release number), ${created} new albums. ${pending.length} recordings still without one.`);

function writeLinks(l: Links): void {
  const lines = Object.entries(l)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`);
  writeFileSync(file('album-links.json'), `{\n${lines.join(',\n')}\n}\n`);
}
