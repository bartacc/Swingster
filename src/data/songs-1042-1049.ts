// Swingster catalog, tunes #1042–#1049: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Chart hits of the 1920s and 1930s that dancers still use (Charleston, Balboa, Lindy hop,
// slow dancing).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song and album
//   articles and search-result snippets of the UCSB Discography of American Historical Recordings (DAHR; direct
//   fetches answer 405). See research/first-recordings-1042-1049.md for every candidate version and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - Spotify matching is pending: recordings stay empty until the candidates are matched.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1042. I Wanna Be Loved by You ─────────────────────────────
  {
    id: 'i-wanna-be-loved-by-you',
    rank: 1042,
    title: 'I Wanna Be Loved by You',
    year: 1928,
    music: ['Herbert Stothart', 'Harry Ruby'],
    lyrics: ['Bert Kalmar'],
    origin: 'Song from the 1928 Broadway musical Good Boy, with music by Herbert Stothart and Harry Ruby and words by Bert Kalmar. Helen Kane introduced it, recorded it for Victor in September 1928 and made it her signature "boop-oop-a-doop" number; Marilyn Monroe\'s 1959 film version in Some Like It Hot made it known to later generations.',
    firstRecording: {
      performer: 'Helen Kane',
      recorded: '1928-09-20',
      certainty: 'earliest-known',
      note: 'DAHR lists Victor matrix BVE-47539, "I wanna be loved by you" by Helen Kane, recorded 20 September 1928 in New York and issued on Victor 21684 (seen through search results). Wikipedia says Kane first performed and recorded it on 5 September 1928; the two dates were not reconciled, so the DAHR session date is used. A High Hatters version on the neighbouring Victor matrix BVE-47534 has no date in the snippet.',
    },
    facts: [
      'Wikipedia credits the music to Herbert Stothart and Harry Ruby and the lyric to Bert Kalmar; the song was written for the 1928 musical Good Boy and became Helen Kane\'s signature song.',
      'Kane was the inspiration for the cartoon character Betty Boop, who appeared about two years later (Wikipedia).',
      'Annette Hanshaw recorded it in New York on 22 November 1928 (DAHR, Columbia matrix [W]147482, issued on Harmony 792-H, Diva 2792-G and others).',
      'Rose Murphy recorded it for Decca on 21 July 1950 (DAHR matrix 76678, Decca 27268), paired on the same record with her "Button Up Your Overcoat".',
      'Marilyn Monroe sang it in Billy Wilder\'s Some Like It Hot (1959), accompanied by Matty Malneck\'s orchestra; one reissue listing dates the recording to October 1958. The original lyrics and music entered the US public domain in 2024 (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: I Wanna Be Loved by You', url: 'https://en.wikipedia.org/wiki/I_Wanna_Be_Loved_by_You' },
      { label: 'DAHR: Victor matrix BVE-47539, Helen Kane (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800021408' },
      { label: 'DAHR: Columbia matrix [W]147482, Annette Hanshaw (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000037047' },
      { label: 'DAHR: Decca matrix 76678, Rose Murphy (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000304895' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1043. Button Up Your Overcoat ─────────────────────────────
  {
    id: 'button-up-your-overcoat',
    rank: 1043,
    title: 'Button Up Your Overcoat',
    year: 1928,
    music: ['Ray Henderson'],
    lyrics: ['B. G. DeSylva', 'Lew Brown'],
    origin: 'Song by Ray Henderson (music) with B. G. DeSylva and Lew Brown (words), published in 1928 and sung on Broadway by Jack Haley and Zelma O\'Neal in the 1929 musical Follow Thru. Helen Kane\'s early-1929 Victor record is the best known; a string of dance-band versions (Ben Bernie, Paul Whiteman, Fred Waring, the Dorsey Brothers) followed within weeks.',
    firstRecording: {
      performer: 'Ben Bernie and His Hotel Roosevelt Orchestra',
      recorded: '1929-01-18',
      certainty: 'earliest-known',
      note: 'DAHR (search result) shows Brunswick matrix E29129, "Button up your overcoat" by Ben Bernie, Hotel Roosevelt Orchestra, with Dick Robertson, on 18 January 1929 (Brunswick 4204). Wikipedia gives no first-recording date; Ruth Etting\'s Columbia side (W148029) and Fred Waring\'s Victor side (BVE-48817) have no date in the snippets and may be earlier or contemporary, so this is only the earliest dated record found.',
    },
    facts: [
      'Wikipedia credits Ray Henderson (music) and B.G. DeSylva and Lew Brown (lyrics); the song was published in 1928 and was first performed by Ruth Etting that year, then in Follow Thru (Broadway, 9 January to 21 December 1929) by Jack Haley and Zelma O\'Neal.',
      'Helen Kane\'s 1929 recording is the most famous; DAHR dates it to 30 January 1929 (Victor matrix BVE-49698, issued on Victor 21863 in April 1929).',
      'Smith Ballew with the Dorsey Brothers Orchestra recorded it for OKeh on 15 March 1929 (DAHR matrix W401716), and Paul Whiteman\'s Columbia version (matrix W147926) belongs to February 1929.',
      'Rose Murphy recorded it for Decca in New York on 21 July 1950 (DAHR matrix 76677, Decca 27268), the same day as her "I Wanna Be Loved by You".',
      'Johnny Mercer (1946), the Hi-Lo\'s (I Presume, 1955), Bing Crosby (1956 radio show, issued 2009) and Eydie Gormé (1958) are among the later versions listed by Wikipedia; Carol Channing sang it on Jazz Baby (1994).',
    ],
    sources: [
      { label: 'Wikipedia: Button Up Your Overcoat', url: 'https://en.wikipedia.org/wiki/Button_Up_Your_Overcoat' },
      { label: 'DAHR: Brunswick matrix E29129, Ben Bernie (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000228370' },
      { label: 'DAHR: Victor matrix BVE-49698, Helen Kane (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800023412' },
      { label: 'DAHR: Decca matrix 76677, Rose Murphy (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000304894' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1044. Singin' the Blues ─────────────────────────────
  {
    id: 'singin-the-blues',
    rank: 1044,
    title: 'Singin\' the Blues',
    year: 1920,
    music: ['Con Conrad', 'J. Russel Robinson'],
    lyrics: ['Sam M. Lewis', 'Joe Young'],
    origin: 'Song of 1920 by Con Conrad and J. Russel Robinson (music) with Sam M. Lewis and Joe Young (words), published by Waterson, Berlin & Snyder as "Singin\' the Blues (Till My Daddy Comes Home)". Nora Bayes and Aileen Stanley made the first vocal records in 1920, but the tune is best known for Frankie Trumbauer\'s 1927 OKeh record with Bix Beiderbecke and Eddie Lang. It is not the same song as Marty Robbins\'s 1956 "Singing the Blues" or B.B. King\'s album of the same name.',
    firstRecording: {
      performer: 'Nora Bayes',
      recorded: '1920-08-26',
      certainty: 'earliest-known',
      note: 'DAHR (search result) lists Columbia matrix 79388, "Singin\' the blues" by Nora Bayes, recorded 26 August 1920 in New York and issued on Columbia A3311 (the DAHR release date is given as 1921 from Brooks/Rust). It predates Aileen Stanley\'s Victor B-24657 (22 October 1920) and the Original Dixieland Jass Band\'s Victor 18717 (1 December 1920), which Wikipedia calls the first recording as an instrumental, so Wikipedia\'s claim is superseded by this earlier dated record. A Victor trial of the ODJB on 13 September 1920 is listed by DAHR but was not issued.',
    },
    facts: [
      'Wikipedia says the Original Dixieland Jass Band recorded it as an instrumental on 1 December 1920 (Victor 18717, in a medley with "Margie"), and gives Aileen Stanley (Victor 18703) as a 1920 vocal; DAHR dates Stanley to 22 October 1920 and Nora Bayes\'s Columbia to 26 August 1920.',
      'The Frankie Trumbauer record with Bix Beiderbecke, Eddie Lang on guitar and Jimmy Dorsey on clarinet was made in New York on 4 February 1927 (OKeh 40772, backed with "Clarinet Marmalade"; DAHR matrix W80393).',
      'That record entered the Grammy Hall of Fame in 1977 and the Library of Congress National Recording Registry in 2005 (Wikipedia; Library of Congress blog).',
      'McKenzie and Condon\'s Boys recorded it in Chicago on 27 March 1928 (DAHR, Brunswick matrix C1810-C1811), and Fletcher Henderson\'s Orchestra made a Columbia version on 15 October 1931 (DAHR matrix W151845).',
      'Lionel Hampton\'s all-star Victor session of 21 December 1939 (DAHR matrix BS-046026, Victor 26557) and Eddie Condon\'s Commodore 568 (December 1943) kept the tune in the jazz repertory.',
    ],
    sources: [
      { label: 'Wikipedia: Singin\' the Blues (1920 song)', url: 'https://en.wikipedia.org/wiki/Singin%27_the_Blues_(1920_song)' },
      { label: 'DAHR: Columbia matrix 79388, Nora Bayes (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000027163' },
      { label: 'DAHR: OKeh matrix W80393, Frankie Trumbauer with Bix Beiderbecke (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000207030' },
      { label: 'Library of Congress blog: Singin\' the Blues (1927)', url: 'https://blogs.loc.gov/now-see-hear/2022/02/from-the-national-recording-registry-singin-the-blues-1927/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1045. Happy Days Are Here Again ─────────────────────────────
  {
    id: 'happy-days-are-here-again',
    rank: 1045,
    title: 'Happy Days Are Here Again',
    year: 1929,
    music: ['Milton Ager'],
    lyrics: ['Jack Yellen'],
    origin: 'Song by Milton Ager (music) and Jack Yellen (words), written in 1929 and first heard in the 1930 film Chasing Rainbows. Dance-band records by the Casa Loma Orchestra, Leo Reisman and Ben Selvin appeared within weeks of each other; Selvin\'s Columbia record was the big hit, and the song became Franklin D. Roosevelt\'s 1932 campaign song and the Democratic Party\'s unofficial anthem.',
    firstRecording: {
      performer: 'Casa Loma Orchestra',
      recorded: '1929-10-29',
      certainty: 'earliest-known',
      note: 'DAHR (search result) lists OKeh matrix W403207, "Happy days are here again" by Henry Biagini and the Casa Loma Orchestra, recorded 29 October 1929 and issued on OKeh 41339. Wikipedia names Leo Reisman and His Orchestra with Lou Levin as the first recording in November 1929 (marked as needing a citation; Songfacts gives 20 November 1929), so the Casa Loma side is the earliest dated record found, from a snippet only.',
    },
    facts: [
      'Wikipedia credits Milton Ager (music) and Jack Yellen (lyrics), published by Ager, Yellen and Bornstein; it closed the 1930 film Chasing Rainbows in a Technicolor finale.',
      'Ben Selvin\'s Orchestra recorded it for Columbia in New York on 1 February 1930 (DAHR matrix W149956, Columbia 2116-D; another source says 3 February), and the Rondoliers made a Columbia version on 14 February 1930 (matrix W149993, Columbia 2123-D).',
      'It was Roosevelt\'s 1932 campaign theme after a dirge-like "Anchors Aweigh" fell flat at the Democratic convention, and is linked with the end of Prohibition (Wikipedia).',
      'Barbra Streisand recorded it in 1962 and 1963; her studio version was cut in January 1963 for The Barbra Streisand Album (Wikipedia).',
      'Lucky Thompson\'s 1965 quartet album takes its title from the tune (recorded 16 February 1965); Squirrel Nut Zippers covered it on Lost Songs of Doc Souchon (September 2020). The song entered the US public domain on 1 January 2025 (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Happy Days Are Here Again', url: 'https://en.wikipedia.org/wiki/Happy_Days_Are_Here_Again' },
      { label: 'DAHR: OKeh matrix W403207, Casa Loma Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000212034' },
      { label: 'DAHR: Columbia matrix W149956, Ben Selvin (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000039502' },
      { label: 'Wikipedia: Lucky Thompson Plays Happy Days Are Here Again', url: 'https://en.wikipedia.org/wiki/Lucky_Thompson_Plays_Happy_Days_Are_Here_Again' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1046. (If You Can't Sing It) You'll Have to Swing It (Mr. Paganini) ─────────────────────────────
  {
    id: 'if-you-cant-sing-it-youll-have-to-swing-it',
    rank: 1046,
    title: '(If You Can\'t Sing It) You\'ll Have to Swing It (Mr. Paganini)',
    year: 1936,
    music: ['Sam Coslow'],
    lyrics: ['Sam Coslow'],
    origin: 'Swing novelty by Sam Coslow written for the film Rhythm on the Range (Martha Raye sang it on screen, unreleased), a satire on the conductor Arturo Toscanini. Ella Fitzgerald and Chick Webb\'s Orchestra made the first record on 29 October 1936; the tune became a scat showpiece she returned to for decades.',
    firstRecording: {
      performer: 'Ella Fitzgerald with Chick Webb and His Orchestra',
      recorded: '1936-10-29',
      certainty: 'documented',
      note: 'Wikipedia says Fitzgerald recorded it on 29 October 1936; DAHR lists Decca matrix 61361 (take dated 29 October 1936, New York) with Wayman Carver, Tommy Fulford, John Trueheart, Beverly Peer and Chick Webb. Martha Raye\'s film version of the same year was not issued on record.',
    },
    facts: [
      'Wikipedia says Sam Coslow wrote it for Rhythm on the Range and that the lyric was intended as a satire on Arturo Toscanini; Martha Raye performed it in the film but it was never released on record.',
      'Fitzgerald re-recorded it as "You\'ll Have to Swing It" Parts 1 and 2 with Sy Oliver\'s orchestra for Decca in New York on 26 June 1952 (DAHR matrices 83010 and 83011, Decca 28774).',
      'Later Fitzgerald versions include Ella in Hollywood (Crescendo Club, May 1961), Ella Returns to Berlin (recorded 11 February 1961, issued 1991) and Ella in Budapest (1970, issued 1999).',
      'Dee Dee Bridgewater cut it for Dear Ella (recorded 29 January to 19 February 1997, Verve), and Chaka Khan and Natalie Cole sang it on We All Love Ella (2007); Nikki Yanofsky added it to her 2010 album Nikki (Wikipedia).',
      'Patti Austin recorded it on For Ella (2002) and performed it with Natalie Cole at the 6 June 2007 Ella tribute concert (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: (If You Can\'t Sing It) You\'ll Have to Swing It (Mr. Paganini)', url: 'https://en.wikipedia.org/wiki/(If_You_Can%27t_Sing_It)_You%27ll_Have_to_Swing_It_(Mr._Paganini)' },
      { label: 'DAHR: Decca matrix 61361, Chick Webb Orchestra with Ella Fitzgerald (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000289474' },
      { label: 'DAHR: Decca matrix 83010, Ella Fitzgerald (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000311227' },
      { label: 'Wikipedia: Dear Ella', url: 'https://en.wikipedia.org/wiki/Dear_Ella' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1047. The Dipsy Doodle ─────────────────────────────
  {
    id: 'the-dipsy-doodle',
    rank: 1047,
    title: 'The Dipsy Doodle',
    year: 1937,
    music: ['Larry Clinton'],
    lyrics: ['Larry Clinton'],
    origin: 'Swing-era novelty written in 1937 by the bandleader Larry Clinton, who gave the tune its zig-zag melody. Clinton could not record it for Victor because Tommy Dorsey, with vocalist Edythe Wright, had already cut it on 14 October 1937; Dorsey\'s record was the hit and Clinton adopted the tune as his theme anyway.',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Edythe Wright vocal)',
      recorded: '1937-10-14',
      certainty: 'documented',
      note: 'DAHR lists Victor matrix BS-014684, "Dipsy doodle" by the Tommy Dorsey Orchestra with Edythe Wright, recorded 14 October 1937 in New York and issued on Victor 25693 (a 78 listing gives 27 October 1937 as the issue date). A Larry Clinton biography page says Dorsey\'s was the first to record and release it. A secondary source says Clinton\'s own band with Bea Wain recorded it in 1937 as well, but no DAHR entry or date was found.',
    },
    facts: [
      'DAHR credits Larry Clinton as composer and lyricist; Tommy Dorsey\'s Victor 25693 with Edythe Wright was the hit version (recorded 14 October 1937).',
      'A second Victor session the next day, 15 October 1937, produced Jerry Blaine\'s and Phyllis Kenny\'s "Dipsy doodle" with Stream Line Rhythm (Bluebird B-7228; DAHR matrix BS-014685).',
      'Chick Webb\'s Orchestra with Ella Fitzgerald recorded it for Decca on 17 December 1937 (DAHR matrix 62887, Decca 1587).',
      'Jerry Gray\'s orchestra recorded it for Decca on 25 August 1951 (matrix 81453, Decca 27867), and Bill Haley and His Comets cut it at the Pythian Temple in New York on 29 March 1957 (matrix 102048, Decca 9-30394).',
      'Clinton later re-recorded his hits in hi-fi (the RCA Victor LP Larry Clinton in Hi-Fi / the CD My Million Sellers), and the original 1937-38 Clinton band sides were collected on The Uncollected Larry Clinton and His Orchestra (retail and archive listings).',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-014684, Tommy Dorsey Orchestra with Edythe Wright (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200029783' },
      { label: 'DAHR: Decca matrix 62887, Chick Webb Orchestra with Ella Fitzgerald (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000291000' },
      { label: 'DAHR: Decca matrix 81453, Jerry Gray Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000309670' },
      { label: 'DAHR: Decca matrix 102048, Bill Haley and His Comets (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000320350' },
      { label: 'Wikipedia: Larry Clinton', url: 'https://en.wikipedia.org/wiki/Larry_Clinton' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1048. Satan Takes a Holiday ─────────────────────────────
  {
    id: 'satan-takes-a-holiday',
    rank: 1048,
    title: 'Satan Takes a Holiday',
    year: 1937,
    music: ['Larry Clinton'],
    lyrics: [],
    origin: 'Swing instrumental written in 1937 by the bandleader Larry Clinton; Tommy Dorsey recorded it for Victor on 15 April 1937, and other bands (Ozzie Nelson, Shep Fields, Milt Herth) followed within months. It has been used as background for magic acts and, later, by figure skaters.',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra',
      recorded: '1937-04-15',
      certainty: 'documented',
      note: 'DAHR lists Victor matrix BS-07809, "Satan takes a holiday" by the Tommy Dorsey Orchestra, composer Larry Clinton, recorded 15 April 1937 (seen through search results). No earlier dated record was found; no Larry Clinton-band record of it appears in the DAHR searches, whose first Clinton session is 15 October 1937.',
    },
    facts: [
      'Wikipedia says Larry Clinton wrote the song in 1937 and that it was originally used as background music for magic acts and midnight spook shows.',
      'After Dorsey\'s 15 April 1937 Victor record, the Ozzie Nelson Orchestra recorded it on 3 May 1937 (matrix BS-010111) and Shep Fields and his Rippling Rhythm Orchestra on 21 August 1937 (Bluebird B-7138).',
      'Milt Herth recorded it for Decca on 9 September 1937 (matrix 62588), and Vernon Geyer\'s electric organ version followed on 15 September 1937 (Victor matrix BS-014213).',
      'A Tommy Dorsey Orchestra with Warren Covington remake was cut for Decca on 26 May 1958 (matrix 105015, issued on Decca 9-30790).',
      'Anton LaVey\'s 1995 album Satan Takes a Holiday, recorded in San Francisco and released by Amarillo Records, takes its title from the song (Wikipedia), and the skater Javier Fernández used it for his 2013-14 short programme.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-07809, Tommy Dorsey Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200027425' },
      { label: 'DAHR: Victor matrix BS-010111, Ozzie Nelson Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200027741' },
      { label: 'DAHR: Decca matrix 105015, Warren Covington and Tommy Dorsey Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000323317' },
      { label: 'Wikipedia: Satan Takes a Holiday', url: 'https://en.wikipedia.org/wiki/Satan_Takes_a_Holiday' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1049. It's a Sin to Tell a Lie ─────────────────────────────
  {
    id: 'its-a-sin-to-tell-a-lie',
    rank: 1049,
    title: 'It\'s a Sin to Tell a Lie',
    year: 1936,
    music: ['Billy Mayhew'],
    lyrics: ['Billy Mayhew'],
    origin: 'Ballad written by Billy Mayhew, who composed it in the early 1930s but struggled to place it; dance bands recorded it in the spring of 1936, and Fats Waller and His Rhythm\'s Victor record of 5 June 1936 made it a standard of slow swing. Later hits included Somethin\' Smith and the Redheads (1955), Gerry Monroe (1971) and Slim Whitman (1971).',
    firstRecording: {
      performer: 'Dick Robertson and His Orchestra',
      recorded: '1936-03-16',
      certainty: 'earliest-known',
      note: 'DAHR (search result) dates Decca matrix 60902, "It\'s a sin to tell a lie" by the Dick Robertson Orchestra, to 16 March 1936 in New York (Decca 3707), and Wikipedia names Robertson\'s Champion 40106 as one of the early dance-band records. Freddy Ellis and His Orchestra (April 1936, Wikipedia) and Dolly Dawn with George Hall (24 April 1936) followed. No earlier dated record was found.',
    },
    facts: [
      'Wikipedia credits Billy Mayhew; the song was introduced in 1936 on records by many dance bands, among them Dick Robertson (Champion 40106), Freddy Ellis (April), Victor Young (April) and Elton Britt (September).',
      'Fats Waller and His Rhythm recorded it for Victor on 5 June 1936 (DAHR matrix BS-101667, Victor 25342, backed with "Big Chief De Sota" and reissued on Victor 20-1595).',
      'DAHR dates Putney Dandridge\'s ARC version to 1 June 1936, Victor Young\'s Decca (matrix 61173) to 15 June 1936 and Ruby Newman\'s Rainbow Room Orchestra to 12 May 1936.',
      'The Ink Spots recorded it for Decca in New York on 17 November 1941 (matrix 69949) and Billie Holiday with Teddy Wilson\'s orchestra on 10 February 1942 for Columbia (matrix 32407).',
      'Somethin\' Smith and the Redheads\' 1955 Epic single reached number 7 on Billboard; Wikipedia counted 95 versions in 2019, and notes the Dixieland-revival 4/4 treatment popularised by Kenny Ball.',
    ],
    sources: [
      { label: 'Wikipedia: It\'s a Sin to Tell a Lie', url: 'https://en.wikipedia.org/wiki/It%27s_a_Sin_to_Tell_a_Lie' },
      { label: 'DAHR: Decca matrix 60902, Dick Robertson Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000289015' },
      { label: 'DAHR: Victor matrix BS-101667, Fats Waller and his Rhythm (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200023819' },
      { label: 'DAHR: Columbia matrix 32407, Billie Holiday and Teddy Wilson (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000472192' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
