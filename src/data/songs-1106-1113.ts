// Swingster catalog, tunes #1106–#1113: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). R&B and blues hits of 1951-52 (Charles Brown, Lloyd Glenn, Peppermint Harris, B.B. King,
// Lloyd Price, Little Walter, Eddie Boyd, Ruth Brown) that dancers use for Lindy hop, blues and slow dancing.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song, album and
//   artist articles, Be Bop Wino and Wayback Attack artist pages, the Elvis Presley Music New York sessions page
//   and search-result snippets of DAHR and SecondHandSongs. See research/first-recordings-1106-1113.md for every
//   candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so.
// - Rank 1109 3 O'Clock Blues: Lowell Fulson's June 1946 record is the first recording; B.B. King's 1951 remake is
//   the version dancers know. Rank 1108 is Peppermint Harris's song, not Camille Bob's 1965 song of the same title.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1106. Black Night ─────────────────────────────
  {
    id: 'black-night',
    rank: 1106,
    title: 'Black Night',
    year: 1950,
    music: ['Jessie Mae Robinson'],
    lyrics: [],
    origin: 'Slow minor-key blues recorded by Charles Brown (vocal and piano) with his trio and Maxwell Davis on saxophone at Radio Recorders, Los Angeles, on 21 December 1950 and issued on Aladdin in January 1951. It spent 14 weeks at number one on the R&B chart, a record for that chart, and is a staple of blues and slow dancing.',
    firstRecording: {
      performer: 'Charles Brown',
      recorded: '1950-12-21',
      certainty: 'documented',
      note: 'Wikipedia dates the session to 21 December 1950 at Radio Recorders, Los Angeles; the single came out on Aladdin in January 1951 (B-side Once There Lived a Fool). No earlier version is known.',
    },
    facts: [
      'Wikipedia: the song is credited to Jessie Mae Robinson, but the author Steve Sullivan says Charles Brown is believed to have written it.',
      'Wikipedia: it was Brown\'s second number one on the Billboard R&B chart and stayed there 14 weeks, longer than any other single on that chart.',
      'The Blues Foundation inducted it into its Hall of Fame in 2005 as a Classic of Blues Recording.',
      'Brown remade it in 1971 for Blues \'n\' Brown (issued 1972).',
      'Muddy Waters cut it at Ter Mar in Chicago on 22-23 June 1966 for Muddy, Brass & the Blues (Chess LP 1507, Gene Barge tenor saxophone, Otis Spann piano, James Cotton harmonica); Buddy Guy\'s 7:42 version is on Damn Right, I\'ve Got the Blues (1991).',
      'Not Deep Purple\'s 1970 song of the same title.',
    ],
    sources: [
      { label: 'Wikipedia: Black Night (Charles Brown song)', url: 'https://en.wikipedia.org/wiki/Black_Night_(Charles_Brown_song)' },
      { label: 'Wikipedia: Muddy, Brass & the Blues', url: 'https://en.wikipedia.org/wiki/Muddy,_Brass_%26_the_Blues' },
      { label: 'Wikipedia: Damn Right, I\'ve Got the Blues', url: 'https://en.wikipedia.org/wiki/Damn_Right,_I%27ve_Got_the_Blues' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1107. Chica Boo ─────────────────────────────
  {
    id: 'chica-boo',
    rank: 1107,
    title: 'Chica Boo',
    year: 1951,
    music: [],
    lyrics: [],
    origin: 'Piano-led R&B instrumental by Lloyd Glenn with bongos by Earl Burton, recorded in Los Angeles in 1950-51 and issued on Swing Time 254 in March 1951 (backed with Jungle Town Jubilee). It reached number one on the R&B chart in June 1951 and is a lively dance favourite.',
    firstRecording: {
      performer: 'Lloyd Glenn',
      recorded: '1951',
      certainty: 'documented',
      note: 'A Be Bop Wino post on the Swing Time LP lists the piano, Billy Hadnott bass, Bob Harvey drums and Earl Burton bongos session as Los Angeles, 1950-51, and the single as Swing Time 254, March 1951 (45worlds also lists the 78). No exact session day was found; no earlier version is known.',
    },
    facts: [
      'Wikipedia: Chica Boo reached number one on the R&B chart in June 1951, following Old Time Shuffle Blues (number 3 in 1950).',
      'A Be Bop Wino post names Glenn piano, Billy Hadnott bass, Bob Harvey drums and Earl Burton bongos for the track, which appears on the Swing Time LP Lloyd Glenn Presents All Time Favorites.',
      'King acquired the Swing Time masters and later reissued it as King 15042 (date unknown), per the same post.',
      'Wikipedia lists a 1956 Aladdin album titled Chica-Boo and a 1994 Night Train International album with the same title; whether the 1956 tracks are remakes was not confirmed.',
      'Wikipedia: Glenn was a Swing Time A&R man from 1949 and played on B.B. King\'s 1960 album My Kind of Blues.',
    ],
    sources: [
      { label: 'Wikipedia: Lloyd Glenn', url: 'https://en.wikipedia.org/wiki/Lloyd_Glenn' },
      { label: 'Be Bop Wino: Lloyd Glenn Presents All Time Favorites', url: 'https://bebopwinorip.blogspot.com/2020/02/lloyd-glenn-presents-all-time-favorites.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1108. I Got Loaded ─────────────────────────────
  {
    id: 'i-got-loaded',
    rank: 1108,
    title: 'I Got Loaded',
    year: 1951,
    music: ['Peppermint Harris'],
    lyrics: [],
    origin: 'Aladdin R&B hit by the Houston singer Peppermint Harris, recorded in 1951 with Maxwell Davis arranging and released in September 1951; it reached number one on the R&B chart. It is not the 1965 Camille Bob song of the same title that Los Lobos and Little Bob and the Lollipops recorded.',
    firstRecording: {
      performer: 'Peppermint Harris',
      recorded: '1951',
      certainty: 'documented',
      note: 'Wikipedia dates the recording to 1951 and the Aladdin single to September 1951 (B-side It\'s You, Yes, It\'s You); no exact session day was found. No earlier version is known.',
    },
    facts: [
      'Wikipedia: the single peaked at number one on the U.S. R&B chart and was Harris\'s second and final chart hit; length 2:28.',
      'waybackattack\'s Harris biography credits Maxwell Davis with the musical backing at his Aladdin sessions, the first of which were in June 1951.',
      'Wikipedia has a separate article for Camille Bob\'s unrelated 1965 song I Got Loaded (Los Lobos\'s 1984 cover is of that one); those versions are not candidates here.',
    ],
    sources: [
      { label: 'Wikipedia: I Got Loaded (Peppermint Harris song)', url: 'https://en.wikipedia.org/wiki/I_Got_Loaded_(Peppermint_Harris_song)' },
      { label: 'Wayback Attack: Peppermint Harris', url: 'https://waybackattack.com/harrispeppermint.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1109. 3 O'Clock Blues ─────────────────────────────
  {
    id: '3-oclock-blues',
    rank: 1109,
    title: '3 O\'Clock Blues',
    year: 1946,
    music: ['Lowell Fulson'],
    lyrics: [],
    origin: 'Slow twelve-bar blues written by Lowell Fulson and first recorded by him in Oakland in June 1946 (released 1948 on Down Town and Down Beat). B.B. King\'s remake, recorded around September 1951 in a Memphis YMCA room and issued on RPM in December 1951, spent five weeks at number one on the R&B chart and made him a national name; that is the version dancers know.',
    firstRecording: {
      performer: 'Lowell Fulson',
      recorded: '1946-06',
      certainty: 'documented',
      note: 'Wikipedia\'s Three O\'Clock Blues article dates Fulson\'s recording to June 1946 in Oakland, at his first session for producer Bob Geddins, released in 1948 (reached number 6 on the R&B chart). B.B. King\'s famous version came five years later. A 1938 Monkey Joe record of the same title is a different song.',
    },
    facts: [
      'Wikipedia: Fulson recorded it in June 1946 in Oakland and it was released in 1948, reaching number 6 on the R&B chart as his first hit.',
      'Wikipedia: King recorded it about September 1951 in an improvised studio in a Memphis YMCA with Ike Turner on piano and Evelyn Young on saxophone; RPM released it in December 1951 and it hit number one for five weeks.',
      'It appeared on King\'s first LP Singin\' the Blues (Crown, 1957).',
      'The 1951 record entered the Grammy Hall of Fame in 2014.',
      'B.B. King and Eric Clapton recorded it again for Riding with the King (released June 2000; 8:36 on the album, credited to Fulson).',
    ],
    sources: [
      { label: 'Wikipedia: 3 O\'Clock Blues', url: 'https://en.wikipedia.org/wiki/Three_O%27Clock_Blues' },
      { label: 'Wikipedia: Singin\' the Blues', url: 'https://en.wikipedia.org/wiki/Singin%27_the_Blues' },
      { label: 'Wikipedia: Riding with the King (album)', url: 'https://en.wikipedia.org/wiki/Riding_with_the_King_(B.B._King_and_Eric_Clapton_album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1110. Lawdy Miss Clawdy ─────────────────────────────
  {
    id: 'lawdy-miss-clawdy',
    rank: 1110,
    title: 'Lawdy Miss Clawdy',
    year: 1952,
    music: ['Lloyd Price'],
    lyrics: [],
    origin: 'New Orleans R&B hit written and recorded by Lloyd Price at J&M Studios, New Orleans, on 13 March 1952 with Dave Bartholomew producing and Fats Domino on piano. Specialty issued it in April 1952; it was number one on the R&B chart for seven weeks and R&B record of the year. Elvis Presley covered it in 1956.',
    firstRecording: {
      performer: 'Lloyd Price',
      recorded: '1952-03-13',
      certainty: 'documented',
      note: 'Wikipedia dates the session to 13 March 1952 at J&M Studios, New Orleans (Dave Bartholomew producing, Fats Domino piano, Earl Palmer drums); released April 1952 on Specialty. It was Price\'s first record.',
    },
    facts: [
      'Wikipedia: Fats Domino sat in on the session and plays the opening piano triplets; the melody derives from Domino\'s 1950 hit The Fat Man.',
      'It reached number one on the R&B chart (seven weeks, 26 weeks on the chart) and was R&B record of the year in Billboard and Cash Box.',
      'Elvis Presley recorded it on 3 February 1956 at RCA\'s New York studio (matrix G2WB 1293), issued on RCA 20-6642/47-6642 as the B-side of Shake, Rattle and Roll.',
      'Wikipedia: Larry Williams, once Price\'s valet, reworked the song in 1958 into Dizzy Miss Lizzy.',
      'The 1995 Rock and Roll Hall of Fame list \'500 Songs That Shaped Rock and Roll\' includes it.',
    ],
    sources: [
      { label: 'Wikipedia: Lawdy Miss Clawdy', url: 'https://en.wikipedia.org/wiki/Lawdy_Miss_Clawdy' },
      { label: 'Elvis Presley Music: The New York Sessions 1956', url: 'https://www.elvispresleymusic.com.au/elvis-presley-new-york-sessions.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1111. Juke ─────────────────────────────
  {
    id: 'juke',
    rank: 1111,
    title: 'Juke',
    year: 1952,
    music: ['Little Walter'],
    lyrics: [],
    origin: 'Harmonica instrumental by Walter Jacobs (Little Walter), recorded in Chicago on 12 May 1952 with Muddy Waters\'s band and released on Checker 758 in summer 1952. It was number one on the R&B chart for eight weeks, the only harmonica instrumental to do so, and launched his solo career.',
    firstRecording: {
      performer: 'Little Walter',
      recorded: '1952-05-12',
      certainty: 'documented',
      note: 'Wikipedia dates the session to 12 May 1952 at Universal Recording, Chicago, with Muddy Waters\'s band; the session log titled it Your Pat Will Play; Checker 758, summer 1952. Wikipedia notes similar riffs on Snooky Pryor\'s 1948 Snooky and Moody\'s Boogie and Louis Armstrong\'s 1941 Leap Frog.',
    },
    facts: [
      'Wikipedia: it ran 2:44, was recorded at the start of the session, and was number one for eight weeks on the R&B chart (20 weeks on it in total).',
      'It was Chess\'s biggest hit up to then; Little Walter left Muddy Waters to front his own band, first called the Jukes.',
      'The Blues Foundation Hall of Fame inducted it in 1986 and the Grammy Hall of Fame in 2008.',
      'A very different second take stayed unissued for over forty years.',
      'Wikipedia names Big Walter Horton, James Cotton, Billy Branch, Paul Butterfield and Carey Bell among those who recorded it; a SecondHandSongs snippet lists Horton in 1970 and Cotton live in 1988.',
    ],
    sources: [
      { label: 'Wikipedia: Juke (instrumental)', url: 'https://en.wikipedia.org/wiki/Juke_(instrumental)' },
      { label: 'Wikipedia: Little Walter discography', url: 'https://en.wikipedia.org/wiki/Little_Walter_discography' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1112. Five Long Years ─────────────────────────────
  {
    id: 'five-long-years',
    rank: 1112,
    title: 'Five Long Years',
    year: 1952,
    music: ['Eddie Boyd'],
    lyrics: [],
    origin: 'Twelve-bar slow blues in 12/8 written and recorded by the Chicago pianist Eddie Boyd with Ernest Cotton on tenor saxophone, L. C. McKinley on guitar, Alfred Elkins on bass and Percy Walker on drums, recorded in May-June 1952 and issued on J.O.B. in July 1952. It topped the R&B chart and became a postwar blues standard.',
    firstRecording: {
      performer: 'Eddie Boyd',
      recorded: '1952-05',
      certainty: 'documented',
      note: 'Wikipedia gives May-June 1952 at Modern Recording, Chicago; a search snippet says May 1952. Boyd reportedly paid for the session himself and sold the master to J.O.B. Records (7-inch single July 1952, B-side Blue Coat Man). No earlier version is known.',
    },
    facts: [
      'Wikipedia: Boyd\'s record topped the Billboard R&B chart (seven weeks per a search snippet) and the song entered the Blues Hall of Fame in 2011; length 2:41.',
      'Junior Parker\'s version reached number 13 on the R&B chart in 1959.',
      'The Yardbirds with Eric Clapton recorded it at the Marquee Club, London, on 20 March 1964 for Five Live Yardbirds (released 4 December 1964).',
      'B.B. King\'s version, a 1965 recording first issued on The Jungle, is also on Guess Who (1972, 5:19); Buddy Guy\'s 8:23 version is on Damn Right, I\'ve Got the Blues (1991).',
      'Clapton recorded it again for From the Cradle (1994, Olympic Studios, 4:47).',
    ],
    sources: [
      { label: 'Wikipedia: Five Long Years', url: 'https://en.wikipedia.org/wiki/Five_Long_Years' },
      { label: 'Wikipedia: Five Live Yardbirds', url: 'https://en.wikipedia.org/wiki/Five_Live_Yardbirds' },
      { label: 'Wikipedia: From the Cradle', url: 'https://en.wikipedia.org/wiki/From_the_Cradle' },
      { label: 'Wikipedia: Guess Who (B.B. King album)', url: 'https://en.wikipedia.org/wiki/Guess_Who_(B.B._King_album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1113. 5-10-15 Hours ─────────────────────────────
  {
    id: '5-10-15-hours',
    rank: 1113,
    title: '5-10-15 Hours',
    year: 1952,
    music: ['Rudy Toombs'],
    lyrics: [],
    origin: 'R&B blues written by Rudy Toombs and recorded by Ruth Brown for Atlantic in New York on 13 February 1952 (matrix 804), released March 1952. It was number one on both the best-seller and jukebox R&B charts and is a signature record for dancers.',
    firstRecording: {
      performer: 'Ruth Brown',
      recorded: '1952-02-13',
      certainty: 'documented',
      note: 'Wikipedia dates the session to 13 February 1952 at Atlantic Studios, New York (Ahmet Ertegun and Herb Abramson producing; Vann Walls piano, Willis Jackson tenor saxophone, Connie Kay drums); a DAHR snippet lists it as Atlantic matrix 804. Released March 1952 (B-side Be Anything (But Be Mine)).',
    },
    facts: [
      'Wikipedia: Toombs first called it 5-10-15 Minutes; Herb Abramson suggested Hours because Billy Ward and the Dominoes\' Sixty-Minute Man had made minutes sound modest.',
      'It was number one on Billboard\'s best-seller and jukebox R&B charts in 1952 (a search snippet says it reached number one on 3 May and stayed seven weeks).',
      'Cash Box praised its dramatic arrangement, with a muted trumpet in the backing.',
      'The record runs 2:59; the trumpet, baritone/other saxophone, guitar and bass players are not identified.',
      'A database listing names Ry Cooder and David Lindley (vocal: Rosanne Lindley) among covers, undated; no sourced date for any cover was found.',
    ],
    sources: [
      { label: 'Wikipedia: 5-10-15 Hours', url: 'https://en.wikipedia.org/wiki/5-10-15_Hours' },
      { label: 'DAHR: Atlantic matrix 804 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000494951' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
