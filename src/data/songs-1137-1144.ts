// Swingster catalog, tunes #1137–#1144: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight big-band swing numbers of 1934-1939 that dancers use for Lindy hop: Erskine Hawkins's
// theme (Swing Out), five Jimmie Lunceford sides (For Dancers Only, Rhythm Is Our Business, Lunceford Special, White
// Heat) and three Count Basie sides (Taxi War Dance, Shorty George, Out the Window).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song, album and artist
//   articles, jazzdisco.org (Marty Paich and Contemporary Records pages; it has no Basie, Lunceford or Hawkins pages),
//   the MacEwan FITT collection, Heritage Sounds, Discogs and MusicBrainz search snippets. See
//   research/first-recordings-1137-1144.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz is crowd-edited; dates resting on it alone are flagged in the note.
// - Rank 1137: the proposed date of 1938 is wrong; DAHR dates the first recording 8 April 1939. Rank 1140: the date
//   (14 December 1939) comes from Heritage Sounds and Discogs and is consistent with DAHR's other sides of that
//   session, but no DAHR matrix for the title was found. Rank 1142: the Basie record has two takes; only one issue
//   is known. Rank 1143: the DAHR matrix is Basie's own 1938 side; Lead Belly's Shorty George is a different song.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1137. Swing Out ─────────────────────────────
  {
    id: 'swing-out',
    rank: 1137,
    title: 'Swing Out',
    year: 1939,
    music: ['Erskine Hawkins', 'Avery Parrish'],
    lyrics: [],
    origin: 'Theme song of the trumpeter Erskine Hawkins\'s orchestra, credited to Hawkins and the pianist Avery Parrish (who also arranged it). The band recorded it for Bluebird in New York on 8 April 1939 and later used it as the band\'s theme; dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Erskine Hawkins and His Orchestra',
      recorded: '1939-04-08',
      certainty: 'earliest-known',
      note: 'DAHR (snippet) lists Victor matrix BS-035721, "Swing out (Theme song of Erskine Hawkins)", New York, 8 April 1939, issued on Bluebird B-10224 (flip side Raid the Joint; Discogs gives 3 May 1939). The proposed date of 1938 was not borne out: the band joined Bluebird in 1938 but DAHR places this side in 1939. No earlier recording of the melody, under this or another title, was found.',
    },
    facts: [
      'DAHR credits the tune to Erskine Hawkins and Avery Parrish; a blog says Parrish also wrote the arrangement.',
      'Other records titled Swing Out (Henry "Red" Allen 1929-30, Ben Pollack, Skeets Tolbert, Humphrey Lyttelton, Ella Fitzgerald with Chick Webb) turned up in MusicBrainz; none is shown to be the same tune.',
      'No cover of the Hawkins tune with a sourced date was found.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-035721, Swing out (Theme song of Erskine Hawkins)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200036900' },
      { label: 'DAHR: Bluebird B-10224', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/58872' },
      { label: 'Discogs: Swing Out / Raid the Joint', url: 'https://www.discogs.com/Erskine-Hawkins-And-His-Orchestra-Swing-Out-Raid-The-Joint/release/5392779' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1138. For Dancers Only ─────────────────────────────
  {
    id: 'for-dancers-only',
    rank: 1138,
    title: 'For Dancers Only',
    year: 1937,
    music: ['Sy Oliver', 'Don Raye', 'Vic Schoen'],
    lyrics: [],
    origin: 'Swing number credited to Sy Oliver, Don Raye and Vic Schoen, recorded by the Jimmie Lunceford orchestra for Decca in New York on 26 January 1937. It is one of the band\'s best-known sides and is used by dancers for Lindy hop.',
    firstRecording: {
      performer: 'Jimmie Lunceford and His Orchestra',
      recorded: '1937-01-26',
      certainty: 'earliest-known',
      note: 'DAHR (snippet) lists Decca matrix 62263, take A, New York, 26 January 1937, later on Decca 25334 (coupled with Organ Grinder\'s Swing) and on Brunswick (Germany) A-81374. The original 1937 issue number was not found. No earlier version is known; Bob Crosby\'s Decca side (matrix 66793) is dated 23 October 1939.',
    },
    facts: [
      'DAHR lists no composer for the matrix; Wikipedia album pages credit Sy Oliver, Don Raye and Vic Schoen.',
      'Sy Oliver re-recorded it for Decca on 22 May 1950 (matrix 76397; snippet).',
      'Billy May re-created it on Jimmie Lunceford in Hi-Fi (Capitol, 15-18 June 1957).',
      'Junior Mance (1962, 1983), Shirley Scott (1966) and Victor Feldman (1960-61) recorded jazz versions.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 62263, For dancers only', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290376' },
      { label: 'DAHR: Decca 25334', url: 'https://adp.library.ucsb.edu/index.php/objects/detail/320441/Decca_25334' },
      { label: 'Wikipedia: Happy Time (Junior Mance album)', url: 'https://en.wikipedia.org/wiki/Happy_Time_(Junior_Mance_album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1139. Rhythm Is Our Business ─────────────────────────────
  {
    id: 'rhythm-is-our-business',
    rank: 1139,
    title: 'Rhythm Is Our Business',
    year: 1934,
    music: ['Sammy Cahn', 'Saul Chaplin', 'Jimmie Lunceford'],
    lyrics: ['Sammy Cahn'],
    origin: 'Jimmie Lunceford\'s signature tune, written with Sammy Cahn and Saul Chaplin and recorded for Decca in New York on 18 December 1934, coupled with Star Dust on Decca 369. Other bands covered it within months, and it later gave its name to many tribute albums.',
    firstRecording: {
      performer: 'Jimmie Lunceford and His Orchestra',
      recorded: '1934-12-18',
      certainty: 'earliest-known',
      note: 'DAHR (snippet) lists Decca matrix 39172, take 2, New York, 18 December 1934, issued on Decca 369 with Star Dust. The earliest other versions found are Tom Coakley (Victor, 28 May 1935) and Joe Kennedy (Victor, 14 August 1935), both later. A DAHR listing credits Jean Schwartz as composer on the Kennedy side; this is not reconciled with the Cahn, Chaplin and Lunceford credit.',
    },
    facts: [
      'DAHR: Dudley Nix with the Tom Coakley Orchestra, Victor matrix BS-88976, Camden, 28 May 1935 (Victor 25062; a second date, 19 June 1935, is listed too).',
      'DAHR: Joe Kennedy Rhythm Orchestra, Victor matrix BS-94513, San Antonio, 14 August 1935 (Bluebird B-6233).',
      'DAHR lists further 1930s versions by Roy Newman and his Boys (Brunswick DAL172), Frank Dailey (Victor BS-92027) and the Onyx Club Boys (Decca 39812), without dates read.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 39172, Rhythm is our business', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000287285' },
      { label: 'DAHR: Decca 369', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/309319' },
      { label: 'DAHR: Victor matrix BS-88976, Tom Coakley Orchestra', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200019546' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1140. Lunceford Special ─────────────────────────────
  {
    id: 'lunceford-special',
    rank: 1140,
    title: 'Lunceford Special',
    year: 1939,
    music: ['Eddie Durham'],
    lyrics: [],
    origin: 'Hard-driving instrumental written for the Jimmie Lunceford orchestra (Heritage Sounds credits Eddie Durham; Discogs credits Lunceford as writer and Durham as arranger) and recorded in New York on 14 December 1939 in a session that also produced Uptown Blues and Put It Away. It later lent its name to compilation albums of the band\'s 1939-40 recordings.',
    firstRecording: {
      performer: 'Jimmie Lunceford and His Orchestra',
      recorded: '1939-12-14',
      certainty: 'earliest-known',
      note: 'Heritage Sounds and Discogs give 14 December 1939, New York, and DAHR dates other Columbia sides (Put It Away, Uptown Blues) to the same day. No DAHR matrix page for the title itself was found. The Smithsonian lists a 78 of Lunceford Special with Wham on Vocalion 5326 (not confirmed). No earlier version is known.',
    },
    facts: [
      'Composer credit is disputed: Eddie Durham (Heritage Sounds) versus Jimmie Lunceford as writer with Durham arranging (Discogs). No source naming anyone else was found.',
      'The title gave its name to the Columbia compilation Lunceford Special (GL 104; 1939-40 material).',
      'John Lewis and the American Jazz Orchestra opened their MusicMasters tribute album (1991) with it.',
    ],
    sources: [
      { label: 'Heritage Sounds: Lunceford Special', url: 'https://www.heritagesounds.com/jimmie-lunceford/lunceford-special' },
      { label: 'Discogs: Lunceford Special / White Heat', url: 'https://www.discogs.com/release/4953633-Jimmie-Lunceford-And-His-Orchestra-Lunceford-Special-White-Heat' },
      { label: 'MacEwan FITT collection: Uptown Blues, 14 December 1939 session', url: 'https://fittcollection.macewan.ca/node/29512' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1141. White Heat ─────────────────────────────
  {
    id: 'white-heat',
    rank: 1141,
    title: 'White Heat',
    year: 1934,
    music: ['Will Hudson'],
    lyrics: [],
    origin: 'Fast riff instrumental by the arranger Will Hudson, recorded by the Jimmie Lunceford orchestra for Victor in New York on 26 January 1934, issued on Victor 24586 and Bluebird B-5713. Lunceford remade it on 7 April 1939.',
    firstRecording: {
      performer: 'Jimmie Lunceford and His Orchestra',
      recorded: '1934-01-26',
      certainty: 'earliest-known',
      note: 'DAHR (snippet) lists Victor matrix BS-81324, take 1, New York, 26 January 1934, composer Will Hudson, issued on Victor 24586 (flip side Leaving Me) and Bluebird B-5713. No earlier version is known.',
    },
    facts: [
      'MacEwan FITT collection and a MusicBrainz relationship page date a second Lunceford White Heat to 7 April 1939, New York (matrix 24353-A); it was reissued on Columbia GL 104.',
      'A further FITT entry reportedly dates another take to 9 May 1940; that page was not read, so it is not counted.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-81324, White heat', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200015829' },
      { label: 'DAHR: Bluebird B-5713', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/61795' },
      { label: 'MusicBrainz: Jimmie Lunceford and His Orchestra relationships', url: 'https://musicbrainz.org/artist/7e53bb06-0c45-4942-8a53-15f167d9a079/relationships' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1142. Taxi War Dance ─────────────────────────────
  {
    id: 'taxi-war-dance',
    rank: 1142,
    title: 'Taxi War Dance',
    year: 1939,
    music: ['Count Basie', 'Lester Young'],
    lyrics: [],
    origin: 'Head arrangement for Count Basie\'s orchestra, credited to Basie and Lester Young, recorded for Columbia-Vocalion in New York on 19 March 1939 and issued in April on Vocalion 4748 (coupled with If I Could Be with You). It is built on a few soloists, with Young on tenor saxophone, and became a showcase for his playing.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1939-03-19',
      certainty: 'earliest-known',
      note: 'Mosaic\'s Lester Young/Basie set (seen through search results and a blog) and a Jazz Legends listing give 19 March 1939, New York, with two takes; an alternate take exists. MusicFactsDB gives 19 May 1939, which looks like a month error. Issued on Vocalion 4748. No earlier version is known.',
    },
    facts: [
      'Loren Schoenberg\'s liner notes suggest Young added War to the title, perhaps after Tommy Dorsey\'s Hawaiian War Chant.',
      'Howard Rumsey\'s Lighthouse All-Stars recorded it at Contemporary\'s studio on 2, 9 or 16 October 1956 (jazzdisco.org; 5:46).',
      'Bill Perkins recorded it for Perk Plays Prez on 26-27 June 1995 (AllMusic, snippet).',
    ],
    sources: [
      { label: 'Swing and Beyond: Taxi War Dance (1939)', url: 'https://swingandbeyond.com/2021/11/15/taxi-war-dance1939-count-basie-with-lester-young-dicky-wells-and-buddy-tate/' },
      { label: 'Rate Your Music: If I Could Be With You / Taxi War Dance', url: 'https://rateyourmusic.com/release/single/count-basie-and-his-orchestra/if-i-could-be-with-you-one-hour-tonight-taxi-war-dance/' },
      { label: 'jazzdisco.org: Contemporary Records 3500/7500 series catalog', url: 'https://www.jazzdisco.org/contemporary-records/catalog-3500-7500-series/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1143. Shorty George ─────────────────────────────
  {
    id: 'shorty-george',
    rank: 1143,
    title: 'Shorty George',
    year: 1938,
    music: ['Count Basie', 'Andy Gibson'],
    lyrics: [],
    origin: 'Count Basie riff number recorded for Decca in New York on 16 November 1938 and issued on Decca 2325 (coupled with Thursday). It was later given lyrics by Jon Hendricks and sung by Lambert, Hendricks and Ross with Basie.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1938-11-16',
      certainty: 'earliest-known',
      note: 'DAHR (snippet) lists Decca matrix 64747, New York, 16 November 1938, Decca 2325; Wikipedia\'s Original American Decca Recordings page agrees (2:44). Credit is Basie and Andy Gibson per SecondHandSongs; Wikipedia lists Basie only, jazzdisco.org\'s Paich entry says Basie and Durham. No earlier version is known. Lead Belly\'s Shorty George is a different, folk song.',
    },
    facts: [
      'Marty Paich\'s octet recorded it on 10 November 1955 (jazzdisco.org; Tenors West, 3:15).',
      'Buddy Rich\'s This One\'s for Basie (Norgran, 24-25 August 1956) includes a 5:14 version.',
      'Basie re-recorded it on The Count Basie Story (June-July 1960, 2:56).',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 64747, Shorty George', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000292860' },
      { label: 'Wikipedia: The Original American Decca Recordings', url: 'https://en.wikipedia.org/wiki/The_Original_American_Decca_Recordings' },
      { label: 'SecondHandSongs: Shorty George', url: 'https://secondhandsongs.com/work/257770/all' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1144. Out the Window ─────────────────────────────
  {
    id: 'out-the-window',
    rank: 1144,
    title: 'Out the Window',
    year: 1937,
    music: ['Count Basie', 'Eddie Durham'],
    lyrics: [],
    origin: 'Up-tempo number credited to Count Basie and the trombonist and arranger Eddie Durham, recorded for Decca in New York on 13 October 1937 and issued on Decca 1581. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1937-10-13',
      certainty: 'earliest-known',
      note: 'Wikipedia\'s Original American Decca Recordings page lists the 13 October 1937 New York session (3:08), and DAHR (snippet) lists Decca matrix 62683 on Decca 1581. A Discogs listing says 10 October 1937, which conflicts and is not used. No earlier version is known.',
    },
    facts: [
      'Paul Quinichette recorded it for For Basie (Prestige, 18 October 1957, 7:33).',
      'Basie re-recorded it on The Count Basie Story (June-July 1960, 2:52).',
      'An album titled Basie Reunion (5 September 1958) does not contain it.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 62683, Out the window', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290796' },
      { label: 'Wikipedia: The Original American Decca Recordings', url: 'https://en.wikipedia.org/wiki/The_Original_American_Decca_Recordings' },
      { label: 'Wikipedia: For Basie', url: 'https://en.wikipedia.org/wiki/For_Basie' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
