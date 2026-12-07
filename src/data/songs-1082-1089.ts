// Swingster catalog, tunes #1082–#1089: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Jump-blues and R&B hits of 1944–48 (Cootie Williams with Eddie Vinson, Cecil Gant, Vinson,
// Julia Lee, Bull Moose Jackson, Lonnie Johnson, Sonny Thompson) that dancers use for Lindy hop, Balboa, blues
// and slow dancing.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song, album and
//   discography articles, jazzdisco, a Miracle Records discography and search-result snippets of DAHR and
//   SecondHandSongs (direct fetches of DAHR answered 405 and SecondHandSongs 403). See
//   research/first-recordings-1082-1089.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so.
// - Rank 1088 Tomorrow Night (1939 pop song) was first recorded by Ben Bernie in 1939; Lonnie Johnson's 1947-48 blues
//   record is the version dancers know.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1082. Somebody's Gotta Go ─────────────────────────────
  {
    id: 'somebodys-gotta-go',
    rank: 1082,
    title: 'Somebody\'s Gotta Go',
    year: 1944,
    music: ['Bob Haggart'],
    lyrics: [],
    origin: 'Slow blues sung by the alto saxophonist Eddie "Cleanhead" Vinson with Cootie Williams\'s orchestra, recorded in New York in August 1944 and issued on Hit 7119 backed with \'Round Midnight. It topped the R&B jukebox chart and is a slow-drag favourite of blues dancers; the composer credit is disputed.',
    firstRecording: {
      performer: 'Cootie Williams and His Orchestra (Eddie Vinson, vocal)',
      recorded: '1944-08-22',
      certainty: 'documented',
      note: 'The Wikipedia article for the Classics 827 album (Cootie Williams 1941-1944) lists the track in a New York session of 22 August 1944 with Eddie Vinson on alto saxophone and vocal; it was issued on Hit 7119 (one blog gives 22 October, so the date rests on the discographies). No earlier version of this song is known; Joe Turner\'s and Lonnie Johnson\'s 1941 records titled Somebody\'s Got to Go are different songs.',
    },
    facts: [
      'Wikipedia credits the song to Bob Haggart (taken from the Classics album listing), while Vinson\'s later albums credit Big Bill Broonzy; a blog argues Casey Bill Weldon wrote it.',
      'The Cootie Williams record was released in December 1944 on Hit 7119 and reached number one on the Harlem Hit Parade (the juke box race records chart) in early 1945.',
      'Vinson cut his own version for Mercury with his orchestra on 11 December 1945 (jazzdisco, Mercury 8003, backed with Cherry Red Blues).',
      'Vinson later remade it for the BluesWay album Cherry Red (1967, with Mike Bloomfield) and for the Pablo album I Want a Little Girl (1981).',
      'Cootie Williams\'s 1944 band at the session included Bud Powell on piano and Sam \'The Man\' Taylor on tenor saxophone (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Somebody\'s Gotta Go', url: 'https://en.wikipedia.org/wiki/Somebody%27s_Gotta_Go' },
      { label: 'Wikipedia: Cootie Williams and His Orchestra 1941-1944', url: 'https://en.wikipedia.org/wiki/Cootie_Williams_and_His_Orchestra_1941%E2%80%931944' },
      { label: 'jazzdisco: Mercury Records discography 1945', url: 'https://jazzdisco.org/mercury-records/discography-1945' },
      { label: 'Wikipedia: Cherry Red (album)', url: 'https://en.wikipedia.org/wiki/Cherry_Red_(album)' },
      { label: 'Wikipedia: I Want a Little Girl (Eddie "Cleanhead" Vinson album)', url: 'https://en.wikipedia.org/wiki/I_Want_a_Little_Girl_(Eddie_%22Cleanhead%22_Vinson_album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1083. I Wonder ─────────────────────────────
  {
    id: 'i-wonder',
    rank: 1083,
    title: 'I Wonder',
    year: 1944,
    music: ['Cecil Gant', 'Raymond Leveen'],
    lyrics: ['Cecil Gant', 'Raymond Leveen'],
    origin: 'Slow blues ballad written and sung by the pianist Pvt. Cecil Gant, first recorded in 1944 for the small Bronze label in Los Angeles and remade for Gilt-Edge. It reached number one on the Harlem Hit Parade, was credited by Arnold Shaw with igniting the postwar blues explosion, and was soon covered by Roosevelt Sykes and Louis Armstrong.',
    firstRecording: {
      performer: 'Pvt. Cecil Gant',
      recorded: '1944',
      certainty: 'documented',
      note: 'Wikipedia says Gant recorded the song first for the black-owned Bronze label after a War Bond rally in Los Angeles in 1944, then remade it for Gilt-Edge when it became locally popular; no exact session date is given for either, so only the year is stated. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits the song to Cecil Gant and Raymond Leveen (the Wikipedia infobox misspells the first name Grant).',
      'Gant\'s Gilt-Edge record reached number one on the Harlem Hit Parade, then called the Juke Box Race Records chart, and number 20 on the national pop chart; its B-side, the instrumental Cecil Boogie, reached number five.',
      'Roosevelt Sykes\'s version replaced Gant\'s at number one in February 1945, and Louis Armstrong\'s Decca record, taken in New York on 14 January 1945 (DAHR snippet), reached number three.',
      'Brenda Lee\'s 1963 version was the B-side of My Whole World Is Falling Down and reached number 25 on the Hot 100.',
      'Later versions include Etta Jones (1962), Vikki Carr (1963), Aretha Franklin (1967) and Tony Bennett with k.d. lang (2002).',
    ],
    sources: [
      { label: 'Wikipedia: I Wonder (1944 song)', url: 'https://en.wikipedia.org/wiki/I_Wonder_(1944_song)' },
      { label: 'Wikipedia: Cecil Gant', url: 'https://en.wikipedia.org/wiki/Cecil_Gant' },
      { label: 'DAHR: Decca matrix 72693, Louis Armstrong (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000300910' },
      { label: 'DAHR: Victor matrix D4AB-0347, Roosevelt Sykes (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300000763' },
      { label: 'Wikipedia: Aretha Arrives', url: 'https://en.wikipedia.org/wiki/Aretha_Arrives' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1084. Old Maid Boogie ─────────────────────────────
  {
    id: 'old-maid-boogie',
    rank: 1084,
    title: 'Old Maid Boogie',
    year: 1947,
    music: ['Eddie Vinson'],
    lyrics: [],
    origin: 'Boogie-blues vamp by the alto saxophonist and singer Eddie "Cleanhead" Vinson, recorded in New York for Mercury with a small band and issued on Mercury 8028 backed with Kidney Stew Blues. It was Vinson\'s only number-one record and a lasting jump-blues dance favourite.',
    firstRecording: {
      performer: 'Eddie Vinson and His Orchestra',
      recorded: '1947',
      certainty: 'documented',
      note: 'jazzdisco\'s Mercury 1946 page gives the session (matrices 634-8 to 636-7, Old Maid Boogie on 636-7, issued on Mercury 8028) as New York, November 1946 or 22 January 1947, and the Be Bop Wino blog repeats both dates, so only the year of issue, 1947, is stated. No earlier version is known.',
    },
    facts: [
      'Wikipedia says the record went to number one on the US R&B chart for two weeks and was the most successful of Vinson\'s three releases; its B-side Kidney Stew Blues reached number five a few weeks later.',
      'The band for the session was a small group: John Hunt trumpet, Lee Pope tenor saxophone, Greely Walton baritone saxophone, Earl Van Riper piano, Leonard Swain bass and George Ballard drums (jazzdisco).',
      'Vinson remade it in Paris on 28 March 1969 for the album Kidney Stew Is Fine, with Hal Singer, T-Bone Walker and Jay McShann.',
      'He cut it again in Los Angeles on 29 October 1969 for The Original Cleanhead (BluesTime), produced by Bob Thiele, with Plas Johnson and Joe Pass.',
      'No cover by another artist with a sourced date was found.',
    ],
    sources: [
      { label: 'Wikipedia: Old Maid Boogie', url: 'https://en.wikipedia.org/wiki/Old_Maid_Boogie' },
      { label: 'jazzdisco: Mercury Records discography 1946', url: 'https://jazzdisco.org/mercury-records/discography-1946' },
      { label: 'Be Bop Wino Pages: Eddie Cleanhead Vinson, Oil Man Blues', url: 'https://bebopwinorip.blogspot.com/2017/03/eddie-cleanhead-vinson-oil-man-blues.html' },
      { label: 'Wikipedia: Kidney Stew Is Fine', url: 'https://en.wikipedia.org/wiki/Kidney_Stew_Is_Fine' },
      { label: 'Wikipedia: The Original Cleanhead', url: 'https://en.wikipedia.org/wiki/The_Original_Cleanhead' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1085. (Opportunity Knocks But Once) Snatch and Grab It ─────────────────────────────
  {
    id: 'snatch-and-grab-it',
    rank: 1085,
    title: '(Opportunity Knocks But Once) Snatch and Grab It',
    year: 1947,
    music: ['Sharon A. Pease'],
    lyrics: ['Sharon A. Pease'],
    origin: 'Risque Kansas City blues-novelty written in 1946 by the Chicago pianist and DownBeat columnist Sharon Pease and recorded by the pianist Julia Lee and Her Boy Friends for Capitol, produced by Dave Dexter Jr. Issued as Capitol 40028 in 1947, it spent 12 weeks at number one on the R&B chart, selling largely through jukeboxes because radio found it too suggestive.',
    firstRecording: {
      performer: 'Julia Lee and Her Boy Friends',
      recorded: '1947',
      certainty: 'documented',
      note: 'Wikipedia dates the recording to 1947 without a day, and the UMKC Marr Sound Archives page lists Capitol 40028 under 11 June 1947 (probably the issue date, since Capitol released it that June); Wikipedia\'s Julia Lee article mentions a first Capitol session in Hollywood in August 1946, so only the year is given. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits the song to Sharon A. Pease, who wrote it in 1946.',
      'It reached number one on Billboard\'s R&B chart in 1947 and stayed there for twelve weeks, and sold over 500,000 copies according to NPR.',
      'Julia Lee\'s Capitol sessions were made with Dave Dexter Jr. producing and drew on players such as Benny Carter, Vic Dickenson, Red Norvo and Jay McShann (Wikipedia, no personnel listed for this song).',
      'Freddie Hart\'s 1956 hit Snatch It and Grab It took its title from Lee\'s record but is a different song.',
      'Revival versions by roots and swing bands exist, among them Deke Dickerson and the Ecco-Fonics (1998) (SecondHandSongs snippet).',
    ],
    sources: [
      { label: 'Wikipedia: (Opportunity Knocks But Once) Snatch and Grab It', url: 'https://en.wikipedia.org/wiki/(Opportunity_Knocks_But_Once)_Snatch_and_Grab_It' },
      { label: 'UMKC Marr Sound Archives: Snatch and Grab It', url: 'https://libweb.umkc.edu/spec-col/local627/music/record-labels/snatch-and-grab-it.htm' },
      { label: 'Wikipedia: Julia Lee (musician)', url: 'https://en.wikipedia.org/wiki/Julia_Lee_(musician)' },
      { label: 'NPR: Julia Lee pioneered blues too risque for the radio', url: 'https://www.npr.org/2022/06/11/1104368953/julia-lee-pioneered-blues-too-risque-for-the-radio' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1086. King Size Papa ─────────────────────────────
  {
    id: 'king-size-papa',
    rank: 1086,
    title: 'King Size Papa',
    year: 1947,
    music: ['Benny Carter', 'Paul Vandervoort II'],
    lyrics: ['Benny Carter', 'Paul Vandervoort II'],
    origin: 'Double-entendre blues by Benny Carter (writing as Johnny Gomez) and Paul Vandervoort II, recorded by Julia Lee and Her Boy Friends for Capitol in Hollywood on 11 November 1947 and issued in January 1948 on Capitol Americana 40082. It went to number one on the R&B chart and number 15 on the pop chart.',
    firstRecording: {
      performer: 'Julia Lee and Her Boy Friends',
      recorded: '1947-11-11',
      certainty: 'documented',
      note: 'Wikipedia\'s King Size Papa article gives the recording date as 11 November 1947 and the release as 26 January 1948 (Capitol 40082, B-side When You\'re Smiling), with Julia Lee on piano and vocal, Benny Carter alto saxophone, Dave Cavanaugh tenor saxophone and Vic Dickenson trombone. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Benny Carter (using the pseudonym Johnny Gomez) and Paul Vandervoort II.',
      'It entered the Billboard R&B chart on 14 February 1948 and held number one for more than two months, also reaching number 15 on the pop chart.',
      'Dave Dexter Jr. produced the Capitol session; the band was Julia Lee, Benny Carter, Dave Cavanaugh and Vic Dickenson (Wikipedia).',
      'Lee sang it at the White House Correspondents\' Association dinner on 5 March 1949, with President Truman present.',
      'Dana Gillespie covered it in 1982 (cover listing, snippet).',
    ],
    sources: [
      { label: 'Wikipedia: King Size Papa', url: 'https://en.wikipedia.org/wiki/King_Size_Papa' },
      { label: 'Wikipedia: Julia Lee (musician)', url: 'https://en.wikipedia.org/wiki/Julia_Lee_(musician)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1087. I Love You Yes I Do ─────────────────────────────
  {
    id: 'i-love-you-yes-i-do',
    rank: 1087,
    title: 'I Love You Yes I Do',
    year: 1947,
    music: ['Henry Glover', 'Sally Nix'],
    lyrics: ['Henry Glover', 'Sally Nix'],
    origin: 'Slow blues-ballad by Henry Glover, King\'s producer and A&R man, and Sally Nix, recorded in New York on 1 August 1947 by Bull Moose Jackson and His Buffalo Bearcats and issued in October 1947 on King 4181. It was Jackson\'s first R&B number one and a crossover hit.',
    firstRecording: {
      performer: 'Bull Moose Jackson and His Buffalo Bearcats',
      recorded: '1947-08-01',
      certainty: 'documented',
      note: 'A discography listing (Honking Duck) gives King 4181A, matrix K5231, as recorded in New York on 1 August 1947 (given as month and year only on that page); Wikipedia says the record came out in October 1947. No earlier version is known; King later lost a 1952 plagiarism suit over its resemblance to Tonight He Sailed Again (a Lucky Millinder record), according to a search snippet.',
    },
    facts: [
      'Wikipedia credits Henry Glover and Sally Nix.',
      'The 1947 original was Jackson\'s first US R&B number one, spending three weeks at the top and reaching number 24 on the pop chart.',
      'Jackson remade it without his band in 1961 on 7 Arts 705; that version reached number 10 on the R&B chart and number 98 on the Hot 100.',
      'James Brown recorded it for King in 1961 (King 5547) and sang it in a medley on Live at the Apollo.',
      'The B-side of the original was Sneaky Pete, cut at the same session.',
    ],
    sources: [
      { label: 'Wikipedia: I Love You Yes I Do', url: 'https://en.wikipedia.org/wiki/I_Love_You,_Yes_I_Do' },
      { label: 'Honking Duck: Bull Moose Jackson discography', url: 'https://www.honkingduck.com/discography/artist/bull_moose_jackson_and_his_buffalo_bearcats' },
      { label: 'Wikipedia: The Amazing James Brown', url: 'https://en.wikipedia.org/wiki/The_Amazing_James_Brown' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1088. Tomorrow Night ─────────────────────────────
  {
    id: 'tomorrow-night',
    rank: 1088,
    title: 'Tomorrow Night',
    year: 1939,
    music: ['Will Grosz'],
    lyrics: ['Sam Coslow'],
    origin: 'Ballad written in 1939 by Sam Coslow and Will (Wilhelm) Grosz, a hit that year for Horace Heidt\'s orchestra. Lonnie Johnson\'s blues recording for Paradise in 1947, released by King in February 1948, topped the R&B chart for seven weeks and became his theme song and the version blues dancers know.',
    firstRecording: {
      performer: 'Ben Bernie and His Orchestra (Don Saxon, vocal)',
      recorded: '1939-08-24',
      certainty: 'earliest-known',
      note: 'Wikipedia\'s Tomorrow Night article dates Ben Bernie\'s Vocalion 5072 to 24 August 1939; Horace Heidt\'s hit version has no date given there and may be earlier or later, so Bernie\'s is the earliest dated record found. Jimmy Dorsey followed on 3 November 1939.',
    },
    facts: [
      'Wikipedia credits Sam Coslow and Will Grosz and says Horace Heidt\'s version was very popular in 1939; Ben Bernie, Jimmy Dorsey, Ozzie Nelson and Henry Russell also recorded it that year.',
      'Lonnie Johnson first recorded it for the Detroit label Paradise in 1947 with Simeon Hatch on piano; King overdubbed a vocal chorus on the master and issued it in February 1948 as King 4201, backed with What a Woman.',
      'It went to number one on the R&B chart for seven non-consecutive weeks and to number 19 on the pop chart.',
      'Elvis Presley cut it at Sun on 10 September 1954 with Scotty Moore; it stayed unreleased until Chet Atkins added overdubs for Elvis for Everyone! (1965).',
      'Bob Dylan sang it on Good as I Been to You (1992) and Patty Griffin on 1000 Kisses (2002).',
    ],
    sources: [
      { label: 'Wikipedia: Tomorrow Night (Coslow and Grosz song)', url: 'https://en.wikipedia.org/wiki/Tomorrow_Night_(Coslow_and_Grosz_song)' },
      { label: 'Wikipedia: Good as I Been to You', url: 'https://en.wikipedia.org/wiki/Good_as_I_Been_to_You' },
      { label: 'Elvis 100%: Tomorrow Night', url: 'https://www.elvis100percent.com/songstomorrownight.htm' },
      { label: 'Vocal Group Harmony: King Records Part Two', url: 'https://vocalgroupharmony.com/7ROWNEW/KingRecordsPartTwo.htm' },
      { label: 'DAHR: Atlantic matrix 1332, LaVern Baker (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000495479' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1089. Long Gone (Parts I and II) ─────────────────────────────
  {
    id: 'long-gone',
    rank: 1089,
    title: 'Long Gone (Parts I and II)',
    year: 1948,
    music: [],
    lyrics: [],
    origin: 'Two-part blues instrumental by the pianist Sonny Thompson with his band the Sharps and Flats, recorded for the Chicago label Miracle in late 1947 and issued as Miracle 126 in March 1948. It spent three weeks at number one on the R&B chart, was Thompson\'s biggest hit, and was a slow-drag staple; King reissued it as King 4438 in 1951.',
    firstRecording: {
      performer: 'Sonny Thompson with the Sharps and Flats',
      recorded: '1947-11',
      certainty: 'documented',
      note: 'Bruce Campbell\'s Miracle Records discography (Clemson) lists Part 1 (matrix UB21985) as c. 5 November 1947 and Part 2 (UB22187, with Eddie Chamblee on tenor saxophone) as c. 27 November 1947, issued as Miracle 126 in about March 1948, so the month is given. No earlier version is known.',
    },
    facts: [
      'Wikipedia names Thompson (piano), Arvid Garrett (guitar) and Eddie Chamblee (tenor saxophone) and says it spent three weeks at number one on the R&B chart, his biggest chart hit.',
      'The two parts were cut at different sessions: Part 1 first, then Part 2 about three weeks later after the band had backed Browley Guy (Clemson discography).',
      'Part 2 features Chamblee\'s tenor saxophone, while Part 1 opens with Garrett\'s guitar riff.',
      'King Records reissued the Miracle masters as King 4438 in 1951 after Thompson signed with King (matrices K9012 and K9013).',
      'No cover versions with a sourced date were found; the composer is not named in the sources read.',
    ],
    sources: [
      { label: 'Wikipedia: Long Gone (instrumental)', url: 'https://en.wikipedia.org/wiki/Long_Gone_(instrumental)' },
      { label: 'Miracle Records discography (Clemson)', url: 'https://campber.people.clemson.edu/miracle.html' },
      { label: 'Spontaneous Lunacy: Sonny Thompson, Long Gone Parts 1 and 2', url: 'https://www.spontaneouslunacy.net/?p=2882' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
