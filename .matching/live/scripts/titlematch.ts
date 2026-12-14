// Shared: normalized title keys for every tune, and a lookup from a track name to tunes.
import { songs } from '../../../src/data/songs.ts';
export const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[’'`]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\b(the|a|an)\b/g, ' ').replace(/\s+/g, ' ').trim();
export const cleanTrack = (t: string) => t.replace(/\s+-\s+(live|remaster|mono|stereo|take|version|alternate|edit|single|\d{4}).*$/i, '').replace(/\((live|remaster|mono|stereo|take|version|alternate|single|\d{4})[^)]*\)|\[(live|remaster)[^\]]*\]/gi, '').trim();
const keys = new Map<string, typeof songs>();
for (const s of songs) {
  const ks = [s.title, s.title.replace(/\s*\(.*?\)\s*/g, ' '), ...(s.title.match(/\((.*?)\)/g) ?? []).map((x) => x.slice(1, -1))];
  for (const k of ks) { const n = norm(k); if (n.length < 3) continue; keys.set(n, [...(keys.get(n) ?? []), s].filter((v, i, a) => a.indexOf(v) === i)); }
}
export function tunesFor(track: string) { return keys.get(norm(cleanTrack(track))) ?? []; }
export { songs };

export const stem = (p: string) => norm(p.split(/ and his | and her | with |’s |'s | quartet| trio| quintet| sextet| septet| octet| orchestra| big band| all stars| all-stars|,| \(| & | and the | featuring | feat\. /i)[0]);
