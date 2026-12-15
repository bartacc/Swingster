// Catalog helper for Swingster. Uses the Client Credentials flow (needs SPOTIFY_CLIENT_ID and
// SPOTIFY_CLIENT_SECRET in .env); the secret never leaves this script.
//
//   npm run tracks:find   [-- <recordingId substring>]  search Spotify for recordings without a spotifyId
//   npm run tracks:verify [-- 21-30 | -- @ids.txt]      check every spotifyId (optionally only ranks 21-30,
//                                                       or only the ids listed in ids.txt)
//
// Spotify's release_date is the date of the (re)issue on Spotify, not the recording date, so it's only
// used as a sanity check: a track can't have been released before it was recorded.

import { readFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { cachedTrack, clientCredentials, spotifyGet } from './spotify-throttle.mjs';
import { songs } from '../src/data/songs.ts';

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env;
const market = process.env.SPOTIFY_MARKET || 'PL';
if (!id || !secret) {
  console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env first.');
  process.exit(1);
}

const access = clientCredentials(id, secret);
await access(); // fail early on bad credentials

// Every request goes through the shared cross-process throttle (see spotify-throttle.mjs).
async function api(path) {
  const j = await spotifyGet(path, access);
  if (j.err) throw new Error(`${path}: ${j.err}`);
  return j;
}

const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function describe(t) {
  return {
    id: t.id,
    name: t.name,
    artists: t.artists.map((a) => a.name).join(', '),
    album: t.album.name,
    albumType: t.album.album_type,
    released: t.album.release_date,
    duration: `${Math.floor(t.duration_ms / 60000)}:${String(Math.floor((t.duration_ms % 60000) / 1000)).padStart(2, '0')}`,
    isrc: t.external_ids?.isrc,
    playable: t.is_playable,
    markets: t.available_markets?.length,
  };
}

const catalog = { songs };

// Mismatches that were checked by hand and are correct.
const KNOWN_OK = {
  'ow--lionel-hampton-and-the-golden-men-of-jaz-live-1991': 'Spotify title carries the venue and dates after "Ow! - Live At The Blue Note".',
  'sister-kate--kid-ory-his-creole-band-live-1947': 'Spotify credits "Kid Ory"; the band is Kid Ory & His Creole Band.',
  'ja-da--count-basie-big-band-live-1978': 'Spotify title "Ja-Da - Live"; the hyphen in Ja-Da trips the live-suffix strip.',
  'the-things-that-i-used-to-do--freddie-king-1970': 'Common variant title "The Things I Used to Do"; same Guitar Slim song.',
  'the-things-that-i-used-to-do--van-morrison-and-joey-defrancesco-2018': 'Common variant title "The Things I Used to Do"; same Guitar Slim song.',
  'i-got-a-woman-charles--the-southern-tones-1954': 'Gospel source song "It Must Be Jesus", issued before Ray Charles adapted it.',
  'drifting-blues--bobby-bland-1968': 'Common variant spelling "Driftin\' Blues"; same Charles Brown song.',
  'corrine-corrina--bob-dylan-1963': 'Common variant spelling "Corrina, Corrina"; same song.',
  'corrine-corrina--boz-scaggs-2013': 'Common variant spelling "Corrina, Corrina"; same song.',
  'rocket-88--jimmy-liggins-and-his-drops-1947': 'Source tune "Cadillac Boogie", which Brenston modeled "Rocket 88" on.',
  'five-foot-two-eyes-of-blue--firehouse-five-plus-two-1951': 'Short title "Five Foot Two"; same song.',
  'a-smooth-one--benny-goodman-sextet-1941': 'Original 78 title spelled "A Smo-o-o-oth One".',
  'why-dont-you-do-right--harlem-hamfats-1936': 'Recorded as "Weed Smoker\'s Dream", the earlier version of the same melody.',
  'embraceable-you--bud-powell-trio-live-1953': 'Massey Hall trio set; the only streaming copy credits the whole quintet.',
  'cherokee--bud-powell-trio-live-1953': 'Massey Hall trio set; the only streaming copy credits the whole quintet.',
  'in-a-mellotone--b-big-band-with-wycliffe-2019': 'Spotify spells the title "In A Mello Tone".',
  'i-wanna-be-loved-by-you--sinead-o-connor-1992': 'Spotify and the album title it "I Want to Be Loved by You".',
  'the-music-goes-round-and-around--danny-kaye-and-susan-gordon-1959': 'The film soundtrack titles it "The Music Goes \'Round and \'Round".',
  'you-cant-stop-me-from-dreaming--dick-powell-1937': 'Spotify spells it "Dreamin\'".',
  'ac-cent-tchu-ate-the-positive--artie-shaw-and-his-orchestra-1944': 'Spotify spells it "Accentuate the Positive".',
  'ac-cent-tchu-ate-the-positive--perry-como-1958': 'Spotify spells it "Accentuate the Positive".',
  'somebodys-gotta-go--eddie-vinson-and-his-orchestra-1945': 'Vinson\'s own records title it "Somebody\'s Got to Go".',
  'somebodys-gotta-go--eddie-cleanhead-vinson-1981': 'Vinson\'s own records title it "Somebody\'s Got to Go".',
  'the-hucklebuck--lucky-millinder-and-his-orchestra-1949': 'Recorded as "D\'Natural Blues", the same riff.',
  'the-hucklebuck--tommy-dorsey-and-his-orchestra-1949': 'Spotify spells it "The Huckle Buck".',
  'the-hucklebuck--frank-sinatra-1949': 'Columbia titled it "The Huckle-Buck".',
  'all-that-meat-and-no-potatoes--papa-bue-s-viking-jazzband-1977': 'Spotify misspells the track title "All The Meat"; the album title is correct.',
  'my-romance--jimmy-smith-1993': 'Japanese release (ザ・マスターII); title in katakana.',
  'a-child-is-born--jimmy-smith-1993': 'Japanese release (ザ・マスターII); title in katakana.',
  'stormy-monday-blues--jimmy-smith-1993': 'Japanese release (ザ・マスターII); title in katakana.',
  'how-high-the-moon--slim-gaillard-1959': "Spotify's 1958-01-01 album date is a placeholder; LP first released 1959 (MusicBrainz).",
  'dont-blame-me--slim-gaillard-1959': "Spotify's 1958-01-01 album date is a placeholder; LP first released 1959 (MusicBrainz).",
  'i-love-you--slim-gaillard-1959': "Spotify's 1958-01-01 album date is a placeholder; LP first released 1959 (MusicBrainz).",
  'my-blue-heaven--slim-gaillard-1959': "Spotify's 1958-01-01 album date is a placeholder; LP first released 1959 (MusicBrainz).",
  'embraceable-you--jimmy-witherspoon-1966': "Spotify's 1964-11-30 album date is a placeholder; Blues for Easy Livers was recorded 1965-66.",
  'i-got-it-bad-and-that-aint-good--jimmy-witherspoon-1966': "Spotify's 1964-11-30 album date is a placeholder; Blues for Easy Livers was recorded 1965-66.",
  'easy-living--jimmy-witherspoon-1966': "Spotify's 1964-11-30 album date is a placeholder; Blues for Easy Livers was recorded 1965-66.",
  'blues-in-the-night--jimmy-witherspoon-1966': "Spotify's 1964-11-30 album date is a placeholder; Blues for Easy Livers was recorded 1965-66.",
  'ps-i-love-you--jimmy-witherspoon-1966': "Spotify's 1964-11-30 album date is a placeholder; Blues for Easy Livers was recorded 1965-66.",
  'lotus-blossom--jimmy-witherspoon-1966': "Spotify's 1964-11-30 album date is a placeholder; Blues for Easy Livers was recorded 1965-66.",
  'travelin-light--jimmy-witherspoon-1966': "Spotify's 1964-11-30 album date is a placeholder; Blues for Easy Livers was recorded 1965-66.",
  'aint-misbehavin--jay-mcshann-1978': 'Spotify dates The Big Apple Bash 1971; it was recorded 1978 and issued 1979 (Atlantic SD-8804).',
  'georgia-on-my-mind--jay-mcshann-1978': 'Spotify dates The Big Apple Bash 1971; it was recorded 1978 and issued 1979 (Atlantic SD-8804).',
  'in-the-still-of-the-night--shirley-scott-1963': "Spotify's 1962-11-25 date is a placeholder; Soul Shoutin' was recorded 1963-10-15.",
  'serenata--shirley-scott-1963': "Spotify's 1962-11-25 date is a placeholder; Soul Shoutin' was recorded 1963-10-15.",
  'secret-love--shirley-scott-1963': "Spotify's 1962-11-25 date is a placeholder; The Soul Is Willing was recorded 1963-01-10.",
  'remember--shirley-scott-1963': "Spotify's 1962-11-25 date is a placeholder; The Soul Is Willing was recorded 1963-01-10.",
  'its-you-or-no-one--gene-ammons-1951': "Spotify's 1950-01-01 album date is a placeholder; recorded 1951-05-03 (jazzdisco).",
  'how-am-i-to-know--shirley-scott-1992': "Spotify's 1991-01-01 date is a placeholder; A Walkin' Thing was recorded 1992-11-17.",
  'goodbye--frank-sinatra-1958': 'Spelled "Good-Bye" on the album (1958 mono mix of the original master).',
  'i-wish-you-love--charles-trenet-1943': 'French original title "Que reste-t-il de nos amours ?".',
  'i-wish-you-love--lucienne-boyer-1944': 'French original title "Que reste-t-il de nos amours ?".',
  'riverboat-shuffle--jimmy-joy-1925': 'Spotify credits "James \'Jimmie\' Joy, Jimmie\'s Joys" for Jimmy Joy\'s band.',
  'dream-of-you--helen-merrill-1957': 'Spotify\'s 1956-01-01 album date is a placeholder; recorded 1956-07 to 1957-02, released 1957.',
  'echoes-of-harlem--cootie-williams-1938': 'Compilation credits "Duke Ellington In Small Bands"; the side is Cootie Williams and His Rug Cutters, OKeh 3960.',
  'opus-one--tommy-dorsey-1944': 'Issued as "Opus No. 1".',
  'i-want-to-talk-about-you--tete-montoliu-1980': 'Recorded and issued as "I Wanna Talk About You".',
  'dream-dancing--ella-fitzgerald-1978': 'Spotify dates the album 1972 (the Ella Loves Cole sessions it expands); this title track is from the 1978-02 session.',
  'moonlight-serenade--ella-fitzgerald-1959': 'Spotify album date 1958-01-01 is a placeholder; sessions 1958-11-24 and 1959-07-11, track session unknown, album released 1959.',
  'nobodys-sweetheart-now--roy-fox-al-bowlly-1931': 'Spotify title omits "Now".',
  'nobodys-sweetheart-now--red-nichols-1928': 'Compilation title garbled with the Brunswick 3854 label text.',
  'taboo--cuarteto-machin-1934': 'Spanish title "Tabu".',
  'stolen-moments--eddie-lockjaw-davis-1960': 'Issued as "The Stolen Moment".',
  'ow--dizzy-gillespie-1947': 'Title punctuation "Ow!".',
  'ow--sonny-clark-trio-1955': 'Title punctuation "Ow".',
  'the-flat-foot-floogie--wingy-manone-1938': 'Spotify title "The Flat Foot Floogee (05-23-38)" (spelling plus session date).',
  'fidgety-feet--kid-ory-1957': 'Spotify credits "Kid Ory"; the session is Kid Ory\'s Creole Jazz Band.',
  'cottage-for-sale--jackie-mclean-1996': 'Spotify title in Japanese script (コテージ・フォー・セイル).',
  'un-poco-loco--toshiko-akiyoshi-1990': 'Spotify credits the artist in Japanese (秋吉敏子 = Toshiko Akiyoshi).',
  'portrait-of-jennie--oscar-peterson-nelson-riddle-1963': 'Spotify title "Portrait Of Jenny".',
  'portrait-of-jennie--wynton-kelly-1964': 'Spotify title "Portrait Of Jenny".',
  'salt-peanuts--the-quintet-massey-hall-1953': 'Album credits "The Quintet" (Gillespie, Parker, Powell, Mingus, Roach).',
  'the-mooche--ellington-1952': 'Spotify dates the Ellington Uptown expanded edition 1948; the track is the 1952 session.',
  'once-i-loved--mann-1962': 'Portuguese title "Amor Em Paz".',
  'once-i-loved--henderson-1967': 'Spotify title "O Amor En Paz".',
  'meditation--gordon-1969': 'Spotify album year 1949 is a metadata error; More Power! was recorded in 1969.',
  'baia--miranda-1938': 'Portuguese title "Na Baixa do Sapateiro".',
  'baia--getz-byrd-1962': 'Spotify title "Bahia".',
  'aint-she-sweet--carter-1958': 'Spotify album date is the first Jazz Giant session (1957); the album came out in 1958.',
  'taint-nobodys-business-if-i-do--bessie-smith-1923': 'Spelled "T\'ain\'t".',
  'ja-da--onoj-1918': 'Two-letter title words are not compared.',
  'ja-da--ladnier-bechet-1938': 'Two-letter title words are not compared.',
  'ja-da--mcpartland-1954': 'Two-letter title words are not compared.',
  'ja-da--brown-trio-1991': 'Two-letter title words are not compared.',
  'im-thru-with-love--elman-1939': 'Spotify spells the title "Through".',
  'im-thru-with-love--vaughan-1947': 'Spotify spells the title "Through".',
  'im-thru-with-love--jarrett-1998': 'Spotify spells the title "Through".',
  'goodbye-pork-pie-hat--mingus-lester-1963': 'recorded under its earlier title "Theme for Lester Young"',
  'you-must-believe-in-spring--jacques-revaux-1967': 'French original, titled "Chanson de Maxence".',
  'how-insensitive--stan-getz-luiz-bonfa-1963': 'Track uses the Portuguese title "Insensatez".',
  'how-insensitive--jobim-1963': 'Spotify title is "Insensatez - Instrumental".',
  'upper-manhattan-medical-group--duke-ellington-dizzy-gillespie-1959': 'Spotify title is "U.M.M.G. (feat. Dizzy Gillespie)".',
  'waltz-for-debby--monica-zetterlund-bill-evans-1964': 'Sung in Swedish as "Monicas vals".',
  'at-the-jazz-band-ball--original-dixieland-jazz-band-1917': 'The 1917 record spells it "At the Jass Band Ball".',
  'the-peanut-vendor--rita-montaner-1928': 'Spanish title "El Manisero"; the track title adds "- 1928".',
  'anthropology--charlie-parker-1945': 'First issued on Savoy 903 as "Thriving on a Riff"; Spotify has "Thriving From A Riff".',
  'old-folks-at-home--bunny-berigan-1937': 'Berigan\'s record is titled "Swanee River".',
  'pannonica--carmen-mcrae-1988': 'Jon Hendricks lyric version, titled "Little Butterfly".',
  'just-a-sittin-and-a-rockin--duke-ellington-1941': 'Spotify and the Victor label spell it "Just A-Settin\' and A-Rockin\'".',
  'ask-me-now--thelonious-monk-1965': 'The 1965-02-23 take is on the Solo Monk expanded edition, which Spotify dates 1964.',
  'silent-night-holy-night--dave-brubeck-1996': 'Spotify title is "Silent Night".',
  'silent-night-holy-night--mark-shane-1998': 'Spotify title is "Silent Night".',
  'the-girl-from-ipanema--pery-ribeiro-1962': 'Sung in Portuguese as "Garota de Ipanema".',
  'the-girl-from-ipanema--diana-krall-2009': 'Krall sings it as "The Boy from Ipanema".',
  'lady-bird--dexter-gordon-1969': 'Spotify dates More Power! to 1949; Prestige PR 7680 was recorded 1969-04-02/04.',
  'travelin-light--paul-whiteman-billie-holiday-1942': 'Spotify spells it "Trav\'lin\' Light"; the 1942 side is only on the later Lady Love compilation.',
  'so-what--miles-davis-hague-1960': 'Live 1960-04-09 bonus track on the Kind of Blue Legacy Edition, which keeps the 1959 album date.',
  'white-christmas--bing-crosby-1947': 'Spotify shows a placeholder album date (1945-01-01); the track is titled "1947 Version".',
  'raincheck--art-farmer-1962': 'Spotify spells the title "Rain Check".',
  'santa-claus-is-coming-to-town--frank-sinatra-1947': 'Spotify spells the title with "Comin\'".',
  'watch-what-happens--georges-blanes-legrand-1964': 'The film\'s cue is titled "Récit de Cassard"; the melody later became "Watch What Happens".',
  'early-autumn--sun-ra-1960': 'Credited to "Sun Ra and His Arkestra", which Spotify lists as Sun Ra alone.',
  'what-a-difference-a-day-made--esther-phillips-1975': 'Spotify spells the title "What a Diff\'rence a Day Makes".',
  'anthropology--phil-woods-sextet-1957': 'Spotify credits the album to Leonard Feather featuring George Wallington; the session is the Phil Woods Sextet\'s.',
  'flip-flop-and-fly--downchild-blues-band-1974': 'Spotify titles it "Flip, Flop & Fly".',
  'drifting-blues--eric-clapton-1994': 'Spotify titles it "Driftin\'".',
  'doctor-jazz--the-bonzo-dog-band-1969': 'Spotify titles it "Dr Jazz".',
  'old-folks-at-home--dave-brubeck-1959': 'Recorded as "Swanee River"; Spotify adds "- Live", but Gone with the Wind is a studio album.',
  'old-folks-at-home--kenny-ball-1962': 'Recorded under the alternative title "Swanee River".',
  'old-folks-at-home--tony-sheridan-1962': 'Recorded under the alternative title "Swanee River".',
  'old-folks-at-home--hugh-laurie-2010': 'Recorded under the alternative title "Swanee River".',
  'swinging-the-blues--count-basie-1947': 'Spotify titles it "Swingin\' The Blues - Remastered - 2002".',
  'i-dont-know--freddie-king-1970': 'Wikipedia (Freddie King) gives My Feeling for the Blues as a 1970 Cotillion release; Spotify dates the album 1969.',
  'bad-and-the-beautiful-theme-from-the--sun-ra-1961': 'Credited to "Sun Ra and His Arkestra", which Spotify lists as Sun Ra alone.',
  'what-a-difference-a-day-made--dinah-washington-1959': 'Spotify spells the title "What A Diff\'rence A Day Made".',
  'st-thomas--randy-weston-1955': 'Recorded under the title "Fire Down There".',
  'bags-groove--j-j-johnson-kai-winding-1954': 'Spotify spells the tune "Bag\'s Groove".',
  '12th-street-rag--louis-armstrong-hot-seven-1927': 'Spotify and the original OKeh issue spell it "Twelfth Street Rag".',
  'lil-darlin--mel-torme-dont-dream-1959': 'Sung as "Don\'t Dream of Anybody But Me", Bart Howard\'s lyric to the tune.',
  'lil-darlin--bobby-darin-dont-dream-1960': 'Sung as "Don\'t Dream of Anybody But Me", Bart Howard\'s lyric to the tune.',
  'thats-all--mel-torme-1965': 'Spotify dates the album 1964; the track uses its 1965-07-19 original release date.',
  'i-loves-you-porgy--ella-louis-1957': 'Titled "I Wants to Stay Here", the song\'s opening words; Wikipedia\'s album article links it to this song.',
  'crazy-rhythm--dave-brubeck-1953': 'Spotify dates Jazz at the College of the Pacific, Vol. 2 to 1952-11-30, before the 1953-12-14 concert named in the track title.',
  'im-confessin-that-i-love-you--lester-young-1952': 'Titled with the short form "I\'m Confessin\'" on the original album.',
  'im-confessin-that-i-love-you--thelonious-monk-1965': 'Spotify dates Solo Monk 1964, when its sessions began; the track uses the 1965 original release date.',
  'youre-driving-me-crazy--louis-armstrong-1930': 'Spotify spells the title "You\'re Drivin\' Me Crazy".',
  'someday-my-prince-will-come--adriana-caselotti-1937': 'The soundtrack spells the title "Some Day My Prince Will Come".',
  'my-favorite-things--tony-bennett-1967': 'Spotify uses the British spelling "My Favourite Things".',
  'when-its-sleepy-time-down-south--al-hirt-1963': 'Spotify\'s album date (1962-10-21) precedes the 1963 original release given by Wikipedia and Billboard.',
  'at-massey-1953': 'Spotify credits the five musicians individually instead of "The Quintet".',
  'wn-crosby-1938': 'The first recording was issued under the tune\'s original title, "I\'m Free".',
  'night-in-tunisia--the-quintet-1953': 'Massey Hall: Spotify credits the five musicians individually instead of "The Quintet".',
  'perdido--the-quintet-1953': 'Massey Hall: the band name "The Quintet" is made only of words the artist check ignores.',
  'it-dont-mean-a-thing--stephane-grappelli-hot-four-1935': 'Django Reinhardt\'s chronological Djangology 1934-1935; Spotify credits Django, the Hot Club Quintet and the composer instead of Grappelli\'s Hot Four.',
  'dont-get-around-much-anymore--duke-ellington-never-no-lament-1940': 'Recorded as the instrumental "Never No Lament", the tune\'s first form.',
  'mack-the-knife--sonny-rollins-moritat-1956': 'Saxophone Colossus titles it "Moritat", the song\'s German name.',
  'c-jam-blues--barney-bigard-1941': 'The first recording was issued as "C" Blues.',
  'c-jam-blues--duke-ellington-louis-armstrong-1961': '"Duke\'s Place" is C Jam Blues with lyrics.',
  'do-nothin-till-you-hear-from-me--duke-ellington-1940': 'Recorded as the instrumental "Concerto for Cootie", the tune\'s first form.',
  'straight-no-chaser--carmen-mcrae-1988': 'Sung as "Get It Straight", the lyric version of the tune.',
  'ill-never-be-the-same--joe-venuti-blue-four-1931': 'Recorded as the instrumental "Little Buttercup", before Gus Kahn\'s lyric.',
  'shes-funny-that-way--billie-holiday-1937': 'Holiday sang it as "He\'s Funny That Way".',
  'confirmation--charlie-parker-1953': 'Spotify misdates the 1956 LP Now\'s the Time to 1952; title, artist and length fit the 1953 session.',
  'pennies-from-heaven--jj-johnson-1955':
    'Spotify dates the album to the 1954 10-inch LP; this 1955 track was added on the 12-inch edition.',
  'sweet-sue-just-you--big-joe-turner-1958': 'Spotify titles it "Sweet Sue", without "Just You".',
  'i-gotta-right-to-sing-the-blues--cooke-1959': 'Spotify spells it "I\'ve Got a Right to Sing the Blues".',
  'taint-nobodys-business-if-i-do--cooke-1959': 'Spotify spells it "T\'aint Nobody\'s Bizness (If I Do)".',
  'pinetops-boogie-woogie--lloyd-glenn-1952': 'Spotify spells it "Pine Top Boogie Woogie".',
};
// Other spellings Spotify uses for a whole tune's title (song id → title), checked like the catalog title.
const TITLE_ALIASES = {
  'in-a-mellotone': 'In a Mellow Tone',
  cottontail: 'Cotton Tail',
  'silent-night-holy-night': 'Silent Night',
  'until-the-real-thing-comes-along': 'Till the Real Thing Comes Along',
  '12th-street-rag': 'Twelfth Street Rag',
  'someday-my-prince-will-come': 'Some Day My Prince Will Come',
  'see-see-rider': 'C. C. Rider',
  'how-long-how-long-blues': 'How Long',
  'im-thru-with-love': 'Through with Love',
  'im-confessin-that-i-love-you': 'Confessin',
  'travelin-light': 'Travlin Light',
};
const mode = process.argv[2];
const filter = process.argv[3];
const marketQ = market ? `&market=${market}` : '';

if (mode === 'find') {
  const out = {};
  for (const song of catalog.songs) {
    for (const r of song.recordings) {
      if (filter ? !r.id.includes(filter) : r.spotifyId) continue;
      const title = song.title.replace(/\(.*\)/, '').replace(/[?!'"’]/g, '').trim();
      const artist = r.performer.split(/ (?:and|&|with) /)[0];
      const queries = [`track:${title} artist:${artist}`, `${title} ${artist}`];
      const seen = new Map();
      for (const q of queries) {
        const res = await api(`/search?type=track&limit=10&q=${encodeURIComponent(q)}${marketQ}`);
        for (const t of res.tracks.items) seen.set(t.id, describe(t));
      }
      out[r.id] = { want: `${song.title} — ${r.performer} (${r.recorded}) ${r.originalRelease ?? ''}`, candidates: [...seen.values()] };
      console.log(`\n### ${out[r.id].want}`);
      for (const c of out[r.id].candidates) console.log(`  ${c.id}  ${c.name} | ${c.artists} | ${c.album} (${c.released}, ${c.albumType}) ${c.duration}`);
    }
  }
  await writeFile(new URL('./candidates.json', import.meta.url), JSON.stringify(out, null, 2));
} else if (mode === 'verify') {
  let problems = 0;
  const seen = new Map();
  const issues0 = [];
  const ids = new Set();
  // "@file" checks only the spotifyIds listed in that file (one per line), across all ranks.
  const only = filter?.startsWith('@')
    ? new Set(readFileSync(filter.slice(1), 'utf8').split(/\s+/).filter(Boolean))
    : undefined;
  const [lo, hi] = (only ? '1-100000' : (filter ?? '1-1000')).split('-').map(Number);
  const inRange = catalog.songs.filter((x) => x.rank >= lo && x.rank <= hi);
  // One request per track: Spotify answers the multi-track lookup (/tracks?ids=…) with 403 for this app.
  for (const song of inRange) {
    // Words of the title (or of the alternate title in parentheses) that must appear in the track name.
    const titleWords = norm(song.title.replace(/\(.*\)/, '')).split(' ').filter((w) => w.length > 2 && w !== 'the');
    const altWords = norm((song.title.match(/\((.*)\)/) ?? ['', ''])[1]).split(' ').filter((w) => w.length > 2);
    const aliasWords = norm(TITLE_ALIASES[song.id] ?? '').split(' ').filter((w) => w.length > 2);
    for (const r of song.recordings) {
      if (ids.has(r.id)) issues0.push(`duplicate recording id ${r.id}`);
      ids.add(r.id);
      if (only && !only.has(r.spotifyId)) continue;
      if (!r.spotifyId) {
        console.log(`MISSING  ${r.id}`);
        problems++;
        continue;
      }
      // Tracks found by tracks:search are cached, so most checks need no request.
      const t = cachedTrack(r.spotifyId) ?? (await api(`/tracks/${r.spotifyId}?${marketQ.slice(1)}`));
      if (seen.has(r.spotifyId)) issues0.push(`duplicate of ${seen.get(r.spotifyId)}`);
      seen.set(r.spotifyId, r.id);
      const d = describe(t);
      const issues = issues0.splice(0);
      const name = norm(t.name);
      const titleOk = [titleWords, altWords, aliasWords].some((ws) => ws.length && ws.every((w) => name.includes(w)));
      if (!titleOk && !(r.originalRelease ?? '').includes(t.name)) issues.push(`title "${t.name}"`);
      const allWords = norm(r.performer).split(' ').filter((w) => !['orchestra', 'quartet', 'quintet', 'trio', 'sextet', 'with', 'and', 'his', 'band', 'the'].includes(w));
      // Ignore short words, unless the name has only short words ("Sun Ra").
      const longWords = allWords.filter((w) => w.length > 3);
      const performerWords = longWords.length ? longWords : allWords;
      const artistText = norm(d.artists + ' ' + d.album);
      if (!performerWords.some((w) => artistText.includes(w))) issues.push(`artist "${d.artists}"`);
      const relYear = Number(d.released.slice(0, 4));
      const recYear = Number(r.recorded.slice(0, 4));
      if (relYear < recYear) issues.push(`released ${d.released} before recorded ${r.recorded}`);
      if (d.playable === false) issues.push('not playable in market');
      if (issues.length && KNOWN_OK[r.id]) issues.splice(0, issues.length);
      const flag = issues.length ? 'CHECK' : 'ok   ';
      if (issues.length) problems++;
      console.log(`${flag}  ${r.id.padEnd(42)} ${d.name} | ${d.artists} | ${d.album} (${d.released})${issues.length ? '  <-- ' + issues.join('; ') : ''}`);
    }
  }
  console.log(`\n${problems} recording(s) need attention.`);
} else {
  console.error('Usage: spotify-tracks.mjs find [filter] | verify');
  process.exit(1);
}
