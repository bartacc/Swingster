// Swingster catalog, tunes #1201–#1208: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight more numbers that dancers use for Lindy hop: six Louis Jordan numbers (Reet, Petite and
// Gone; Early in the Mornin'; Salt Pork, West Virginia; Boogie Woogie Blue Plate; G.I. Jive; Buzz Me), Open the Door,
// Richard and Good Rockin' Tonight.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song and artist
//   articles, SecondHandSongs (search snippets only; its pages return 403), 45worlds listings (search snippets only),
//   MusicBrainz (crowd-edited), Presto, Hoopla and NYPL catalogue snippets. See research/first-recordings-1201-1208.md
//   for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz and SecondHandSongs are crowd-edited; dates resting on either alone are
//   flagged in the note.
// - Rank 1201: DAHR dates Jordan's session 10 October 1946 (Decca 24381); SecondHandSongs says 1 December 1947, which
//   is the date of the other side of that record. Rank 1202: Jordan's session was 23 April 1947; older blues called
//   "Early in the Morning" (Sonny Boy Williamson I, 1937, and others) are a different song. Rank 1203: Jordan's session
//   was 16 July 1945, issued 1946. Rank 1204: Jordan's session was 23 April 1947. Rank 1205: the first recording is NOT
//   Jordan's: Johnny Mercer cut his own song for Capitol on 15 October 1943; Jordan's session was 15 March 1944. Rank
//   1206: Jordan's session was 19 January 1945. Rank 1207: Jack McVea's 1946 Black & White record is the first found, its
//   month is disputed (September or October 1946), and a Walter Brown record for Signature is also dated only 1946.
//   Rank 1208: Roy Brown's session was in July 1947 (day not found); Wynonie Harris recorded it on 28 December 1947.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1201. Reet, Petite and Gone ─────────────────────────────
  {
    id: 'reet-petite-and-gone',
    rank: 1201,
    title: 'Reet, Petite and Gone',
    year: 1946,
    music: ['Louis Jordan', 'Spencer Lee'],
    lyrics: [],
    origin: 'A jump blues credited to Louis Jordan and Spencer Lee (SecondHandSongs, crowd-edited). Louis Jordan and His Tympany Five recorded it for Decca in New York on 10 October 1946 (DAHR search snippet, matrix 73719, take 1A), and it was issued in 1947 on Decca 24381 coupled with "Inflation Blues". It is not Jackie Wilson\'s "Reet Petite", a different song whose title was borrowed from Jordan\'s film. No earlier record of the melody under another title was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1946-10-10',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet; its pages refused direct fetching) lists Decca matrix 73719, "Reet petite and gone", take 1A, recorded 10 October 1946 in New York, issued on Decca 24381 (coupled with "Inflation blues", matrix L 4594, dated 1 December 1947); the same session produced "Jack, You\'re Dead" and "Texas and Pacific". SecondHandSongs (crowd-edited; search snippet) instead gives a first recording of 1 December 1947 and a release of 15 March 1948; that looks like the date of the other side of the record, so DAHR is followed. No earlier record of the melody under another title was found.',
    },
    facts: [
      'Decca 24381 pairs "Reet, Petite and Gone" with "Inflation Blues"; DAHR lists the two sides in both orders, so which was the A side was not settled.',
      'Jackie Wilson\'s 1957 "Reet Petite" is a different song by other writers; Songfacts says its title was borrowed from Jordan\'s film.',
      'The song is in the Five Guys Named Moe stage show; a castalbumreviews.com review names it among the highlights of the 1991 London cast recording, and a cabaret medley of "Five Guys Named Moe", "Let the Good Times Roll" and "Reet, Petite and Gone" is listed elsewhere.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 73719, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301936' },
      { label: 'DAHR: Decca 24381 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/detail/319488/Decca_24381' },
      { label: 'SecondHandSongs: Reet, Petite and Gone (search snippet; pages return 403)', url: 'https://secondhandsongs.com/work/118055/versions' },
      { label: 'Wikipedia: Reet Petite (Jackie Wilson song)', url: 'https://en.wikipedia.org/wiki/Reet_Petite' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1202. Early in the Mornin' ─────────────────────────────
  {
    id: 'early-in-the-mornin',
    rank: 1202,
    title: 'Early in the Mornin\'',
    year: 1947,
    music: ['Louis Jordan', 'Dallas Bartley', 'Leo Hickman'],
    lyrics: [],
    origin: 'A 1947 jump blues by Louis Jordan, his bassist Dallas Bartley and Leo Hickman. Louis Jordan and His Tympany Five recorded it for Decca in New York on 23 April 1947 (DAHR search snippet, matrix 73885), and it was issued in October 1947 on Decca 24155, backed with "Look Out". Older blues called "Early in the Morning", such as Sonny Boy Williamson I\'s of 1937, are different songs. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1947-04-23',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 73885, "Early in the mornin\'", Louis Jordan and his Tympany Five, recorded 23 April 1947 in New York and issued on Decca 24155; Wikipedia agrees on the date and says it came out in October 1947. Wikipedia says the Sonny Boy Williamson I song of the same title (Bluebird B-7302, recorded 11 November 1937) is a different song that "should not be confused" with it; the melodies were not compared here. Other older blues of that name or close names (Speckled Red 1938, Washboard Sam 1939) belong to the Charlie Spand "Soon This Morning" family, not to Jordan\'s tune.',
    },
    facts: [
      'Dinah Washington recorded it with the Rudy Martin Trio in Chicago on 13 November 1947 for Mercury (a discography listing, Mercury 8061; SecondHandSongs also gives November 1947).',
      'Wikipedia says it inspired James Brown and Chuck Berry; Jordan recorded it again in 1949.',
      'Sonny Boy Williamson I\'s "Early in the Morning" (Bluebird B-7302, 11 November 1937 in Aurora, Illinois, DAHR snippet) descends from Charlie Spand\'s 1929 "Soon This Morning"; it is a different song.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 73885, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000302102' },
      { label: 'DAHR: Decca 24155 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/319262' },
      { label: 'Wikipedia: Early in the Mornin%27 (Louis Jordan song)', url: 'https://en.wikipedia.org/wiki/Early_in_the_Mornin%27_(Louis_Jordan_song)' },
      { label: 'Wikipedia: Early in the Morning (Sonny Boy Williamson I song)', url: 'https://en.wikipedia.org/wiki/Early_in_the_Morning_(Sonny_Boy_Williamson_I_song)' },
      { label: 'SecondHandSongs: Early in the Morning (search snippet; pages return 403)', url: 'https://secondhandsongs.com/work/68433/versions' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1203. Salt Pork, West Virginia ─────────────────────────────
  {
    id: 'salt-pork-west-virginia',
    rank: 1203,
    title: 'Salt Pork, West Virginia',
    year: 1945,
    music: ['Fleecie Moore', 'William J. Tennyson Jr.'],
    lyrics: [],
    origin: 'A 1945 jump-blues novelty credited to Fleecie Moore (Louis Jordan\'s wife) and William J. Tennyson Jr. Louis Jordan and His Tympany Five recorded it for Decca in New York on 16 July 1945 (DAHR search snippet, matrix 72979); it was issued in 1946 as the B side of "Reconversion Blues" on Decca 18762 and reached number 2 on the race records chart. No earlier record was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1945-07-16',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 72979, "Salt Pork, West Virginia", Louis Jordan and his Tympany Five, with the session date 16 July 1945, issued on Decca 18762 (B side to "Reconversion Blues", whose own session was 15 October 1945); Wikipedia gives July 1945 and a 1946 release. No earlier recording was found.',
    },
    facts: [
      'Wikipedia says it reached number 2 on Billboard\'s race records chart and stayed 15 weeks.',
      'Jordan and the Tympany Five performed it in the 1946 film Beware.',
      'Jordan recorded it a third and final time for Mercury on 29 October 1956 (wvpublic.org, a single source).',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 72979, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301196' },
      { label: 'DAHR: Decca 18762 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/317919' },
      { label: 'Wikipedia: Salt Pork, West Virginia', url: 'https://en.wikipedia.org/wiki/Salt_Pork,_West_Virginia' },
      { label: 'West Virginia Public Broadcasting: Salt Pork, West Virginia', url: 'https://wvpublic.org/?p=5600' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1204. Boogie Woogie Blue Plate ─────────────────────────────
  {
    id: 'boogie-woogie-blue-plate',
    rank: 1204,
    title: 'Boogie Woogie Blue Plate',
    year: 1947,
    music: ['Joe Burhkin', 'Johnny DeVries'],
    lyrics: [],
    origin: 'A 1947 boogie-woogie jump blues about a waitress relaying orders, credited on Wikipedia to Joe Burhkin and Johnny DeVries (the first name\'s spelling was not confirmed by a second source). Louis Jordan and His Tympany Five recorded it for Decca in New York on 23 April 1947 (DAHR search snippet, matrix 73882), and it was issued in August 1947 on Decca 24104. It was number 1 on the race records chart for 24 weeks. No earlier record was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1947-04-23',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 73882, "Boogie woogie blue plate", take 1A, recorded 23 April 1947 in New York, issued on Decca 24104; Wikipedia agrees (released August 1947, 2:52). A mirror of the Wikipedia infobox gave 1946, which the DAHR date contradicts. No earlier recording was found.',
    },
    facts: [
      'Wikipedia says it was number 1 on Billboard\'s race records chart for 24 weeks, reached number 21 on the pop chart, and was the number 2 most-played race record of 1947.',
      'No cover version with a sourced date was found; Wikipedia lists none.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 73882, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000302099' },
      { label: 'DAHR: Decca 24104 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/319211' },
      { label: 'Wikipedia: Boogie Woogie Blue Plate', url: 'https://en.wikipedia.org/wiki/Boogie_Woogie_Blue_Plate' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1205. G.I. Jive ─────────────────────────────
  {
    id: 'gi-jive',
    rank: 1205,
    title: 'G.I. Jive',
    year: 1943,
    music: ['Johnny Mercer'],
    lyrics: [],
    origin: 'A 1943 novelty about Army slang written by Johnny Mercer. The first recording is Mercer\'s own: he cut it with Paul Weston and His Orchestra for Capitol, the label he co-founded, on 15 October 1943 (Wikipedia and SecondHandSongs), issued on Capitol 141 in December 1943. Louis Jordan and His Tympany Five recorded it for Decca on 15 March 1944 (DAHR search snippet, matrix N 1920, Decca 8659) and had the bigger hit, number 1 on the Harlem Hit Parade and the pop chart. Dancers use Jordan\'s record for Lindy hop.',
    firstRecording: {
      performer: 'Johnny Mercer with Paul Weston and His Orchestra',
      recorded: '1943-10-15',
      certainty: 'earliest-known',
      note: 'Wikipedia says Mercer recorded it with Paul Weston and His Orchestra on 15 October 1943 for Capitol and that it was released as Capitol 141 in December 1943; SecondHandSongs (crowd-edited; search snippet) gives the same date. No earlier record was found. Louis Jordan\'s session was 15 March 1944 (DAHR snippet).',
    },
    facts: [
      'Mercer\'s record reached number 1 on the Harlem Hit Parade and number 13 on the pop chart; Jordan\'s followed about three months later and reached number 1 on both (Wikipedia).',
      'Decca 8659 had "Is You Is or Is You Ain\'t My Baby" on the other side.',
      'The Royal Air Force Dance Orchestra (the Squadronaires), with a Sid Colin vocal, issued it on Decca F 8477 in 1944 (45worlds listing, search snippet).',
      'Rosemary Clooney recorded it for Rosemary Clooney Sings the Lyrics of Johnny Mercer (Concord Jazz, 1987).',
    ],
    sources: [
      { label: 'Wikipedia: G.I. Jive', url: 'https://en.wikipedia.org/wiki/G.I._Jive' },
      { label: 'DAHR: Decca matrix N 1920, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000300089' },
      { label: 'DAHR: Decca 8659 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/315595' },
      { label: 'SecondHandSongs: G.I. Jive (search snippet; pages return 403)', url: 'https://secondhandsongs.com/work/123806/versions' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1206. Buzz Me ─────────────────────────────
  {
    id: 'buzz-me',
    rank: 1206,
    title: 'Buzz Me',
    year: 1945,
    music: ['Fleecie Moore', 'Danny Baxter'],
    lyrics: [],
    origin: 'A jump blues credited to Fleecie Moore and Danny Baxter, a name used by Dave Dexter Jr. Louis Jordan and His Tympany Five recorded it for Decca in New York on 19 January 1945 (DAHR search snippet, matrix 72709). It was issued as the B side of "Don\'t Worry \'bout That Mule" on Decca 18734 in December 1945, and was the first number 1 of 1946 on the R&B chart. No earlier record was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1945-01-19',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 72709, "Buzz me", Louis Jordan and his Tympany Five, recorded 19 January 1945 in New York and issued on Decca 18734; Wikipedia agrees on the date and calls the single a 1946 release, while the Decca 18734 entry elsewhere in this catalog (rank 1074) gives December 1945. No earlier recording was found.',
    },
    facts: [
      'Henry Red Allen\'s Orchestra recorded it for Victor in New York on 14 January 1946 (DAHR snippet, Victor 20-1808, released 28 January 1946).',
      'Ella Mae Morse\'s Capitol version (Capitol 226) went to number 15 on the pop chart and number 2 on the R&B chart (Wikipedia); her session date was not found.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 72709, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000300926' },
      { label: 'DAHR: Decca 18734 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/317891' },
      { label: 'DAHR: Victor matrix D6VB-1561, Henry Allen (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300004411' },
      { label: 'Wikipedia: Buzz Me', url: 'https://en.wikipedia.org/wiki/Buzz_Me' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1207. Open the Door, Richard ─────────────────────────────
  {
    id: 'open-the-door-richard',
    rank: 1207,
    title: 'Open the Door, Richard',
    year: 1946,
    music: ['Jack McVea', 'Dusty Fletcher', 'John Mason', 'Dan Howell'],
    lyrics: [],
    origin: 'A 1946 novelty built from a vaudeville routine that Dusty Fletcher and others performed; bandleader Jack McVea turned it into a song and recorded it with his All Stars for Black & White (record 792, backed with "Lonesome Blues"). Credits were disputed and McVea, Fletcher and John Mason were eventually all credited. Many records followed in early 1947: Dusty Fletcher (National), Count Basie (Victor), the Three Flames (Columbia) and Louis Jordan (Decca). Dancers use the Jordan and Basie versions for Lindy hop.',
    firstRecording: {
      performer: 'Jack McVea and His All Stars',
      recorded: '1946',
      certainty: 'earliest-known',
      note: 'Wikipedia says McVea recorded it in October 1946 for Black & White (792); a 45worlds listing dates the record September 1946, and a Grokipedia page says late September 1946, which are crowd or AI sources, so only the year is given. No DAHR entry or matrix number was found. Walter Brown with the Tiny Grimes Sextet cut it for Signature (matrix SRC 354, Signature 1006, released 1947) at a New York session DAHR dates only 1946, and its order against McVea\'s was not settled. The routine itself, performed by Fletcher and others for about twenty years, was never recorded before McVea as far as found.',
    },
    facts: [
      'Dusty Fletcher recorded it with Jimmy Jones and his band on 4 January 1947 for National 4012 (45worlds listing, search snippet); it reached number 3 on the Billboard best sellers chart.',
      'Count Basie recorded it in Hollywood on 3 January 1947 (DAHR snippet, Victor matrix D7VB-0406, Victor 20-2127) with Sweets Edison and Bill Johnson on vocals; it reached number 1.',
      'Louis Jordan\'s Decca 23841 is dated 23 January 1947 in Los Angeles by DAHR (matrix L 4351); another DAHR matrix, L 4341, of 11 January 1947 has the same title, and what it is was not settled.',
      'The Three Flames\' Columbia 37268 is dated 30 January 1947 on 45worlds; whether that is the session or the release is not known.',
    ],
    sources: [
      { label: 'Wikipedia: Open the Door, Richard!', url: 'https://en.wikipedia.org/wiki/Open_the_Door,_Richard!' },
      { label: 'Wikipedia: Jack McVea', url: 'https://en.wikipedia.org/wiki/Jack_McVea' },
      { label: 'Wikipedia: Dusty Fletcher', url: 'https://en.wikipedia.org/wiki/Dusty_Fletcher' },
      { label: '45worlds: Black & White 792, Jack McVea (search snippet)', url: 'https://mail.45worlds.com/78rpm/record/792us' },
      { label: 'DAHR: Victor matrix D7VB-0406, Count Basie (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300008584' },
      { label: 'DAHR: Decca matrix L 4351, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270774' },
      { label: 'DAHR: Signature matrix SRC 354, Walter Brown (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000360032' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1208. Good Rockin' Tonight ─────────────────────────────
  {
    id: 'good-rockin-tonight',
    rank: 1208,
    title: 'Good Rockin\' Tonight',
    year: 1947,
    music: ['Roy Brown'],
    lyrics: [],
    origin: 'A 1947 rhythm and blues number written by Roy Brown, who offered it to Wynonie Harris before Cecil Gant took him to DeLuxe. Brown recorded it with Bob Ogden\'s Orchestra at Cosimo Matassa\'s J&M studio in New Orleans in July 1947 (MusicBrainz and a New Orleans history article; the day was not found), issued on DeLuxe 1093 with "Lolly Pop Mama". Wynonie Harris covered it for King on 28 December 1947 and had the number 1 hit in 1948; Elvis Presley recorded it for Sun on 10 September 1954. Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Roy Brown with Bob Ogden and His Orchestra',
      recorded: '1947-07',
      certainty: 'earliest-known',
      note: 'MusicBrainz (crowd-edited) lists the recording as July 1947, and a New Orleans Magazine history piece also says July 1947; Wikipedia gives only 1947 and J&M Recording Studio, New Orleans; one Wikipedia infobox reading gave June 1947. The record is DeLuxe 1093 (a spontaneouslunacy.net page dates its release September 1947); DeLuxe 3093 is a 1950 reissue. No earlier record of the song was found.',
    },
    facts: [
      'Wynonie Harris recorded it in Cincinnati on 28 December 1947 with Hot Lips Page on trumpet and Hal Singer on tenor saxophone (a discography listing and MusicBrainz; King 4210, released February 1948 by one source); it was number 1 on the R&B chart.',
      'Elvis Presley recorded it on 10 September 1954 and Sun issued it on 25 September 1954 as his second single (Wikipedia).',
      'Wikipedia lists later covers by Jerry Lee Lewis (March 1958 and June 1962), the Doors as "Good Rockin\'" (1972), Montrose (1973), Commander Cody and His Lost Planet Airmen (1974) and Robert Plant\'s Honeydrippers (1984).',
    ],
    sources: [
      { label: 'Wikipedia: Good Rocking Tonight', url: 'https://en.wikipedia.org/wiki/Good_Rocking_Tonight' },
      { label: 'Wikipedia: Roy Brown (blues musician)', url: 'https://en.wikipedia.org/wiki/Roy_Brown_(singer)' },
      { label: 'New Orleans Magazine: Good Rocking Forever (search snippet)', url: 'https://www.myneworleans.com/music-good-rocking-forever/' },
      { label: 'MusicBrainz: Roy Brown release listing (crowd-edited; search snippet)', url: 'https://musicbrainz.org/release/d053b075-362b-44ef-b0ac-99b63e1371e3' },
      { label: 'spontaneouslunacy.net: DeLuxe 1093 (search snippet)', url: 'https://www.spontaneouslunacy.net/good-rocking-tonight-roy-brown-deluxe-1093/' },
      { label: 'Clemson discography page listing the King session of 28 December 1947 (search snippet)', url: 'https://campber.people.clemson.edu/archia.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
