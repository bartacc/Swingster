// Swingster catalog, tunes #1066–#1073: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Swing-era and jump-blues chart hits of 1942–46 (Buddy Johnson, the Ink Spots, Benny
// Goodman, Johnny Mercer, the King Cole Trio, Louis Jordan) that dancers still use (Lindy hop, Balboa, slow dancing).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song and album
//   articles and search-result snippets of the UCSB Discography of American Historical Recordings (DAHR; direct
//   fetches answer 405). See research/first-recordings-1066-1073.md for every candidate version and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1066. When My Man Comes Home ─────────────────────────────
  {
    id: 'when-my-man-comes-home',
    rank: 1066,
    title: 'When My Man Comes Home',
    year: 1942,
    music: ['Buddy Johnson', 'J. Mayo Williams'],
    lyrics: [],
    origin: 'Blues ballad credited to the bandleader and pianist Buddy Johnson and the Decca talent man J. Mayo Williams, sung by Ella Johnson with Buddy Johnson\'s orchestra. Decca issued it as Decca 8655 backed with I\'ll Always Be with You; it topped the Harlem Hit Parade and was Johnson\'s biggest R&B hit.',
    firstRecording: {
      performer: 'Buddy Johnson and His Orchestra (Ella Johnson, vocal)',
      recorded: '1942-07-30',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix 71273, When my man comes home, by the Buddy Johnson Orchestra with vocals credited to Warren Evans, Ella Johnson and Jimmy Lewis, taken on 30 July 1942 (read through a search snippet). Wikipedia gives 1943 as the recording year and 1944 as release, so its date conflicts with DAHR; DAHR is preferred. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits the song to Buddy Johnson and J. Mayo Williams and describes it as a 1944 Decca single by Buddy Johnson and His Orchestra with vocals by Ella Johnson.',
      'It went to number one on the Harlem Hit Parade for one week and reached number 18 on the pop chart; Wikipedia calls it the most successful R&B hit of Buddy Johnson\'s career.',
      'The flip side of the record was I\'ll Always Be with You (Decca 8655).',
      'DAHR dates the Decca 8655 session to 30 July 1942 while Wikipedia says the song was recorded in 1943, so sources disagree on the date.',
      'Etta Jones recorded it on her 1998 tribute album My Buddy: Etta Jones Sings the Songs of Buddy Johnson (search snippet).',
    ],
    sources: [
      { label: 'Wikipedia: When My Man Comes Home', url: 'https://en.wikipedia.org/wiki/When_My_Man_Comes_Home' },
      { label: 'DAHR: Decca matrix 71273, Buddy Johnson Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299386' },
      { label: 'DAHR: Decca 8655', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/315591' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1067. Into Each Life Some Rain Must Fall ─────────────────────────────
  {
    id: 'into-each-life-some-rain-must-fall',
    rank: 1067,
    title: 'Into Each Life Some Rain Must Fall',
    year: 1944,
    music: ['Doris Fisher'],
    lyrics: ['Allan Roberts'],
    origin: 'Ballad of 1944 by Doris Fisher (music) and Allan Roberts (words), titled after a line in Longfellow\'s poem The Rainy Day. The Ink Spots and Ella Fitzgerald recorded it for Decca in August 1944 and the record went to number one on both the Harlem Hit Parade and the pop chart; it is a long-standing slow-dance favourite.',
    firstRecording: {
      performer: 'The Ink Spots with Ella Fitzgerald',
      recorded: '1944-08-30',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix 72370, Into each life some rain must fall, taken in New York on 30 August 1944 and issued on Decca 23356 (read through a search snippet); Wikipedia agrees on the date. Its flip side, I\'m Making Believe, was cut the same day. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits music to Doris Fisher and lyrics to Allan Roberts and traces the title to Longfellow\'s poem Rainy Day (1842).',
      'The Ink Spots and Ella Fitzgerald recorded it on 30 August 1944 for Decca 23356; I\'m Making Believe on the other side was recorded the same day (DAHR snippet).',
      'The record reached number one on both the Harlem Hit Parade and the pop chart (Wikipedia).',
      'Ella Fitzgerald re-recorded it with Count Basie\'s orchestra, arranged by Quincy Jones, on 15-16 July 1963 for Ella and Basie! (Wikipedia).',
      'Other versions include Teresa Brewer (Coral, charted 1953), Kay Starr (1960), Cliff Richard and the Shadows (1965) and Dianne Reeves (2005) (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Into Each Life Some Rain Must Fall', url: 'https://en.wikipedia.org/wiki/Into_Each_Life_Some_Rain_Must_Fall' },
      { label: 'DAHR: Decca matrix 72370 (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000300587' },
      { label: 'Wikipedia: Ella and Basie!', url: 'https://en.wikipedia.org/wiki/Ella_and_Basie!' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1068. Gotta Be This or That ─────────────────────────────
  {
    id: 'gotta-be-this-or-that',
    rank: 1068,
    title: 'Gotta Be This or That',
    year: 1944,
    music: ['Sunny Skylar'],
    lyrics: ['Sunny Skylar'],
    origin: 'Swing-era novelty by the lyricist Sunny Skylar (born Selig Shaftel), written in 1944 about a couple who cannot settle anything. Benny Goodman\'s 1945 Columbia record, with Skylar\'s own arrangement, turned it into a hit and a jitterbug favourite; Ella Fitzgerald recorded it in 1958 on Ella Swings Lightly.',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra',
      recorded: '1945-04-27',
      certainty: 'documented',
      note: '45worlds lists Columbia 36813 (matrices CO 34646 and CO 34647, Parts 1 and 2) recorded in New York on 27 April 1945 and released in May 1945 (read through a search snippet). A Jazz Lines listing says the Casa Loma Orchestra performed the tune before Goodman, but no earlier dated recording was found.',
    },
    facts: [
      'Sunny Skylar wrote the tune in 1944 and arranged Goodman\'s 1945 version, which made it a hit (Jazz Lines Publications listing).',
      'Goodman\'s Columbia 78, split into Parts 1 and 2, was recorded on 27 April 1945 and issued in May 1945 (45worlds snippet).',
      'Glen Gray\'s Decca version (matrix 72861) was taken on 15 May 1945 and Sammy Kaye\'s Victor version (matrix D5VB-0297, Victor 20-1684) on 11 June 1945 (DAHR snippets).',
      'Ella Fitzgerald recorded it with Marty Paich\'s Dek-Tette on 22-23 November 1958 for Ella Swings Lightly (Verve, 3:05).',
      'The tune has also been recorded by Woody Herman, Count Basie, Les Brown and Louis Armstrong according to the Jazz Lines listing, with no dates given.',
    ],
    sources: [
      { label: '45worlds: Columbia 36813 (seen through search results)', url: 'https://mail.45worlds.com/78rpm/record/36813' },
      { label: 'DAHR: Victor 20-1684', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/16113' },
      { label: 'DAHR: Decca matrix 72861, Glen Gray (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301078' },
      { label: 'Wikipedia: Ella Swings Lightly', url: 'https://en.wikipedia.org/wiki/Ella_Swings_Lightly' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1069. Ac-Cent-Tchu-Ate the Positive ─────────────────────────────
  {
    id: 'ac-cent-tchu-ate-the-positive',
    rank: 1069,
    title: 'Ac-Cent-Tchu-Ate the Positive',
    year: 1944,
    music: ['Harold Arlen'],
    lyrics: ['Johnny Mercer'],
    origin: 'Sermon-style novelty by Harold Arlen and Johnny Mercer, written in 1944 (Mercer\'s idea came from a sermon by Father Divine about accentuating the positive). Mercer sang it with the Pied Pipers and Paul Weston\'s orchestra on Capitol, and it was sung by Bing Crosby and the Andrews Sisters on Decca; it was heard in the film Here Come the Waves and was nominated for an Academy Award.',
    firstRecording: {
      performer: 'Johnny Mercer with The Pied Pipers and Paul Weston and His Orchestra',
      recorded: '1944-10-04',
      certainty: 'documented',
      note: 'Wikipedia states that Mercer recorded it with the Pied Pipers and Paul Weston\'s orchestra on 4 October 1944 for Capitol 180 (flip side There\'s a Fellow Waiting in Poughkeepsie). It first charted on 4 January 1945 and peaked at number two. No earlier recording is known.',
    },
    facts: [
      'Wikipedia credits music to Harold Arlen and lyrics to Johnny Mercer; Mercer said his publicity agent heard Father Divine preach about accentuating the positive.',
      'Mercer\'s Capitol 180 record reached number two on the Billboard chart in January 1945, spent 13 weeks there and also reached number four on the Harlem Hit Parade.',
      'Bing Crosby and the Andrews Sisters recorded it for Decca (23379) on 8 December 1944 and also reached number two; Artie Shaw with Imogene Lynn cut it for Victor 20-1612 (Wikipedia, DAHR).',
      'The song was nominated for the Academy Award for Best Original Song in 1945 and Mercer\'s recording went into the Library of Congress National Recording Registry in 2015.',
      'Ella Fitzgerald sang it on her Harold Arlen Songbook (1960-61), Aretha Franklin on The Electrifying Aretha Franklin (1961-62), and Paul McCartney recorded it in 2012 (Wikipedia, Beatles Bible).',
    ],
    sources: [
      { label: 'Wikipedia: Ac-Cent-Tchu-Ate the Positive', url: 'https://en.wikipedia.org/wiki/Ac-Cent-Tchu-Ate_the_Positive' },
      { label: 'DAHR: Decca matrix L 3685, Andrews Sisters and Bing Crosby (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270108' },
      { label: 'DAHR: Victor matrix D4VB-1052, Artie Shaw (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300001922' },
      { label: 'Wikipedia: Ella Fitzgerald Sings the Harold Arlen Songbook', url: 'https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Harold_Arlen_Songbook' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1070. The Frim Fram Sauce ─────────────────────────────
  {
    id: 'the-frim-fram-sauce',
    rank: 1070,
    title: 'The Frim Fram Sauce',
    year: 1945,
    music: ['Joe Ricardel'],
    lyrics: ['Redd Evans'],
    origin: 'Nonsense food novelty of 1945, with music by Joe Ricardel and words by Redd Evans, about a diner ordering things that do not exist (frim fram sauce, ossenfay, chafafa on the side). The King Cole Trio\'s Capitol 224 made it famous, and Ella Fitzgerald and Louis Armstrong recorded it for Decca in January 1946.',
    firstRecording: {
      performer: 'The King Cole Trio',
      recorded: '1945-10-11',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the King Cole Trio recording to 11 October 1945 (Capitol 224, number 19 on Billboard) but does not say it was first; no earlier recording was found, so the entry is marked earliest-known. DAHR lists the Armstrong and Fitzgerald Decca side on 18 January 1946.',
    },
    facts: [
      'Wikipedia credits music to Joe Ricardel and words to Redd Evans, and says the King Cole Trio\'s 11 October 1945 record (Capitol 224) peaked at number 19 on Billboard.',
      'Ella Fitzgerald and Louis Armstrong recorded it for Decca (matrix 73286, Decca 23496) on 18 January 1946 (DAHR snippet).',
      'In 2002 the columnist William Safire proposed that frim-fram is a variant of flim-flam and that ussin-fay is pig Latin for fussing (Wikipedia; his interpretation).',
      'Diana Krall recorded it twice, on Stepping Out (1992-93) and on All for You: A Dedication to the Nat King Cole Trio (1995-96).',
      'Bob Haggart\'s orchestra recorded it in 1946 and a Carter big-band chart was broadcast on Armed Forces Radio in July 1946 (search snippets).',
    ],
    sources: [
      { label: 'Wikipedia: The Frim-Fram Sauce', url: 'https://en.wikipedia.org/wiki/The_Frim-Fram_Sauce' },
      { label: 'DAHR: Decca matrix 73286, Louis Armstrong and Ella Fitzgerald (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301503' },
      { label: 'musicfactsdb: Diana Krall, Frim Fram Sauce', url: 'https://musicfactsdb.com/Recording/Index/415807' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1071. What's the Use of Getting Sober (When You Gonna Get Drunk Again) ─────────────────────────────
  {
    id: 'whats-the-use-of-getting-sober',
    rank: 1071,
    title: 'What\'s the Use of Getting Sober (When You Gonna Get Drunk Again)',
    year: 1942,
    music: ['Busby Meyers'],
    lyrics: [],
    origin: 'Jump-blues dialogue of 1942, credited to Busby (Bubsy) Meyers, in which a father scolds his drinking son and the son shrugs it off. Louis Jordan and his Tympany Five recorded it for Decca and it was Jordan\'s first number one on the race-records chart.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1942-07-21',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix 71126, What\'s the use of gettin\' sober, taken in New York on 21 July 1942 and issued on Decca 8645 (read through a search snippet); Wikipedia says July 1942. DAHR does not identify the composer. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits the song to Busby Meyers and calls the lyric a dialogue between a worried father and a son who loves to drink.',
      'It was recorded on 21 July 1942 and issued as Decca 8645 with The Chicks I Pick Are Slender, Tender and Tall on the flip side; it was reissued on Decca 23629 in 1946.',
      'It reached number one on Billboard\'s race-record chart and stayed 14 weeks; it was Jordan\'s first number one (Wikipedia).',
      'Billboard\'s November 1942 review praised the hot trumpet work that sets the mood.',
      'Joe Jackson covered it on his 1981 album Joe Jackson\'s Jumpin\' Jive, which is often cited as a forerunner of the 1990s swing revival.',
    ],
    sources: [
      { label: 'Wikipedia: What\'s the Use of Getting Sober (When You Gonna Get Drunk Again)', url: 'https://en.wikipedia.org/wiki/What%27s_the_Use_of_Getting_Sober_(When_You_Gonna_Get_Drunk_Again)' },
      { label: 'DAHR: Decca matrix 71126, Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299239' },
      { label: 'Wikipedia: Louis Jordan discography', url: 'https://en.wikipedia.org/wiki/Louis_Jordan_discography' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1072. Ration Blues ─────────────────────────────
  {
    id: 'ration-blues',
    rank: 1072,
    title: 'Ration Blues',
    year: 1943,
    music: ['Louis Jordan', 'Antonio Cosey', 'Collenane Clark'],
    lyrics: [],
    origin: 'Wartime jump blues of 1943 by Louis Jordan, Antonio Cosey and Collenane Clark that grumbles about rationing of sugar, meat, jelly, gasoline and rubber. Jordan\'s Decca record reached number one on the R&B chart and number 11 on the pop chart, and he performed it in a 1944 short film of the same name.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1943-10-04',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix L 3204, Ration blues, taken in Los Angeles on 4 October 1943 and issued on Decca 8654 (read through a search snippet); Wikipedia says October 1943. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Louis Jordan, Antonio Cosey and Collenane Clark; the lyric lists the shortages of rationing, among them sugar, meat, jelly, gasoline and rubber.',
      'It was recorded on 4 October 1943 in Los Angeles on the same session as Is You Is or Is You Ain\'t My Baby and issued as Decca 8654 with Deacon Jones on the flip side (DAHR snippet, Wikipedia).',
      'It entered the Harlem Hit Parade on 18 December 1943, reached number one and stayed 21 weeks; by February 1944 it was number one on the R&B charts and number 11 on the pop chart.',
      'Jordan and the Tympany Five performed it in a 1944 short film titled Ration Blues.',
      'Wikipedia lists no other recorded versions of the song; this research found none either.',
    ],
    sources: [
      { label: 'Wikipedia: Ration Blues', url: 'https://en.wikipedia.org/wiki/Ration_Blues' },
      { label: 'DAHR: Decca matrix L 3204, Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000269627' },
      { label: 'DAHR: Decca 8654', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/315590' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1073. Mop! Mop! ─────────────────────────────
  {
    id: 'mop-mop',
    rank: 1073,
    title: 'Mop! Mop!',
    year: 1944,
    music: ['J. Mayo Williams', 'Claude Demetrius'],
    lyrics: [],
    origin: 'Jump-blues romp credited to J. Mayo Williams and Claude Demetrius that Louis Jordan and his Tympany Five recorded for Decca in March 1944; the record (Decca 8668) was issued in 1944-45 and the chart list that prompted this entry dates it 1945. Louis Armstrong\'s All-Stars played it live at the Crescendo Club in 1955.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1944-03-15',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix 71871, Mop mop, taken in New York on 15 March 1944 and issued on Decca 8668, with Eddie Roane trumpet, Louis Jordan alto saxophone and vocal, Arnold Thomas piano, Al Morgan bass and Wilmore Jones drums (read through a search snippet, Ruppli personnel note); the Wikipedia discography agrees on the recording date and lists the release year as 1945. No earlier version is known.',
    },
    facts: [
      'DAHR credits J. Mayo Williams and Claude De Metrius as composers.',
      'The Tympany Five session of 15 March 1944 produced Decca 8668; the Wikipedia discography lists the record under 1945.',
      'Personnel given by DAHR from Ruppli: Eddie Roane (trumpet), Louis Jordan (alto sax, vocal), Arnold Thomas (piano), Al Morgan (bass) and Wilmore Slick Jones (drums).',
      'Louis Armstrong\'s All-Stars played it at the Crescendo Club in West Hollywood on 21 January 1955; it is on the Decca set The California Concerts (DAHR matrix 88072).',
      'Jordan\'s version has been reissued on compilations such as Let the Good Times Roll: The Anthology 1938-1953.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 71871, Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000300088' },
      { label: 'DAHR: Decca 8668', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/315604' },
      { label: 'Wikipedia: Louis Jordan discography', url: 'https://en.wikipedia.org/wiki/Louis_Jordan_discography' },
      { label: 'DAHR: Decca matrix 88072, Louis Armstrong All-Stars (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000316289' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
