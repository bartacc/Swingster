// Usage: node --experimental-strip-types existing-for.mts "<regex>"  — lists catalog recordings whose performer/personnel match
import { songs } from '/home/user/Swingster/src/data/songs.ts';
const re = new RegExp(process.argv[2], 'i');
for (const s of songs) for (const r of s.recordings) if (re.test(r.performer + ' ' + (r.personnel || ''))) console.log(`#${s.rank} ${s.id} | ${r.id} | ${r.performer} | ${r.recorded} | ${r.spotifyId} | ${r.genre}`);
