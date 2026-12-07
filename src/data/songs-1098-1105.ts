// Swingster catalog, tunes #1098–#1105: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). R&B and jump-blues chart hits of 1949-50 (Larry Darnell, Ivory Joe Hunter, Johnny Otis with
// Little Esther, Joe Liggins, Roy Brown, Lowell Fulson, Joe Morris) that dancers use for Lindy hop, blues and slow
// dancing.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song articles, the
//   Nat King Cole Capitol session listing at patsyclinediscography.com, Spontaneous Lunacy / Be Bop Wino blogs and
//   search-result snippets of DAHR (direct DAHR fetches answered 405). See research/first-recordings-1098-1105.md
//   for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so.
// - Rank 1100 Double Crossing Blues is credited to Johnny Otis but was written by Jessie Mae Robinson (settled 1950).
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1098. For You My Love ─────────────────────────────
  {
    id: 'for-you-my-love',
    rank: 1098,
    title: 'For You My Love',
    year: 1949,
    music: ['Paul Gayten'],
    lyrics: [],
    origin: 'Slow R&B ballad written by the New Orleans pianist Paul Gayten and recorded by Larry Darnell for Regal in 1949; it was Darnell\'s debut record and a number one on the R&B chart. Nellie Lutcher and Nat King Cole\'s duet version followed on Capitol in January 1950.',
    firstRecording: {
      performer: 'Larry Darnell',
      recorded: '1949-09',
      certainty: 'earliest-known',
      note: 'SecondHandSongs (via a search snippet; the page itself was not fetched) lists Darnell\'s Regal 3240 as the first recording, made in September 1949 and released in October 1949, with Gayten producing and playing; no exact day was found. No earlier version is known.',
    },
    facts: [
      'Wikipedia: Paul Gayten wrote the song in 1949; Larry Darnell recorded it the same year as his debut release, and it reached number one on the US R&B chart.',
      'Wikipedia: Nellie Lutcher and Nat King Cole released a duet version in 1950 that reached number eight on the R&B chart.',
      'The patsyclinediscography.com Nat King Cole listing dates the Lutcher/Cole session to 5 January 1950 at Capitol Studios, Hollywood (Capitol 847, backed with Can I Come In for a Second?), with Charlie Barnet on tenor saxophone and Ernie Royal on trumpet.',
      'Spontaneous Lunacy gives Darnell\'s Regal catalogue number as 3240; he signed to Regal in late summer 1949 with Gayten behind him on his sessions.',
    ],
    sources: [
      { label: 'Wikipedia: For You My Love', url: 'https://en.wikipedia.org/wiki/For_You_My_Love' },
      { label: 'Nat King Cole Capitol sessions 1948-52 (patsyclinediscography.com)', url: 'https://patsyclinediscography.com/natkingcole/nat-king-cole-capitol-1948-1952.php' },
      { label: 'SecondHandSongs: For You My Love (search snippet)', url: 'https://secondhandsongs.com/performance/63010' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1099. I Almost Lost My Mind ─────────────────────────────
  {
    id: 'i-almost-lost-my-mind',
    rank: 1099,
    title: 'I Almost Lost My Mind',
    year: 1949,
    music: ['Ivory Joe Hunter'],
    lyrics: [],
    origin: 'Twelve-bar blues ballad written and first recorded by Ivory Joe Hunter on 1 October 1949 for MGM; it was a number one R&B hit in 1950 and, in Pat Boone\'s 1956 cover, a number one pop hit. Covered by pop, country, blues and jazz acts, it is a standard for slow dancing.',
    firstRecording: {
      performer: 'Ivory Joe Hunter',
      recorded: '1949-10-01',
      certainty: 'documented',
      note: 'Wikipedia states Hunter recorded the song on 1 October 1949 and MGM issued it in December 1949. No earlier version is known.',
    },
    facts: [
      'Wikipedia: Ivory Joe Hunter recorded the 12-bar blues on 1 October 1949 (MGM, released December 1949); it was published in 1950 and went to number one on the R&B chart.',
      'Pat Boone\'s 1956 Dot cover (released 8 May 1956) was the best-selling version and reached number one on the Billboard charts.',
      'Nat King Cole recorded it at Capitol Studios on 9 February 1950 with the Girl Trio (Capitol 889), per patsyclinediscography.com.',
      'DAHR snippets date Lionel Hampton\'s Decca version (matrix 75666, Decca 24864) to 5 January 1950; Floyd Tillman (Columbia) and Henri Rene with Fran Warren (Victor) also recorded it in January 1950.',
      'Wikipedia lists later versions by the Harptones (1955), Bill Haley and His Comets (1960) and Fats Domino (1978).',
    ],
    sources: [
      { label: 'Wikipedia: I Almost Lost My Mind', url: 'https://en.wikipedia.org/wiki/I_Almost_Lost_My_Mind' },
      { label: 'Nat King Cole Capitol sessions 1948-52 (patsyclinediscography.com)', url: 'https://patsyclinediscography.com/natkingcole/nat-king-cole-capitol-1948-1952.php' },
      { label: 'DAHR: Decca matrix 75666 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000303883' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1100. Double Crossing Blues ─────────────────────────────
  {
    id: 'double-crossing-blues',
    rank: 1100,
    title: 'Double Crossing Blues',
    year: 1949,
    music: ['Jessie Mae Robinson'],
    lyrics: [],
    origin: 'Blues shouter sung by the fourteen-year-old Little Esther with the Johnny Otis Quintette and the Robins, recorded in Los Angeles in December 1949 and issued on Savoy 731 in 1950; it was number one on the R&B chart. Savoy credited Otis, but Jessie Mae Robinson wrote it.',
    firstRecording: {
      performer: 'Johnny Otis Quintette with Little Esther and the Robins',
      recorded: '1949-12-01',
      certainty: 'documented',
      note: 'A search snippet of Spontaneous Lunacy / vocalgroupharmony.com gives the session as 1 December 1949 (the second Savoy session of the Otis band), issued January 1950; the pages were not read in full. No earlier version is known.',
    },
    facts: [
      'Wikipedia: Savoy credited Johnny Otis, but Jessie Mae Robinson wrote it; she sued and won an out-of-court settlement in March 1950 and copyrighted it under her own name.',
      'It was Little Esther\'s debut single; at fourteen she was the youngest female singer with an R&B number one.',
      'Savoy 731-A, 1950; number one on Billboard\'s R&B chart.',
      'The sequel Mistrustin\' Blues followed in 1950, and a compilation of her early Savoy work was later issued as Am I That Easy to Forget 1950-1962.',
    ],
    sources: [
      { label: 'Wikipedia: Double Crossing Blues', url: 'https://en.wikipedia.org/wiki/Double_Crossing_Blues' },
      { label: 'Spontaneous Lunacy: Double Crossing Blues, Savoy 731', url: 'https://www.spontaneouslunacy.net/johnny-otis-ft-little-esther-the-robins-double-crossing-blues-savoy-731/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1101. Cupid's Boogie ─────────────────────────────
  {
    id: 'cupids-boogie',
    rank: 1101,
    title: 'Cupid\'s Boogie',
    year: 1950,
    music: ['Johnny Otis'],
    lyrics: [],
    origin: 'Rhythm-and-blues jump number credited to Johnny Otis, sung by Little Esther and Mel Walker with the Johnny Otis Orchestra for Savoy in 1950 (Savoy 750); it went to number one on the R&B chart.',
    firstRecording: {
      performer: 'Johnny Otis Orchestra with Little Esther and Mel Walker',
      recorded: '1950',
      certainty: 'documented',
      note: 'Wikipedia and a Savoy listing place the record in 1950 (issued about May or June 1950 on Savoy 750); no session date was found. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Johnny Otis as writer; Little Esther and Mel Walker are the vocalists.',
      'It reached number one on the US R&B chart in 1950, a follow-up to Double Crossing Blues.',
      'Savoy 750 was issued about May or June 1950 according to a search snippet.',
    ],
    sources: [
      { label: 'Wikipedia: Cupid\'s Boogie', url: 'https://en.wikipedia.org/wiki/Cupid%27s_Boogie' },
      { label: 'Wikipedia: Double Crossing Blues', url: 'https://en.wikipedia.org/wiki/Double_Crossing_Blues' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1102. Pink Champagne ─────────────────────────────
  {
    id: 'pink-champagne',
    rank: 1102,
    title: 'Pink Champagne',
    year: 1950,
    music: ['Joe Liggins'],
    lyrics: [],
    origin: 'Slow-to-medium blues by Joe Liggins and His Honeydrippers, recorded in Los Angeles in January 1950 and issued on Specialty 355; it spent weeks at number one on the R&B chart in 1950 and is a blues and slow-dance favourite. Wikipedia notes it might have been composed by Doris Akers.',
    firstRecording: {
      performer: 'Joe Liggins and His Honeydrippers',
      recorded: '1950-01-20',
      certainty: 'documented',
      note: 'A discography entry seen in a search result gives 20 January 1950 in Los Angeles for Specialty 355; no other source was read for the day. No earlier version is known.',
    },
    facts: [
      'Wikipedia: released 1950 on Specialty 355 (B-side Sentimental Love); Liggins\'s second R&B number one and a pop top 30 hit.',
      'Wikipedia says the song might have been composed by the gospel writer Doris Akers; DAHR credits Liggins.',
      'Ralph Flanagan\'s Victor cover was recorded on 20 June 1950 (DAHR release table, Victor 20-3847).',
      'Jimmy Rushing recorded it for Columbia in New York on 11 June 1959 (DAHR snippet).',
    ],
    sources: [
      { label: 'Wikipedia: Pink Champagne (Joe Liggins song)', url: 'https://en.wikipedia.org/wiki/Pink_Champagne_(Joe_Liggins_song)' },
      { label: 'DAHR: Specialty matrix SP-355-A (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000685000' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1103. Hard Luck Blues ─────────────────────────────
  {
    id: 'hard-luck-blues',
    rank: 1103,
    title: 'Hard Luck Blues',
    year: 1950,
    music: ['Roy Brown'],
    lyrics: [],
    origin: 'Slow blues sung by Roy Brown and His Mighty-Mighty Men with the Griffin Brothers Orchestra, recorded in Cincinnati in April 1950 and issued on DeLuxe 3304; it was Brown\'s biggest seller and a number one on the R&B chart.',
    firstRecording: {
      performer: 'Roy Brown and His Mighty-Mighty Men',
      recorded: '1950-04-19',
      certainty: 'documented',
      note: 'A discography blog (Be Bop Wino) dates the Cincinnati session to 19 April 1950 (DeLuxe 3304) and a Spontaneous Lunacy review dates the release to May 1950. No earlier version is known; Dock Boggs\'s 1920s Hard Luck Blues is a different song.',
    },
    facts: [
      'Wikipedia: 1950 blues song by Roy Brown, backed by the Griffin Brothers Orchestra; number one on the US R&B chart.',
      'Giles Oakley called it a ritual expression of inward griefs; AllMusic\'s Bruce Eder called it almost unbearably tortured.',
      'Brown\'s King LP Hard Luck Blues (KS-1130) later collected his records, with sources disagreeing on whether it dates from 1971 or 1976.',
      'Another song of the same title, by Dock Boggs (Brunswick, 1920s), is unrelated.',
    ],
    sources: [
      { label: 'Wikipedia: Hard Luck Blues', url: 'https://en.wikipedia.org/wiki/Hard_Luck_Blues' },
      { label: 'Be Bop Wino: Roy Brown, Hard Luck Blues', url: 'https://bebopwinorip.blogspot.com/2013/09/roy-brown-hard-luck-blues.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1104. Blue Shadows ─────────────────────────────
  {
    id: 'blue-shadows',
    rank: 1104,
    title: 'Blue Shadows',
    year: 1950,
    music: ['Lloyd Glenn'],
    lyrics: [],
    origin: 'Slow blues by the guitarist Lowell Fulson with Lloyd Glenn at the piano, recorded in Los Angeles in 1949-50 and issued on Swing Time 226 in 1950; it was Fulson\'s biggest R&B hit and reached number one.',
    firstRecording: {
      performer: 'Lowell Fulson (Lloyd Glenn on piano)',
      recorded: '1950',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Los Angeles, 1949-1950, and a 1950 release on Swing Time 226 (R&B chart entry 5 August 1950); no exact session date was found, so only the release year is stated. No earlier version is known.',
    },
    facts: [
      'Wikipedia credits Lloyd Glenn as songwriter, with Glenn featured on piano.',
      'A 45worlds listing names Earl Brown alto saxophone, Billy Hadnott bass and Bob Harvey drums.',
      'It reached number one on the R&B chart for one week, Fulson\'s biggest hit.',
      'Fulson later cut an album Blue Shadows with the Powder Blues Band in Vancouver in 1982 (Stony Plain).',
    ],
    sources: [
      { label: 'Wikipedia: Blue Shadows', url: 'https://en.wikipedia.org/wiki/Blue_Shadows' },
      { label: '45worlds: Swing Time 226', url: 'https://mail.45worlds.com/78rpm/record/226' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1105. Anytime, Any Place, Anywhere ─────────────────────────────
  {
    id: 'anytime-any-place-anywhere',
    rank: 1105,
    title: 'Anytime, Any Place, Anywhere',
    year: 1950,
    music: ['Joe Morris', 'Laurie Tate'],
    lyrics: [],
    origin: 'Slow R&B ballad by the trumpeter Joe Morris\'s orchestra with the singer Laurie Tate, recorded in 1950 for Atlantic (matrix 463); it was a number one R&B hit and Morris\'s debut single. Faye Adams, a later Morris vocalist, recorded it for Herald.',
    firstRecording: {
      performer: 'Joe Morris and His Orchestra with Laurie Tate',
      recorded: '1950-06',
      certainty: 'documented',
      note: 'A DAHR listing seen in a search result dates Atlantic matrix 463 to June 1950; Wikipedia gives only 1950 and an August 1950 release. No earlier version is known.',
    },
    facts: [
      'Wikipedia: composers L. Tate and Joe Morris; recorded 1950, released 12 August 1950; 3:02; B-side Come Back Daddy, Daddy.',
      'It was Morris\'s debut single and his biggest, one of three R&B chart entries.',
      'One record listing calls it Atlantic\'s first R&B number one (November 1950).',
      'DAHR also lists a Herald recording by Faye Adams with Joe Morris, undated in the snippet.',
    ],
    sources: [
      { label: 'Wikipedia: Anytime, Any Place, Anywhere', url: 'https://en.wikipedia.org/wiki/Anytime,_Any_Place,_Anywhere' },
      { label: 'DAHR: Atlantic matrix 463 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000494610' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
