// Swingster catalog, tunes #1161–#1168: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight numbers that dancers use for Lindy hop: Lionel Hampton's Hamp's Boogie Woogie, two
// Artie Shaw sides (Traffic Jam, Back Bay Shuffle), Erskine Hawkins' Gin Mill Special, two Lucky Millinder Decca sides
// (Little John Special, and Shout, Sister, Shout with Sister Rosetta Tharpe), Glenn Miller's Pennsylvania 6-5000 and
// Little Brown Jug, a song of 1869.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song, album and artist
//   articles, 45worlds 78 rpm listings, SecondHandSongs (Little Brown Jug only; its pages refused fetching, so that
//   date is from a search snippet), artieshaw.com, AllMusic, and MusicBrainz. See research/first-recordings-1161-1168.md
//   for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz is crowd-edited; dates resting on it alone are flagged in the note.
// - Rank 1161: the Decca session of 2 March 1944 is the first recording found. Rank 1162: the session was 12 June 1939
//   (Hollywood), not 1938; a listing that gives 24 July 1938 for it belongs to Back Bay Shuffle. Rank 1163: the session
//   was 24 July 1938 (New York). Rank 1164: the proposed 1938 is wrong; the Bluebird session was 18 July 1939. Rank 1165:
//   the Decca session was 29 July 1942 (DAHR); one listing says 7 July. Rank 1166: the Decca session was
//   5 September 1941; the Boswell Sisters' "Shout, Sister, Shout" of 1931 shares the title, and whether it is the same
//   melody was not checked. Rank 1167: the Bluebird session was 28 April 1940. Rank 1168: the song is from 1869; the
//   earliest dated recording found is Steve Porter's of 1900 (year only, label not found), not Glenn Miller's of
//   10 April 1939.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1161. Hamp's Boogie Woogie ─────────────────────────────
  {
    id: 'hamps-boogie-woogie',
    rank: 1161,
    title: 'Hamp\'s Boogie Woogie',
    year: 1944,
    music: ['Lionel Hampton', 'Milt Buckner'],
    lyrics: [],
    origin: 'Lionel Hampton\'s boogie-woogie instrumental of 1944, a hit for his orchestra (Wikipedia: number one on the Harlem Hit Parade, with Earl Bostic on alto saxophone). The band first made it a retail record for Decca in New York on 2 March 1944, issued as Decca 18613 with "Chop Chop" on the other side. Wikipedia credits Milt Buckner and Hampton; DAHR names no composer. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Lionel Hampton and His Orchestra',
      recorded: '1944-03-02',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet; its pages refused direct fetching) lists Decca matrix 71828, "Hamp\'s boogie woogie", recorded 3/2/1944 (2 March) in New York and issued on Decca 18613, coupled with "Chop Chop" (matrix 71826). No earlier recording of this melody under this or another title was found. A Copacetic discography listing (search snippet) gives the matrix 71828 personnel with Milt Buckner on piano; a second DAHR matrix, 74730 "Hamp\'s boogie woogie No.2", is a later and separate recording. The 1944-45 radio broadcasts and live Carnegie Hall concert of 1945 were not retail records at the time.',
    },
    facts: [
      'Wikipedia: "Hamp\'s Boogie Woogie" is a 1944 instrumental by Milt Buckner and Lionel Hampton; it reached number one on the Harlem Hit Parade and number seven on Billboard\'s 1945 Annual High School Student Survey.',
      'The composer credit is unsettled: Wikipedia names Buckner and Hampton, DAHR\'s Decca 18613 record says "composer not identified", and a Copacetic discography listing credits the arrangement to Frank Davenport (search snippets).',
      'Hampton re-recorded it with a bigger hi-fi band for the Audio Fidelity LP Hamp\'s Big Band (1959); see the research note.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 71828 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000300045' },
      { label: 'DAHR: Decca 18613 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/317770' },
      { label: 'Wikipedia: Hamp\'s Boogie Woogie', url: 'https://en.wikipedia.org/wiki/Hamp%27s_Boogie_Woogie' },
      { label: '45worlds: Hamp\'s Big Band, Audio Fidelity (search snippet)', url: 'https://mail.45worlds.com/vinyl/album/afsd5913' },
      { label: 'MusicWeb International: Hampton, Live at the Blue Note', url: 'https://www.musicweb-international.com/jazz/2005/Hampton_CD83308.htm' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1162. Traffic Jam ─────────────────────────────
  {
    id: 'traffic-jam',
    rank: 1162,
    title: 'Traffic Jam',
    year: 1939,
    music: ['Artie Shaw', 'Teddy McRae'],
    lyrics: [],
    origin: 'Artie Shaw and Teddy McRae\'s up-tempo swing number of 1939, opened by Buddy Rich\'s drums. Shaw\'s band first made it a retail record for Bluebird in Hollywood on 12 June 1939, issued as Bluebird B-10385; it charted on Billboard that year. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Artie Shaw and His Orchestra',
      recorded: '1939-06-12',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix PBS-036268 take 4, recorded 12 June 1939 in Hollywood and issued on Bluebird B-10385; the Victor history card gives a release date of 21 August 1939. A radio broadcast of 30 May 1939 (a Shaw discography via a search summary) is earlier but was not a retail record. One Shaw session listing gives 24 July 1938 and Bluebird B-7759 for this title; that is the session of Back Bay Shuffle (see rank 1163) and was not accepted. No earlier recording of this melody under another title was found.',
    },
    facts: [
      'Credited to Artie Shaw and Teddy McRae; the surname is spelled McCrae, Macrae or McRae across sources.',
      'artieshaw.com (search snippet): the record charted on Billboard in 1939 for six weeks and peaked at number nine; Buddy Rich opens it on drums.',
      'One source says the tune was used in the 1939 film Dancing Co-Ed (search summary; not checked).',
    ],
    sources: [
      { label: 'DAHR: Victor matrix PBS-036268 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200037129' },
      { label: 'DAHR: Bluebird B-10385 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/59027' },
      { label: 'artieshaw.com: Traffic Jam', url: 'https://www.artieshaw.com/songs/traffic-jam/' },
      { label: 'Swing and Beyond: Buddy Rich at 100, 1939 with Artie Shaw', url: 'https://swingandbeyond.com/2017/09/04/buddy-rich-at-100-1939-with-artie-shaw-traffic-jam-shoot-the-rhythm-to-me-john-boy-and-carioca/' },
      { label: 'Syncopated Times: The Glenn Crytzer Orchestra, Ain\'t It Grand?', url: 'https://syncopatedtimes.com/the-glenn-crytzer-orchestra-aint-it-grand' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1163. Back Bay Shuffle ─────────────────────────────
  {
    id: 'back-bay-shuffle',
    rank: 1163,
    title: 'Back Bay Shuffle',
    year: 1938,
    music: ['Artie Shaw', 'Teddy McRae'],
    lyrics: [],
    origin: 'Artie Shaw and Teddy McRae\'s swing number of 1938, named for the Back Bay district of Boston. Shaw\'s band first made it a retail record for Bluebird in New York on 24 July 1938, issued as Bluebird B-7759 with "Any Old Time" on the other side. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Artie Shaw and His Orchestra',
      recorded: '1938-07-24',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix BS-024082 take 1, recorded 24 July 1938 at Victor Studio 2 in New York and issued on Bluebird B-7759; a Florida Atlantic University record gives the same date and a 45worlds snippet gives the release as 24 August 1938. No earlier recording of this melody under another title was found. A 1939 Boston date for a Shaw recording seen in one listing was not tied to this title.',
    },
    facts: [
      'Credited to Teddy McRae and Artie Shaw; the surname is spelled McCrae, Macrae or McRae across sources.',
      'Bluebird B-7759 couples it with "Any Old Time"; DAHR also lists a later Victor 27547 issue in the album set Four Star Favorites (P-85).',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-024082 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200032759' },
      { label: 'DAHR: Bluebird B-7759 (search snippet)', url: 'https://adpprod2.library.ucsb.edu/index.php/objects/refer/63872' },
      { label: '45worlds: Bluebird B-7759 (search snippet)', url: 'https://mail.45worlds.com/78rpm/record/b7759' },
      { label: 'Florida Atlantic University: Back Bay Shuffle record', url: 'https://rsa.fau.edu/album/5967' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1164. Gin Mill Special ─────────────────────────────
  {
    id: 'gin-mill-special',
    rank: 1164,
    title: 'Gin Mill Special',
    year: 1939,
    music: ['Erskine Hawkins', 'Sam Lowe'],
    lyrics: [],
    origin: 'Erskine Hawkins\' swing number of 1939. His orchestra first made it a retail record for Bluebird in New York on 18 July 1939, issued as Bluebird B-10409 on the reverse of "Tuxedo Junction". The proposed date of 1938 was not confirmed: DAHR gives 1939. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Erskine Hawkins and His Orchestra',
      recorded: '1939-07-18',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix BS-038419, recorded 18 July 1939 in Victor Studio 3, New York, issued on Bluebird B-10409 with "Tuxedo Junction". SecondHandSongs gives September 1939, probably the release. No earlier recording of this melody under another title was found, and no 1938 recording of it was found either.',
    },
    facts: [
      'DAHR credits Samuel Lowe and Erskine Hawkins; a Florida Atlantic University record spells the first name "Love".',
      'A 1940 Harvard Crimson review (search snippet) called "Gin Mill Special", on the reverse of Hawkins\' "Tuxedo Junction", the better side.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-038419 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200038282' },
      { label: 'DAHR: Bluebird B-10409 (search snippet)', url: 'https://adpprod2.library.ucsb.edu/index.php/objects/refer/59049' },
      { label: 'Florida Atlantic University: Gin Mill Special record', url: 'https://rsa.fau.edu/album/13504' },
      { label: 'The Harvard Crimson, 1 March 1940: Swing Now', url: 'https://api.thecrimson.com/article/1940/3/1/swing-pnow-that-erskine-hawkins-glenn' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1165. Little John Special ─────────────────────────────
  {
    id: 'little-john-special',
    rank: 1165,
    title: 'Little John Special',
    year: 1942,
    music: ['Lucky Millinder'],
    lyrics: [],
    origin: 'A jump number of Lucky Millinder\'s orchestra, recorded for Decca in New York on 29 July 1942 with Dizzy Gillespie and Bill Doggett in the band. The earliest issue found is on English Brunswick 03406; no US Decca 78 number was found. The composer credit is unsettled (45worlds: Millinder; DAHR: none identified). Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Lucky Millinder and His Orchestra',
      recorded: '1942-07-29',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 71246, recorded 29 July 1942 in New York; the session personnel come from Ruppli (via the DAHR page) and include Dizzy Gillespie, Bill Doggett, Trevor Bacon and Panama Francis. A 45worlds listing dates both sides of English Brunswick 03406 to 7 July 1942; the DAHR date was kept. English Brunswick 03406 couples it with "Mason Flyer" (matrix 71244). No US issue number was found, so the issue is unconfirmed. No earlier recording of this melody under another title was found.',
    },
    facts: [
      'Brunswick (UK) 03406 pairs it with "Mason Flyer"; a 45worlds listing credits Millinder as composer while DAHR names no composer.',
      'Later reissues listed by DAHR include Decca DL7-9242, MCA-1319 and Classics 712 (search snippet).',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 71246 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299359' },
      { label: 'DAHR: Brunswick (UK) 03406 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/332667' },
      { label: '45worlds: Brunswick 03406 (search snippet)', url: 'https://mail.45worlds.com/78rpm/record/03406' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1166. Shout, Sister, Shout ─────────────────────────────
  {
    id: 'shout-sister-shout',
    rank: 1166,
    title: 'Shout, Sister, Shout',
    year: 1941,
    music: ['Bill Doggett'],
    lyrics: ['Lucky Millinder'],
    origin: 'A shout-chorus number sung by Sister Rosetta Tharpe with Lucky Millinder\'s orchestra, recorded for Decca in New York on 5 September 1941 and issued as Decca 18386. The credit is Bill Doggett (music) and Lucky Millinder (words) in most listings, but some name Clarence Williams, Alex Hill and Tim Brymn. The Boswell Sisters recorded a song of the same title for Brunswick in 1931; whether it is the same melody was not checked. Dancers use the Millinder record for Lindy hop.',
    firstRecording: {
      performer: 'Lucky Millinder and His Orchestra with Sister Rosetta Tharpe',
      recorded: '1941-09-05',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 69707 take A, recorded 5 September 1941 in New York, issued on Decca 18386, with Tharpe as vocalist in the session that also produced "Rock Me" (matrix 69709). The Boswell Sisters\' "Shout, Sister, Shout" (Brunswick matrix E36655, 23 April 1931) is earlier and shares the title, but its credit (Brymn, Hill, Williams) differs from the usual Millinder credit and no source says the two are the same melody, so it was not taken as the first recording; a Tiny Bradshaw Decca side of the same title (matrix 38693) is likewise not confirmed to be the same song. This is the open question for this tune.',
    },
    facts: [
      'Most credit databases list Bill Doggett (music) and Lucky Millinder (lyrics); AllMusic and Shazam listings also name Clarence Williams, Alex Hill and Tim Brymn, so the credit is unsettled.',
      'The Boswell Sisters\' 1931 Brunswick record carries the same title; DAHR gives 23 April 1931 (matrix E36655).',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 69707 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000297820' },
      { label: 'DAHR: Sister Rosetta Tharpe (search snippet)', url: 'https://adp.library.ucsb.edu/names/210105' },
      { label: 'DAHR: Brunswick matrix E36655, Boswell Sisters (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000233804' },
      { label: 'DAHR: Decca matrix 38693, Tiny Bradshaw (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000286806' },
      { label: 'MusicFactsDB: Shout, Sister, Shout', url: 'https://musicfactsdb.com/Recording/Index/2679988' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1167. Pennsylvania 6-5000 ─────────────────────────────
  {
    id: 'pennsylvania-6-5000',
    rank: 1167,
    title: 'Pennsylvania 6-5000',
    year: 1940,
    music: ['Jerry Gray'],
    lyrics: ['Carl Sigman'],
    origin: 'Jerry Gray\'s swing number of 1940, named for the telephone number of the Hotel Pennsylvania in New York, where Glenn Miller\'s band played in the Café Rouge. Miller\'s orchestra first made it a retail record for Bluebird in New York on 28 April 1940, issued as Bluebird B-10754; it reached number five on Billboard. Carl Sigman wrote the words. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra',
      recorded: '1940-04-28',
      certainty: 'documented',
      note: 'DAHR (search snippet) lists Victor matrix BS-048963 take 1, recorded 28 April 1940 at Victor Studio 2 (155 East 24th Street), New York, issued on Bluebird B-10754 with "Rug Cutter\'s Swing" and released 14 June 1940. Wikipedia gives the same session. The Andrews Sisters\' Decca record (28 August 1940) is later. No earlier recording of this melody under another title was found.',
    },
    facts: [
      'Wikipedia credits Jerry Gray (music) and Carl Sigman (lyrics); the DAHR Bluebird record names Jerry Gray alone and its matrix entry names no composer.',
      'Billboard (via Wikipedia): number five on 31 August 1940, twelve weeks on the chart.',
      'The title is the telephone number of the Hotel Pennsylvania (Glenn Miller Archives PDF).',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-048963 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200043670' },
      { label: 'DAHR: Bluebird B-10754 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/59381' },
      { label: 'Wikipedia: Pennsylvania 6-5000 (song)', url: 'https://en.wikipedia.org/wiki/Pennsylvania_6-5000_(song)' },
      { label: 'DAHR: Decca matrix 68019, The Andrews Sisters (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000296132' },
      { label: 'Wikipedia: The Glenn Miller Story (soundtrack)', url: 'https://en.wikipedia.org/wiki/The_Glenn_Miller_Story_(soundtrack)' },
      { label: '45worlds: RCA Victor LPM-1948, On Tour with the New Glenn Miller Orchestra (search snippet)', url: 'https://mail.45worlds.com/vinyl/album/lpm1948' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1168. Little Brown Jug ─────────────────────────────
  {
    id: 'little-brown-jug',
    rank: 1168,
    title: 'Little Brown Jug',
    year: 1869,
    music: ['Joseph Winner'],
    lyrics: ['Joseph Winner'],
    origin: 'A drinking song written in 1869 by Joseph Eastburn Winner of Philadelphia, who published it as "Eastburn". The earliest dated recording found is Steve Porter\'s "The Little Brown Jug" of 1900 (year only; the label was not found). Glenn Miller\'s swing version, arranged by Bill Finegan and recorded for Bluebird in New York on 10 April 1939 (Bluebird B-10286), is the one dancers use for Lindy hop; the proposed 1939 record is not the first recording of the song.',
    firstRecording: {
      performer: 'Steve Porter',
      recorded: '1900',
      certainty: 'earliest-known',
      note: 'SecondHandSongs (search snippet; its pages refused fetching, and it is crowd-edited) lists Steve Porter\'s "The Little Brown Jug" as the first known version, July 1900. Wikipedia\'s Steve Porter article says only that "The Little Brown Jug" (1900) sold well, citing Joel Whitburn\'s Pop Memories 1890-1954. Neither names a label, format or catalog number, and DAHR was not found to list it, so the day, the label and whether it was a cylinder are unknown. Wikipedia\'s song article also mentions an undated brown-wax home recording by a mixed chorus in the UCSB cylinder archive (between 1890 and 1928); it is not a dated or issued recording. The earliest dated issue of the melody that DAHR and 45worlds snippets showed is Eugene Jaudas\'s violin medley "Medley of Country Dances" on Edison Amberol 322 (December 1909), which includes it but is later than Porter and is a medley. Glenn Miller\'s record of 10 April 1939 (matrix BS-035732, Bluebird B-10286) is much later.',
    },
    facts: [
      'Wikipedia: written in 1869 by Joseph Eastburn Winner and first published in Philadelphia under the byline "Eastburn".',
      'Glenn Miller\'s Bluebird B-10286 couples it with "Pavanne" (recorded 18 April 1939); 45worlds dates the release to 29 May 1939 (search snippet). The arranger is Bill Finegan.',
      'A Universal-International studio orchestra under Joseph Gershenson recorded it on 1 December 1953 for the soundtrack of The Glenn Miller Story (Decca DL 5519, 1954).',
    ],
    sources: [
      { label: 'SecondHandSongs: Steve Porter, The Little Brown Jug (search snippet)', url: 'https://secondhandsongs.com/performance/432278/all' },
      { label: 'Wikipedia: Steve Porter (singer)', url: 'https://en.wikipedia.org/wiki/Steve_Porter_(singer)' },
      { label: 'Wikipedia: Little Brown Jug (song)', url: 'https://en.wikipedia.org/wiki/Little_Brown_Jug_(song)' },
      { label: 'DAHR: Victor matrix BS-035732 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200036909' },
      { label: 'DAHR: Bluebird B-10286 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/58929' },
      { label: '45worlds: Edison Amberol 322 (search snippet)', url: 'https://mail.45worlds.com/78rpm/record/322' },
      { label: 'Wikipedia: The Glenn Miller Story (soundtrack)', url: 'https://en.wikipedia.org/wiki/The_Glenn_Miller_Story_(soundtrack)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
