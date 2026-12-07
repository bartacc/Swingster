// Swingster catalog, tunes #1090–#1097: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Jump-blues and R&B hits of 1947–49 (Hal Singer, Dinah Washington, Pee Wee Crayton,
// Red Miller / Amos Milburn, Paul Williams, Charles Brown) that dancers use for Lindy hop, Balboa, blues and slow
// dancing.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song and artist
//   articles, jazzdisco's Savoy and Mercury discographies, the Billie Holiday discography site and search-result
//   snippets of DAHR (direct fetches of DAHR answered 405 and SecondHandSongs 403). See
//   research/first-recordings-1090-1097.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so.
// - Rank 1095 The Hucklebuck uses the melody of Charlie Parker's Now's the Time (rank 354, recorded 1945-11-26), so
//   that earlier recording is its firstRecording; Paul Williams's 1948 record was the first to carry the Hucklebuck
//   title. Rank 1097 Baby Get Lost may have an earlier 1947 Victor record by the Billy Moore Orchestra (unconfirmed).
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1090. Corn Bread ─────────────────────────────
  {
    id: 'corn-bread',
    rank: 1090,
    title: 'Corn Bread',
    year: 1948,
    music: ['Hal Singer'],
    lyrics: [],
    origin: 'Honking-tenor instrumental by the saxophonist Hal Singer, recorded in New York for Savoy in 1948 and issued on Savoy 671 (backed with A Plug for Cliff). It reached number one on the R&B chart in September 1948 and gave Singer his lifelong nickname "Cornbread".',
    firstRecording: {
      performer: 'Hal Singer Sextette (Hal Singer Quintet on the session sheet)',
      recorded: '1948',
      certainty: 'documented',
      note: 'jazzdisco\'s Savoy 1948 page lists Corn Bread (matrix S35-127, Savoy 671) in a Hal Singer Quintet session in New York "circa June 1948" (Milton Larkins trombone, Hal Singer tenor saxophone, Wynton Kelly piano, Franklin Skeete bass, Heywood Jackson drums); no exact day is given, so only the year is stated. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Hal Singer as composer; the single was recorded and released in 1948 on Savoy and was his first R&B chart entry.',
      'Per Wikipedia (citing Whitburn) it reached number one on the R&B chart in September 1948.',
      'jazzdisco lists the sides of the circa-June 1948 session as Swanee River, Jumpin\' in Jack\'s House (unissued), A Plug for Cliff and Corn Bread.',
      'Erskine Hawkins\'s orchestra covered it for Victor on 21 December 1948 (DAHR snippet, matrix D8VB-4090).',
      'Singer\'s own later Prestige album Blue Stompin\' (1959, with Charlie Shavers) includes a track titled Cornbread, dated 1959-02-20 by one crowd-edited MusicBrainz listing.',
    ],
    sources: [
      { label: 'Wikipedia: Corn Bread (instrumental)', url: 'https://en.wikipedia.org/wiki/Corn_Bread_(instrumental)' },
      { label: 'Wikipedia: Hal Singer', url: 'https://en.wikipedia.org/wiki/Hal_Singer' },
      { label: 'jazzdisco: Savoy Records discography 1948', url: 'https://jazzdisco.org/savoy-records/discography-1948' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1091. Am I Asking Too Much ─────────────────────────────
  {
    id: 'am-i-asking-too-much',
    rank: 1091,
    title: 'Am I Asking Too Much',
    year: 1947,
    music: [],
    lyrics: [],
    origin: 'Slow blues ballad recorded by Dinah Washington in Chicago in 1947 with Dave Young\'s orchestra and issued on Mercury 8095 (backed with I Sold My Heart to the Junkman). It reached number one on the R&B chart in 1948 and is a blues and slow-dance favourite.',
    firstRecording: {
      performer: 'Dinah Washington (with Dave Young\'s orchestra)',
      recorded: '1947',
      certainty: 'documented',
      note: 'jazzdisco\'s Mercury 1947 page lists Am I Asking Too Much (matrix 1269-3, Mercury 8095) in an undated 1947 Chicago session with the Dave Young Orchestra; the matrix number falls between the 13 November and 30 December 1947 sessions, but no day is given. No earlier version is known.',
    },
    facts: [
      'The Mercury 8095 record was released in 1947-48; Wikipedia\'s Dinah Washington discography lists it as her 1948 R&B number one.',
      'jazzdisco names the Chicago band as Harry Jackson trumpet, Andrew Gardner alto saxophone, Dave Young tenor saxophone, Rudy Martin piano, Bill Settles bass and Curtis Walker drums.',
      'The composer credit was not confirmed from a readable source (a SecondHandSongs snippet names Fay Whitman and Helen Miller, but the page refused requests), so no composer is listed.',
      'The song shares its Mercury 8095 single with I Sold My Heart to the Junkman.',
      'Dinah Washington\'s Mercury recordings of 1943-51 are collected in the Complete Mercury Master Takes.',
    ],
    sources: [
      { label: 'jazzdisco: Mercury Records discography 1947', url: 'https://jazzdisco.org/mercury-records/discography-1947' },
      { label: 'Wikipedia: Dinah Washington discography', url: 'https://en.wikipedia.org/wiki/Dinah_Washington_discography' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1092. Blues After Hours ─────────────────────────────
  {
    id: 'blues-after-hours',
    rank: 1092,
    title: 'Blues After Hours',
    year: 1948,
    music: ['Pee Wee Crayton'],
    lyrics: [],
    origin: 'Slow instrumental blues for electric guitar by Pee Wee Crayton, recorded in Los Angeles in 1948 at his first session for Modern and issued in October 1948 (backed with I\'m Still in Love with You). It reached number one on the Billboard race records chart. It is a different tune from Erskine Hawkins\'s After Hours.',
    firstRecording: {
      performer: 'Pee Wee Crayton',
      recorded: '1948',
      certainty: 'documented',
      note: 'Wikipedia dates the Modern single to 1948 (released October 1948) with Crayton guitar, Buddy Floyd tenor saxophone, David Lee Johnson piano, Bill Davis bass and Candy Johnson drums; no exact session day is given. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Pee Wee Crayton as songwriter; he said T-Bone Walker inspired it and that he worked it out while playing at the New Orleans Swing Club in San Francisco.',
      'Modern\'s Jules Bihari insisted on recording it at Crayton\'s first session although Crayton said it was unfinished ("Play anything").',
      'Billy Vera calls it a barely disguised takeoff on Erskine Hawkins\'s 1940 instrumental After Hours, played here on electric guitar.',
      'It was Crayton\'s first single and his most successful of three chart entries, and reached number one on Billboard\'s Race Records chart.',
      'A blog list of blues standards names a 1969 version by Clifton Chenier (single secondary source, unconfirmed).',
    ],
    sources: [
      { label: 'Wikipedia: Blues After Hours', url: 'https://en.wikipedia.org/wiki/Blues_After_Hours' },
      { label: 'Wikipedia: Pee Wee Crayton', url: 'https://en.wikipedia.org/wiki/Pee_Wee_Crayton' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1093. Bewildered ─────────────────────────────
  {
    id: 'bewildered',
    rank: 1093,
    title: 'Bewildered',
    year: 1936,
    music: ['Teddy Powell', 'Leonard Whitcup'],
    lyrics: ['Leonard Whitcup', 'Teddy Powell'],
    origin: 'Ballad written in 1936 by Teddy Powell and Leonard Whitcup and a hit for Tommy Dorsey and Jack Leonard in 1938. In 1948 the Red Miller Trio and Amos Milburn each took a bluesy reworking with an altered melody to number one on the R&B chart, which is the version blues and slow dancers use.',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Jack Leonard, vocal)',
      recorded: '1938-02-03',
      certainty: 'earliest-known',
      note: 'A DAHR search snippet dates Victor matrix BS-019620 (issued on Victor 25795) to 3 February 1938; Wikipedia also mentions a 1938 Mildred Bailey record without a date. The 1948 R&B versions are later reworkings.',
    },
    facts: [
      'Wikipedia: written in 1936 by Teddy Powell and Leonard Whitcup; Tommy Dorsey\'s 1938 record was a hit.',
      'In late 1948 the Red Miller Trio (Bullet; Lloyd Glenn piano, Tiny Webb guitar, Ralph Hamilton bass, Robert Harvey drums) and Amos Milburn (Aladdin) each reached number one on the R&B chart, partly tied; both depart from the original melody.',
      'One account says Milburn recorded his version in Chicago on 15 October 1948 while on tour.',
      'It was heavily covered in 1948-49: Lonnie Johnson (King 4261), Billy Eckstine, the Ink Spots (R&B number 4), Joe Medlin and the Three Riffs, the Vocalaires and Hadda Brooks, among others.',
      'James Brown and the Famous Flames recorded it on 30 January 1959 (Beltone Studios, New York); the single of February 1961 reached number 8 R&B and 40 pop.',
    ],
    sources: [
      { label: 'Wikipedia: Bewildered', url: 'https://en.wikipedia.org/wiki/Bewildered' },
      { label: 'Wikipedia: Red Miller (singer)', url: 'https://en.wikipedia.org/wiki/Red_Miller_(singer)' },
      { label: 'DAHR: Victor matrix BS-019620 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200031166' },
      { label: 'Spontaneous Lunacy: Amos Milburn', url: 'https://www.spontaneouslunacy.net/?p=7157' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1094. Roomin' House Boogie ─────────────────────────────
  {
    id: 'roomin-house-boogie',
    rank: 1094,
    title: 'Roomin\' House Boogie',
    year: 1949,
    music: ['Jessie M. Robinson'],
    lyrics: [],
    origin: 'Boogie-woogie piano blues written by Jessie M. Robinson and recorded by Amos Milburn in Los Angeles in July 1949 with a Maxwell Davis band billed as the Aladdin Chicken Shackers; issued on Aladdin 3032 and a number one on the jukebox R&B chart. A fast boogie dancers use for Lindy hop and Balboa.',
    firstRecording: {
      performer: 'Amos Milburn and His Aladdin Chickenshackers',
      recorded: '1949-07-13',
      certainty: 'documented',
      note: 'A liner-note listing for the Chicken Shack Boogie LP gives matrix RR-900 (Aladdin 3032) as recorded in Los Angeles on 13 July 1949, and a Milburn discography blog places it at a Maxwell Davis-led session of the same day, though its layout also mentions a December 1949 date. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Jessie M. Robinson as writer and gives the Aladdin catalogue number as 3032A.',
      'It entered the Billboard R&B charts on 10 September 1949, spent 11 weeks there, and reached number one on the jukebox chart and number two on the sales chart.',
      'It ranked number 25 on the 1950 year-end R&B jukebox list.',
      'Milburn is billed with the Aladdin Chickenshackers, a studio combo led by Maxwell Davis, on this record and on Walkin\' Blues.',
      'No cover version with a sourced date was found; Cab Calloway\'s Cab Jivers cut a Victor title "Rooming House Boogie" on 29 September 1949 (DAHR snippet) whose identity with this tune is unconfirmed.',
    ],
    sources: [
      { label: 'Wikipedia: Roomin\' House Boogie', url: 'https://en.wikipedia.org/wiki/Roomin%27_House_Boogie' },
      { label: 'Spontaneous Lunacy: Amos Milburn discography', url: 'https://www.spontaneouslunacy.net/?p=17196' },
      { label: 'Vinyleers: Amos Milburn, Chicken Shack Boogie (liner-note track listing)', url: 'https://vinyleers.com/en/products/amos-milburn-chicken-shack-boogie-lp-comp-mono-re' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1095. The Hucklebuck ─────────────────────────────
  {
    id: 'the-hucklebuck',
    rank: 1095,
    title: 'The Hucklebuck',
    year: 1948,
    music: ['Andy Gibson'],
    lyrics: ['Roy Alfred'],
    origin: 'Twelve-bar blues riff written by Andy Gibson for Lucky Millinder as "D\'Natural Blues" and built on Charlie Parker\'s 1945 "Now\'s the Time" (rank 354 in this catalog). Paul Williams and His Hucklebuckers recorded it as "The Huckle-Buck" in December 1948; it was number one on the R&B chart for 14 weeks and launched a dance craze, and Roy Alfred\'s lyrics followed in the vocal versions.',
    firstRecording: {
      performer: 'Charlie Parker\'s Re-Boppers (as "Now\'s the Time")',
      recorded: '1945-11-26',
      certainty: 'earliest-known',
      note: 'The Hucklebuck\'s melody is the Parker blues Now\'s the Time, first recorded for Savoy on 26 November 1945 (Miles Davis, Charlie Parker, Curley Russell, Max Roach); it is the earlier recording of the same melody under another title and is already catalogued as rank 354. The first record to carry the Hucklebuck title was Paul Williams and His Hucklebuckers, recorded in New York on 15 December 1948 (Savoy 683, released January 1949), a couple of weeks before Lucky Millinder\'s D\'Natural Blues (RCA Victor, 3 January 1949).',
    },
    facts: [
      'Wikipedia: Andy Gibson wrote the tune for Lucky Millinder as D\'Natural Blues; the tune is strongly influenced by Now\'s the Time, which Parker first recorded in 1945.',
      'Paul Williams recorded it on 15 December 1948 in New York with Teddy Reig producing; Savoy 683 (B-side Hoppin\' John) came out in January 1949, and it was number one on the R&B chart from March 1949 for 14 weeks and reportedly sold half a million copies.',
      'Williams first heard the tune at a Millinder rehearsal and retitled it after audiences at a Devon, Pennsylvania show danced the Hucklebuck to it.',
      'Millinder sued Gibson and the publisher for copyright infringement but dropped the case and kept the rights to D\'Natural Blues.',
      'Roy Milton\'s Specialty record was the first vocal version (R&B number 5); Tommy Dorsey (with Charlie Shavers) reached number 5 and Frank Sinatra number 10 on the pop chart in 1949; Chubby Checker reached number 14 in 1960 and Coast to Coast number 5 in Britain in 1981.',
    ],
    sources: [
      { label: 'Wikipedia: The Hucklebuck', url: 'https://en.wikipedia.org/wiki/The_Hucklebuck' },
      { label: 'Wikipedia: Now\'s the Time (composition)', url: 'https://en.wikipedia.org/wiki/Now%27s_the_Time_(composition)' },
      { label: 'DAHR: Victor matrix D9VB-0017 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300012578' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1096. Trouble Blues ─────────────────────────────
  {
    id: 'trouble-blues',
    rank: 1096,
    title: 'Trouble Blues',
    year: 1949,
    music: ['Charles Brown'],
    lyrics: ['Charles Brown'],
    origin: 'Slow blues by the pianist and singer Charles Brown, recorded with his trio at Radio Recorders in Los Angeles on 14 January 1949 and issued on Aladdin 3024 in March 1949. It was number one on the R&B chart for fifteen weeks, the most successful R&B record of 1949 per Whitburn, and a blues-dance favourite.',
    firstRecording: {
      performer: 'Charles Brown Trio',
      recorded: '1949-01-14',
      certainty: 'documented',
      note: 'Wikipedia\'s Trouble Blues (song) article gives the recording date as 14 January 1949 at Radio Recorders, Los Angeles, issued March 1949 on Aladdin 3024 (backed with Honey Keep Your Mind on Me). Other songs of the same title (Scrapper Blackwell, Brunswick; Sleepy John Estes; Curtis Jones) are different songs.',
    },
    facts: [
      'Wikipedia credits Charles Brown as songwriter and gives the running time as 2:21.',
      'It was the trio\'s most successful single, spending fifteen weeks at number one on the R&B chart.',
      'Joel Whitburn calls it the most successful R&B song of 1949.',
      'Brown remade it for his 1972 album Blues \'n\' Brown (recorded 1971 in Los Angeles per AllMusic; Maxwell Davis started as producer).',
      'Decca recorded a cover with Herman Ray in 1949 (DAHR matrix 74936, undated in the snippet); John Hammond included the title on Trouble No More (1993).',
    ],
    sources: [
      { label: 'Wikipedia: Trouble Blues (song)', url: 'https://en.wikipedia.org/wiki/Trouble_Blues_(song)' },
      { label: 'AllMusic: Blues & Brown', url: 'https://www.allmusic.com/album/blues--brown-mw0000089633' },
      { label: 'Blind Dog Radio: Blues \'n\' Brown', url: 'https://blinddogradio.blogspot.com/2015/07/blues-n-brown-by-charles-brown.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1097. Baby Get Lost ─────────────────────────────
  {
    id: 'baby-get-lost',
    rank: 1097,
    title: 'Baby Get Lost',
    year: 1947,
    music: ['Billy Moore Jr.'],
    lyrics: [],
    origin: 'Blues-edged torch song credited to Billy Moore Jr. (Wikipedia says Leonard Feather wrote it under that name). Dinah Washington recorded it in New York on 4 March 1949 with Teddy Stewart\'s orchestra; Mercury 8148 (July 1949, backed with Long John Blues) was her second R&B number one. Billie Holiday cut it for Decca in August 1949.',
    firstRecording: {
      performer: 'Billy Moore Orchestra (Leslie Scott, vocal)',
      recorded: '1947-01-02',
      certainty: 'earliest-known',
      note: 'A DAHR search snippet dates Victor matrix D7VB-0006, "Baby, get lost" by the Billy Moore Orchestra with Leslie Scott (issued on Victor 20-2141), to 2 January 1947, with Billy Moore as composer. The title and composer credit match the Washington hit, but the DAHR page itself refused requests, so identity of the song is not fully confirmed; if it proves to be another song, the first recording is Dinah Washington\'s of 4 March 1949.',
    },
    facts: [
      'Wikipedia: Dinah Washington\'s Mercury 8148 was released in July 1949 and held number one on the R&B chart for two weeks; its B-side Long John Blues reached number three.',
      'jazzdisco lists the take issued on Mercury 8148 as matrix 2829-2 from the 4 March 1949 session (take 1 appears only on a Japanese compilation); the band included Ernie Wilkins, Cecil Payne, Freddie Green and Ray Brown.',
      'Wikipedia says the writer was Leonard Feather but the single credits Billy Moore Jr.; DAHR credits Billy Moore for the 1947 Victor record.',
      'Billie Holiday recorded it on 17 August 1949 with Buster Harding\'s orchestra (Decca 24726, B-side of \'Tain\'t Nobody\'s Business If I Do), issued September 1949.',
      'Queen Latifah recorded it for The Dana Owens Album (year not given in the article).',
    ],
    sources: [
      { label: 'Wikipedia: Baby Get Lost', url: 'https://en.wikipedia.org/wiki/Baby_Get_Lost' },
      { label: 'jazzdisco: Mercury Records discography 1949', url: 'https://jazzdisco.org/mercury-records/discography-1949' },
      { label: 'DAHR: Victor matrix D7VB-0006 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300008215' },
      { label: 'Billie Holiday discography: Baby Get Lost', url: 'https://billieholiday.be/song/0026_baby_get_lost.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
