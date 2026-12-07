// Swingster catalog, tunes #1074–#1081: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Louis Jordan's jump-blues hits of 1945–50, Erskine Hawkins's Tippin' In and Lucky
// Millinder's Who Threw the Whiskey in the Well, all still used by dancers (Lindy hop, Balboa, slow dancing).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song, album and
//   discography articles and search-result snippets of the UCSB Discography of American Historical Recordings
//   (DAHR; direct fetches answer 405). See research/first-recordings-1074-1081.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - Rank 1075 first recorded as He Had It Coming by its composer Wilmoth Houdini (1939), and rank 1081 was
//   first recorded by Freddie Fisher in 1941, both earlier than the hit versions.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1074. Don't Worry 'bout That Mule ─────────────────────────────
  {
    id: 'dont-worry-bout-that-mule',
    rank: 1074,
    title: 'Don\'t Worry \'bout That Mule',
    year: 1945,
    music: ['Charles Stewart', 'William Davis', 'Duke Groner', 'Fleecie Moore'],
    lyrics: [],
    origin: 'Jump-blues novelty about a mule, credited to four writers including Fleecie Moore, Louis Jordan\'s wife. Louis Jordan and his Tympany Five recorded it for Decca in July 1945 and it was issued on Decca 18734 backed with Buzz Me; it went to number one on the race-records chart.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1945-07-18',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix 72982, Don\'t worry \'bout that mule, by Louis Jordan and his Tympany Five, taken on 18 July 1945 (read through a search snippet) and issued on Decca 18734; the Wikipedia Louis Jordan discography gives the same date. No earlier version is known.',
    },
    facts: [
      'Wikipedia attributes the song to Charles Stewart, William Davis, Duke Groner and Fleecie Moore; Jordan\'s biographer Stephen Koch calls the partial credit to Jordan\'s wife Fleecie Moore "a publishing and tax dodge gone awry".',
      'Decca 18734 was recorded in July 1945 and released in December 1945, with Buzz Me on the B-side (Wikipedia).',
      'It reached number one on Billboard\'s race-records chart, stayed 11 weeks, and was number 11 on the most-played race records of 1946.',
      'Jordan and the Tympany Five performed it in the films Beware (1946) and Swing Parade of 1946.',
      'No cover version with a sourced date was found; Wikipedia lists none.',
    ],
    sources: [
      { label: 'Wikipedia: Don\'t Worry \'Bout That Mule', url: 'https://en.wikipedia.org/wiki/Don%27t_Worry_%27Bout_That_Mule' },
      { label: 'DAHR: Decca matrix 72982, Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301199' },
      { label: 'Wikipedia: Louis Jordan discography', url: 'https://en.wikipedia.org/wiki/Louis_Jordan_discography' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1075. Stone Cold Dead in the Market ─────────────────────────────
  {
    id: 'stone-cold-dead-in-the-market',
    rank: 1075,
    title: 'Stone Cold Dead in the Market (He Had It Coming)',
    year: 1939,
    music: ['Wilmoth Houdini'],
    lyrics: ['Wilmoth Houdini'],
    origin: 'Calypso murder-comedy written by the Trinidadian singer Wilmoth Houdini, who recorded it in New York in 1939 as He Had It Coming. Ella Fitzgerald and Louis Jordan\'s Decca duet of 1945 made it a hit, topping the R&B charts, and is the version dancers know.',
    firstRecording: {
      performer: 'Wilmoth Houdini and His Royal Calypso Orchestra (as He Had It Coming)',
      recorded: '1939',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 66528, He had it coming, by Wilmoth Houdini and his Royal Calypso Orchestra (read through a search snippet, which showed no take date). The neighbouring matrices 66523 and 66527 are dated 11 September 1939 in New York, so this was probably the same session, but that is an inference; a TIME archive piece also says Houdini recorded it himself in 1939. Same song, issued as He Had It Coming. The Fitzgerald and Jordan record followed in 1945.',
    },
    facts: [
      'Wikipedia credits the song to Wilmoth Houdini, who first titled it He Had It Coming, and dates its writing to 1939.',
      'The lyrics are a dark joke: a wife kills her husband with a rolling pin after he comes home drunk and beats her, and he narrates from beyond the grave.',
      'Louis Jordan\'s version with Ella Fitzgerald was the first of five of his singles to reach number one on the R&B Juke Box chart, and it reached number seven on the pop chart even though NBC and ABC banned it (Wikipedia).',
      'DAHR dates the Decca session (matrix 73073) to 8 October 1945; Wikipedia\'s Jordan discography says 9 October and the article says 1946, which is the release year.',
      'Billy May\'s orchestra with the Four King Sisters recorded it for Victor on 2 July 1946, and Maya Angelou sang it on her 1957 album Miss Calypso.',
    ],
    sources: [
      { label: 'Wikipedia: Stone Cold Dead in the Market (He Had It Coming)', url: 'https://en.wikipedia.org/wiki/Stone_Cold_Dead_in_the_Market_(He_Had_It_Coming)' },
      { label: 'DAHR: Decca matrix 66528, Wilmoth Houdini (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000294641' },
      { label: 'DAHR: Decca matrix 73073, Ella Fitzgerald and Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301290' },
      { label: 'DAHR: Victor matrix D6VB-2088, Billy May Orchestra and Four King Sisters (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300007198' },
      { label: 'Wikipedia: Miss Calypso', url: 'https://en.wikipedia.org/wiki/Miss_Calypso' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1076. Ain't That Just Like a Woman ─────────────────────────────
  {
    id: 'aint-that-just-like-a-woman',
    rank: 1076,
    title: 'Ain\'t That Just Like a Woman (They\'ll Do It Every Time)',
    year: 1946,
    music: ['Claude Demetrius', 'Fleecie Moore'],
    lyrics: ['Claude Demetrius', 'Fleecie Moore'],
    origin: 'Jump-blues song of 1946 by Claude Demetrius and Fleecie Moore, recorded by Louis Jordan and his Tympany Five for Decca with the guitarist Carl Hogan added to the band. It topped the R&B jukebox chart and its guitar intro is the one Chuck Berry borrowed for Johnny B. Goode.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1946-01-23',
      certainty: 'documented',
      note: 'Wikipedia gives the session as New York, 23 January 1946, with Carl Hogan added on guitar; DAHR lists the matrix (Decca 73306) in the same run. No earlier version is known.',
    },
    facts: [
      'Wikipedia describes it as a jump-blues song first recorded by Louis Jordan, written by Claude Demetrius and Fleecie Moore.',
      'It spent two weeks at number one on the R&B jukebox chart and peaked at number 17 on the pop chart.',
      'Chuck Berry copied the guitar intro of Carl Hogan\'s playing on this record for Johnny B. Goode (1958).',
      'Pat Flowers and his Rhythm recorded it for Victor on 15 July 1946 (DAHR snippet), in New York.',
      'Fats Domino\'s version was a 1961 single that reached number 33 on the Hot 100, and B.B. King sang it on his 1999 Louis Jordan tribute album Let the Good Times Roll.',
    ],
    sources: [
      { label: 'Wikipedia: Ain\'t That Just Like a Woman (They\'ll Do It Every Time)', url: 'https://en.wikipedia.org/wiki/Ain%27t_That_Just_Like_a_Woman_(They%27ll_Do_It_Every_Time)' },
      { label: 'DAHR: Decca matrix 73306, Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301523' },
      { label: 'DAHR: Victor matrix D6VB-2481, Pat Flowers (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300007418' },
      { label: 'Wikipedia: Let the Good Times Roll (B.B. King album)', url: 'https://en.wikipedia.org/wiki/Let_the_Good_Times_Roll_(album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1077. Texas and Pacific ─────────────────────────────
  {
    id: 'texas-and-pacific',
    rank: 1077,
    title: 'Texas and Pacific',
    year: 1947,
    music: ['Jack Wolf Fine', 'Joseph E. Hirsch'],
    lyrics: ['Jack Wolf Fine', 'Joseph E. Hirsch'],
    origin: 'Railway jump blues by Jack Wolf Fine and Joseph E. Hirsch about a ride on the Texas and Pacific line, recorded by Louis Jordan and his Tympany Five for Decca in October 1946 and issued in 1947 on Decca 23810 backed with I Like \'Em Fat Like That. It went to number one on the race-records chart and was heard in the 1947 film Reet, Petite, and Gone.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1946-10-10',
      certainty: 'documented',
      note: 'The Wikipedia Louis Jordan discography dates the Decca 23810 session to 10 October 1946 (the song article marks the date "citation needed"); DAHR lists the matrix (Decca 73717, read through a search snippet) and the other side of Decca 24448, matrix 73716, as 10 October 1946. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Jack Wolf Fine and Joseph E. Hirsch and gives the length as 3:12.',
      'It reached number one on the race-records chart, stayed 15 weeks on it, peaked at number 20 on the pop chart, and was number 8 among the most-played race records of 1947.',
      'DAHR\'s personnel for the session are Aaron Izenhall trumpet, Louis Jordan alto saxophone and vocal, James Wright tenor saxophone, Wild Bill Davis piano, Carl Hogan guitar, Jesse Simpkins bass and Joe Morris drums (snippet).',
      'Jordan and the Tympany Five performed it in the 1947 film Reet, Petite, and Gone.',
      'No cover version with a sourced date was found.',
    ],
    sources: [
      { label: 'Wikipedia: Texas and Pacific (song)', url: 'https://en.wikipedia.org/wiki/Texas_and_Pacific_(song)' },
      { label: 'DAHR: Decca matrix 73717, Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301934' },
      { label: 'Wikipedia: Louis Jordan discography', url: 'https://en.wikipedia.org/wiki/Louis_Jordan_discography' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1078. Run Joe ─────────────────────────────
  {
    id: 'run-joe',
    rank: 1078,
    title: 'Run Joe',
    year: 1947,
    music: ['Joe Willoughby', 'Louis Jordan', 'Walt Merrick'],
    lyrics: ['Joe Willoughby', 'Louis Jordan', 'Walt Merrick'],
    origin: 'Calypso-flavoured jump blues credited to Joe Willoughby, Louis Jordan and Walt Merrick, recorded by Louis Jordan and his Tympany Five with the Calypso Boys on maracas and claves on 23 April 1947 and issued in 1948 on Decca 24448. It went to number one on the race-records chart.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1947-04-23',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix 73886, Run Joe, taken in New York on 23 April 1947 and issued on Decca 24448 (read through a search snippet); the Wikipedia Louis Jordan discography gives the same date. The chart list dates the tune 1948, the release year. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Joe Willoughby, Louis Jordan and Walt Merrick; it was recorded in April 1947 and released in 1948 on Decca 24448-A (B-side All for the Love of Lil), running 3:27.',
      'It peaked at number one on Billboard\'s race-records chart, reached number 23 on the pop chart, and was number 9 among the top-selling race records of 1948.',
      'DAHR names the Calypso Boys on maracas and claves for the session (snippet).',
      'Chuck Brown and the Soul Searchers made a go-go remake of it on the live album Go Go Swing Live (1986); at 8:54 it was the longest track and was also issued as a single.',
    ],
    sources: [
      { label: 'Wikipedia: Run Joe', url: 'https://en.wikipedia.org/wiki/Run_Joe' },
      { label: 'DAHR: Decca matrix 73886, Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000302103' },
      { label: 'Wikipedia: Go Go Swing Live', url: 'https://en.wikipedia.org/wiki/Go_Go_Swing_Live' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1079. Blue Light Boogie ─────────────────────────────
  {
    id: 'blue-light-boogie',
    rank: 1079,
    title: 'Blue Light Boogie',
    year: 1950,
    music: ['Jessie Mae Robinson', 'Louis Jordan'],
    lyrics: ['Jessie Mae Robinson', 'Louis Jordan'],
    origin: 'Slow boogie blues credited to Jessie Mae Robinson and Louis Jordan, recorded by Louis Jordan and his Tympany Five for Decca in June 1950 and issued on Decca 27114 as a two-part 78, part 1 on side A and part 2 on side B. It reached number four on the R&B chart.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1950-06',
      certainty: 'documented',
      note: 'DAHR lists Decca matrices 76542 and 76543 (Blue light boogie, parts 1 and 2) on 26 June 1950 in New York (read through a search snippet); the Wikipedia Louis Jordan discography gives 25 June, so only the month is given. Issued as Decca 27114. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Jessie Mae Robinson and Louis Jordan and gives the two-part record a running time of 5:30.',
      'It peaked at number 4 on the R&B chart, was number 8 on Billboard\'s 1950 year-end list of top-selling R&B records and number 9 on jukebox plays.',
      'DAHR also holds a later Jordan remake (Decca matrix 120080), so the original two-part 78 and the remake should not be confused.',
      'Taj Mahal recorded it in Los Angeles in 1993 with Ian McLagan on piano, and put it on his 1999 compilation Blue Light Boogie (Private Music).',
      'Frankie Lee Sims reworked its tune as She Likes to Boogie Real Low, and Johnny Winter covered that version (search snippet).',
    ],
    sources: [
      { label: 'Wikipedia: Blue Light Boogie (song)', url: 'https://en.wikipedia.org/wiki/Blue_Light_Boogie_(song)' },
      { label: 'DAHR: Decca matrix 76542, Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000304759' },
      { label: 'Wikipedia: Louis Jordan discography', url: 'https://en.wikipedia.org/wiki/Louis_Jordan_discography' },
      { label: 'Taj Mahal: Blue Light Boogie (1999)', url: 'https://tajblues.com/discography/blue-light-boogie' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1080. Tippin' In ─────────────────────────────
  {
    id: 'tippin-in',
    rank: 1080,
    title: 'Tippin\' In',
    year: 1945,
    music: ['Bobby Smith'],
    lyrics: ['Marty Symes'],
    origin: 'Instrumental by the Erskine Hawkins band\'s alto saxophonist Bobby Smith, with a lyric credited to Marty Symes, recorded by Hawkins\'s orchestra for Victor in Chicago in January 1945 and issued on Victor 20-1639 backed with Remember. It was Hawkins\'s biggest pop hit and a slow-dance favourite.',
    firstRecording: {
      performer: 'Erskine Hawkins and His Orchestra',
      recorded: '1945-01-10',
      certainty: 'documented',
      note: 'DAHR lists Victor matrix D5AB-0300, Tippin\' in, by the Erskine Hawkins Orchestra, taken in Chicago on 10 January 1945 and issued on Victor 20-1639 (read through a search snippet). No earlier version is known.',
    },
    facts: [
      'Wikipedia credits music to Robert Lewis "Bobby" Smith and lyrics to Marty Symes; the Victor label data lists only Smith as composer.',
      'The Hawkins single went to number one on the Race Records chart for six non-consecutive weeks and reached number nine on the pop chart, his most successful pop hit.',
      'Ralph Flanagan and his orchestra recorded it for RCA Victor (20-4885) at the Manhattan Center, New York, on 18 July 1952.',
      'Hawkins re-recorded it with a sextet for Decca on 6 July 1960 (DAHR, from Ruppli\'s Decca discography, not systematically reviewed).',
      'DAHR also lists Randy Brooks and Georgie Auld versions for Decca, with no date found.',
    ],
    sources: [
      { label: 'Wikipedia: Tippin\' In', url: 'https://en.wikipedia.org/wiki/Tippin%27_In' },
      { label: 'DAHR: Victor matrix D5AB-0300, Erskine Hawkins (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300002231' },
      { label: 'DAHR: Victor 20-1639', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/16071' },
      { label: 'DAHR: Decca matrix 109337, Erskine Hawkins Sextet (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000327639' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1081. Who Threw the Whiskey in the Well ─────────────────────────────
  {
    id: 'who-threw-the-whiskey-in-the-well',
    rank: 1081,
    title: 'Who Threw the Whiskey in the Well',
    year: 1941,
    music: ['Johnny Brooks'],
    lyrics: ['Eddie DeLange'],
    origin: 'Novelty song by the lyricist Eddie DeLange and Johnny (John Benson) Brooks, first recorded in 1941 by Freddie "Schnickelfritz" Fisher\'s orchestra. Lucky Millinder and his orchestra, with Wynonie Harris singing, recorded it for Decca in 1944 and the 1945 release went to number one on the R&B jukebox chart and number seven on the pop chart.',
    firstRecording: {
      performer: 'Freddie "Schnickelfritz" Fisher and His Orchestra',
      recorded: '1941',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 93759, Who threw the whiskey in the well?, by the Freddie "Schickelfritz" Fisher Orchestra, issued on Decca 4326 and taken in Chicago on 10 May 1941 (read through a search snippet); SecondHandSongs and a blog give 10 November 1941 for the same record, so only the year is given. Millinder\'s better-known version came in 1944.',
    },
    facts: [
      'Wikipedia credits Eddie DeLange and Johnny Brooks (John Benson Brooks).',
      'Millinder\'s Decca 18674 was taken on 25 May 1944 in New York (DAHR snippet) and released in 1945; it was his most successful record on both the pop and R&B charts.',
      'Louis Prima recorded a version soon after Millinder\'s, probably in 1945 for Majestic (search snippets).',
      'Bull Moose Jackson\'s answer song I Know Who Threw the Whiskey in the Well was recorded on 19 December 1945 for Queen; it is a different song.',
      'A snippet of the Millinder record closes Aerosmith\'s song Amazing (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Who Threw the Whiskey in the Well', url: 'https://en.wikipedia.org/wiki/Who_Threw_the_Whiskey_in_the_Well' },
      { label: 'DAHR: Decca matrix 72180, Lucky Millinder (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000300397' },
      { label: 'DAHR: Decca 4326, Freddie Fisher (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/313276' },
      { label: '45worlds: Majestic 7151, Louis Prima (seen through search results)', url: 'https://mail.45worlds.com/78rpm/record/7151us' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
