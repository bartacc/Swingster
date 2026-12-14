import { songs } from '../../../src/data/songs.ts';
import { writeFileSync } from 'node:fs';
const strong = /\blive\b|\bin concert\b|\bconcert\b|\bfestival\b|\bjazz at the philharmonic\b|\bJATP\b/i;
const venue = /\b(club|vanguard|birdland|five spot|blackhawk|black hawk|lighthouse|half note|bohemia|showboat|ballroom|savoy|apollo|casino|lounge|café|cafe|cafe society|newport|monterey|montreux|antibes|juan-les-pins|carnegie|town hall|massey|philharmonic|olympia|opera|theatre|theater|basin street|storyville|hickory house|onyx|famous door|three deuces|royal roost|bop city|pershing|plugged nickel|keystone|ronnie scott|blue note,? (paris|new york|tokyo)|village gate|slugs|sweet basil|bradley|smalls|minton|monroe|jazz gallery|hotel|sands|mister kelly|crescendo|shrine|hollywood bowl|symphony hall|jazz workshop|jazzland|concertgebouw|tivoli|stadium|university|college|auditorium|pavilion|arena|palladium|broadcast|airshot|radio)\b/i;
const studio = /\bstudio\b|webster hall|liederkranz|pythian temple|van gelder|30th street|reeves sound|fine sound|radio recorders|capitol tower|united western|nola|rudy/i;
const rows: string[] = []; const sure: string[] = []; let n = 0;
for (const s of songs) for (const r of s.recordings) {
  n++;
  const fields = { style: r.style, loc: r.location ?? '', rel: r.originalRelease ?? '', note: r.note ?? '' };
  const all = Object.values(fields).join(' | ');
  const st = /\blive\b/i.test(r.style) && !/\bstudio\b/i.test(r.style);
  const relLive = strong.test(fields.rel);
  const any = strong.test(all) || venue.test(all);
  if (!any) continue;
  const verdict = (st || relLive) && !studio.test(fields.loc) ? 'SURE' : 'REVIEW';
  const line = [verdict, s.rank, r.id, r.performer, r.recorded, fields.style, fields.loc, fields.rel, fields.note.slice(0, 220)].join('\t');
  (verdict === 'SURE' ? sure : rows).push(line);
}
writeFileSync('sure.tsv', sure.join('\n') + '\n');
writeFileSync('review.tsv', rows.join('\n') + '\n');
console.log({ n, sure: sure.length, review: rows.length });
