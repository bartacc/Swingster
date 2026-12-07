// Swingster catalog, tunes #1034–#1041: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Charleston-era and chart hits of the 1920s that dancers still use.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song and album
//   articles, MusicBrainz web-service searches (crowd-edited; used for release dates), jazzdisco.org and
//   search-result snippets of the UCSB Discography of American Historical Recordings (DAHR; direct fetches
//   answer 405). See research/first-recordings-1034-1041.md for every candidate version and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1034. Baby Face ─────────────────────────────
  {
    id: 'baby-face',
    rank: 1034,
    title: 'Baby Face',
    year: 1926,
    music: ['Harry Akst'],
    lyrics: ['Benny Davis'],
    origin: 'Tin Pan Alley song by Harry Akst (music) and Benny Davis (lyrics), published in 1926. Jan Garber and His Orchestra made the first record for Victor in mid-1926 with Davis singing only the chorus, and Whispering Jack Smith\'s full-vocal version followed that autumn; the tune became a Charleston-era favourite and, in 1958, a rock and roll hit for Little Richard.',
    firstRecording: {
      performer: 'Jan Garber and His Orchestra',
      recorded: '1926-06-29',
      certainty: 'documented',
      note: 'Wikipedia names Jan Garber\'s record, with lyricist Benny Davis singing only the chorus, as the first recording. DAHR lists Victor matrix BVE-35558 (take 3) on Victor 20105 with the date 29 June 1926 (seen through search results); SecondHandSongs, also through a search snippet, gives 29 June 1926 as the first recording and 13 August 1926 as the first release. Whispering Jack Smith\'s Victor 20229 (22 September 1926) is the first full vocal version.',
    },
    facts: [
      'Wikipedia calls Baby Face a Tin Pan Alley jazz song with music by Harry Akst and words by Benny Davis, published in 1926; Jan Garber\'s record, with Davis singing just the chorus, was a number one hit that year.',
      'Whispering Jack Smith\'s record, made on 22 September 1926 with Arthur Johnston at the piano, was the first version to sing the whole song, in his half-spoken style (Wikipedia footnote).',
      'Little Richard\'s 1958 Specialty single reached number 12 on the R&B chart and number 41 on the pop chart, and went to number 2 in the UK in January 1959 (Wikipedia).',
      'The Wing and a Prayer Fife and Drum Corps turned it into a disco hit in 1975 (number 14 on the Hot 100, number 12 in the UK), and Paul McCartney\'s 1974 piano version from One Hand Clapping was issued in 2024 (Wikipedia).',
      'A 1933 instrumental version was used in the Barbara Stanwyck film Baby Face; Guy Lombardo opened his last New Year\'s Eve concert, on 31 December 1976, with it (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Baby Face (song)', url: 'https://en.wikipedia.org/wiki/Baby_Face_(song)' },
      { label: 'DAHR: Victor 20105, Baby face, Jan Garber Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/17516' },
      { label: 'DAHR: Victor 20229, Baby face, Whispering Jack Smith (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/17645' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  // ───────────────────────────── 1035. I'm Sitting on Top of the World ─────────────────────────────
  {
    id: 'im-sitting-on-top-of-the-world',
    rank: 1035,
    title: 'I\'m Sitting on Top of the World',
    year: 1925,
    music: ['Ray Henderson'],
    lyrics: ['Sam M. Lewis', 'Joe Young'],
    origin: 'Song by Ray Henderson (music) with Sam M. Lewis and Joe Young (words), published on 7 October 1925 by Leo Feist; Art Gillham, "the Whispering Pianist", most likely made the first record on 24 October 1925, and Al Jolson\'s recording of 21 December 1925 became the best known. It is a different song from the blues "Sitting on Top of the World".',
    firstRecording: {
      performer: 'Art Gillham, the Whispering Pianist',
      recorded: '1925-10-24',
      certainty: 'earliest-known',
      note: 'Wikipedia says that Art Gillham most likely made the first recording, on 24 October 1925, and lists Al Jolson on 21 December 1925 as the next. DAHR (search snippet) dates the Fred Rich Hotel Astor Orchestra version to 28 October 1925, after Gillham. The page does not name the label.',
    },
    facts: [
      'Wikipedia gives the publication date as 7 October 1925 (Leo Feist, Inc.) and says Art Gillham\'s record of 24 October 1925 was most likely the first.',
      'Al Jolson recorded it on 21 December 1925 (with Carl Fenton\'s Orchestra, DAHR), sang it in the 1928 part-talkie The Singing Fool and again, in a Larry Parks lip-sync, in The Jolson Story (1946).',
      'Les Paul and Mary Ford\'s 1953 version reached number 10 on Billboard; Dizzy Gillespie played it at Montreux on 19 July 1980 (Digital at Montreux, 1980).',
      'Glenn Miller\'s band recorded it for Decca in New York on 22 March 1937 (DAHR, seen through search results), an early swing-era version issued as the flip of "Peg o\' My Heart".',
      'The song entered the US public domain in 2021; it should not be confused with Walter Vinson\'s blues "Sitting on Top of the World" (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: I\'m Sitting on Top of the World', url: 'https://en.wikipedia.org/wiki/I%27m_Sitting_on_Top_of_the_World' },
      { label: 'DAHR: Columbia matrix 141204, Fred Rich Hotel Astor Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000030968' },
      { label: 'DAHR: Decca matrix 62063, Glenn Miller Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290176' },
      { label: 'Wikipedia: Digital at Montreux, 1980', url: 'https://en.wikipedia.org/wiki/Digital_at_Montreux,_1980' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  // ───────────────────────────── 1036. Ida! Sweet as Apple Cider ─────────────────────────────
  {
    id: 'ida-sweet-as-apple-cider',
    rank: 1036,
    title: 'Ida! Sweet as Apple Cider',
    year: 1903,
    music: ['Eddie Munson'],
    lyrics: ['Eddie Leonard'],
    origin: 'Minstrel-stage love song published in New York by Jos. W. Stern & Co. around 1903, with words credited to the blackface minstrel Eddie Leonard and music to Eddie Munson (later editions credit Leonard alone). It was later a favourite of small jazz bands, among them Red Nichols\'s Five Pennies (1927) and the Benny Goodman Quartet (1937).',
    firstRecording: {
      performer: 'Earl Fuller\'s Rector Novelty Orchestra',
      recorded: '1917',
      certainty: 'earliest-known',
      note: 'The earliest recording found is Columbia matrix 77308 by Earl Fuller\'s Rector Novelty Orchestra; the DAHR search summary gave only the year 1917 (no day), so this entry rests on a year from a snippet. Other early dated versions are the Paul Biese Trio (Columbia 79882, 10 June 1921) and Frank Crumit (Victor, 28 May 1924). No 1903-era record of the song was found.',
    },
    facts: [
      'A Morgan Library catalogue record lists the song as published by Jos. W. Stern & Co. around 1903, words by Eddie Leonard and music by Eddie Munson; a second edition credited Leonard with both words and music, and a 1920 Marks edition lists him alone.',
      'DAHR dates Red Nichols and His Five Pennies\' session to 15 August 1927 in New York (Brunswick matrix E24230, issued on Vocalion 15622, seen through search results).',
      'The Benny Goodman Quartet (with Teddy Wilson, Lionel Hampton and Gene Krupa) recorded it for Victor in early 1937 on matrix BS-04559; sources disagree between 14 January and 3 February 1937.',
      'Glenn Miller\'s band, with Tex Beneke singing, recorded it for Bluebird in New York on 17 January 1941 (DAHR, Victor matrix BS-058884, issued as Bluebird B-11079).',
      'Eddie Condon\'s orchestra, with Wild Bill Davison, Jack Teagarden and Pee Wee Russell, recorded it for Decca on 6 August 1947 (DAHR matrix 74033).',
    ],
    sources: [
      { label: 'Morgan Library record: Ida! Sweet as apple cider (sheet music, c. 1903)', url: 'https://themorgan.org/node/1247206' },
      { label: 'IMSLP: Ida! Sweet as Apple Cider (Munson, Eddie)', url: 'https://imslp.org/wiki/Ida!_Sweet_As_Apple_Cider_(Munson,_Eddie)' },
      { label: 'DAHR: Columbia matrix 77308, Earl Fuller, Rector Novelty Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/2000025090/77308-Ida_Sweet_as_apple_cider' },
      { label: 'DAHR: Brunswick matrix E24230-E24232, Red Nichols, Five Pennies (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000224555' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  // ───────────────────────────── 1037. Me and My Shadow ─────────────────────────────
  {
    id: 'me-and-my-shadow',
    rank: 1037,
    title: 'Me and My Shadow',
    year: 1927,
    music: ['Al Jolson', 'Dave Dreyer'],
    lyrics: ['Billy Rose'],
    origin: 'Popular song published in 1927 by Irving Berlin Inc., credited to Al Jolson and Dave Dreyer (music) and Billy Rose (words); Jolson, as often, took a credit he had not earned and never recorded it. Whispering Jack Smith\'s Victor record of April 1927 and Nat Shilkret\'s with Johnny Marvin in May were the first big versions, and Ted Lewis made it his closing number.',
    firstRecording: {
      performer: 'Whispering Jack Smith',
      recorded: '1927-04-28',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix BVE-38704, "Me and my shadow" by Whispering Jack Smith with Dave Dreyer on piano, recorded 28 April 1927 in New York and issued on Victor 20626 in July 1927. Wikipedia gives no exact first-recording date; the next dated versions are Nat Shilkret with Johnny Marvin (12 May 1927) and Marvin on Columbia (23 May 1927).',
    },
    facts: [
      'Wikipedia says Jolson and Dave Dreyer are credited with the music and Billy Rose with the lyric, but Jolson did not write it; he used it in the 1927 touring version of Big Boy and never recorded it.',
      'Ted Lewis became especially associated with the song and used it to close his act (Wikipedia).',
      'DAHR (search results) dates Whispering Jack Smith\'s Victor 20626 to 28 April 1927, Nat Shilkret with Johnny Marvin to 12 May 1927 (Victor 20675) and Johnny Marvin\'s Columbia record to 23 May 1927.',
      'Frank Sinatra and Sammy Davis Jr. recorded a 1962 duet on Reprise with a topical lyric about Bobby and JFK.',
      'Rose Murphy\'s Decca version is dated 22 March 1950 by DAHR, although the Wikipedia article gives 1948.',
    ],
    sources: [
      { label: 'Wikipedia: Me and My Shadow', url: 'https://en.wikipedia.org/wiki/Me_and_My_Shadow' },
      { label: 'DAHR: Victor matrix BVE-38704, Whispering Jack Smith (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800012964' },
      { label: 'DAHR: Victor matrix BVE-38399, Johnny Marvin, Nathaniel Shilkret (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800012659' },
      { label: 'DAHR: Decca matrix 76009, Rose Murphy (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000304226' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  // ───────────────────────────── 1038. I'm Looking Over a Four Leaf Clover ─────────────────────────────
  {
    id: 'im-looking-over-a-four-leaf-clover',
    rank: 1038,
    title: 'I\'m Looking Over a Four Leaf Clover',
    year: 1927,
    music: ['Harry M. Woods'],
    lyrics: ['Mort Dixon'],
    origin: 'Song written in 1927 by Harry M. Woods (music) and Mort Dixon (words). Nick Lucas, Ben Bernie and Jean Goldkette all recorded it in January 1927, and it became a hit again in 1948 when Art Mooney\'s record topped the charts for three weeks.',
    firstRecording: {
      performer: 'Nick Lucas',
      recorded: '1927-01-25',
      certainty: 'earliest-known',
      note: 'DAHR (search results) dates Nick Lucas\'s Brunswick matrix E21304-E21306 to 25 January 1927 in New York (issued on Brunswick 3439); Ben Bernie\'s Brunswick and Jean Goldkette\'s Victor sides followed on 28 January 1927. Wikipedia names Lucas, Bernie and Goldkette as the 1927 originals without dates.',
    },
    facts: [
      'Wikipedia says the lyric is by Mort Dixon and the music by Harry M. Woods, written in 1927, and that Nick Lucas, Ben Bernie and Jean Goldkette made the original records that year.',
      'DAHR dates Lucas to 25 January 1927, and Ben Bernie\'s Hotel Roosevelt Orchestra and Jean Goldkette\'s Orchestra (Victor 20466) both to 28 January 1927 (seen through search results).',
      'Art Mooney\'s 1948 version topped the charts for three weeks; Salt Lake City disc jockey Al "Jazzbo" Collins helped by playing it repeatedly (Wikipedia).',
      'Lawrence Welk\'s Champagne Music recorded it in Los Angeles on 3 January 1958 with Pete Fountain on clarinet (DAHR, Decca matrix L 10682, issued on Coral CRL-57200).',
      'It is a regular on Philadelphia\'s Mummers Parade string-band programmes and the UCLA Band has played an arrangement since 1954 (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: I\'m Looking Over a Four Leaf Clover', url: 'https://en.wikipedia.org/wiki/I%27m_Looking_Over_a_Four_Leaf_Clover' },
      { label: 'DAHR: Brunswick matrix E21304-E21306, Nick Lucas (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000222996' },
      { label: 'DAHR: Brunswick matrix E21352-E21354, Ben Bernie (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000223020' },
      { label: 'DAHR: Victor matrix BVE-37580, Jean Goldkette Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800011837' },
      { label: 'DAHR: Decca matrix L 10682, Lawrence Welk (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000277105' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  // ───────────────────────────── 1039. California, Here I Come ─────────────────────────────
  {
    id: 'california-here-i-come',
    rank: 1039,
    title: 'California, Here I Come',
    year: 1924,
    music: ['Joseph Meyer'],
    lyrics: ['Bud DeSylva'],
    origin: 'Song by Joseph Meyer (music) and Bud DeSylva (words), with Al Jolson also credited, published on 7 January 1924 by M. Witmark & Sons and interpolated by Jolson into the Broadway show Bombo. Jolson recorded it with the Isham Jones Orchestra in Chicago on 17 January 1924, and it has been called California\'s unofficial state song.',
    firstRecording: {
      performer: 'Al Jolson with the Isham Jones Orchestra',
      recorded: '1924-01-17',
      certainty: 'earliest-known',
      note: 'Wikipedia and DAHR (Brunswick matrix 26Ch-27Ch, issued on Brunswick 2569) agree on 17 January 1924 in Brunswick\'s Chicago studio. The California Ramblers\' Columbia version is listed by DAHR on the same day, and Paul Whiteman (Victor B-29334) and the Manhattan Merrymakers (28 January 1924) followed; no earlier issued record was found.',
    },
    facts: [
      'Wikipedia says the song was published on 7 January 1924 by M. Witmark & Sons and was interpolated into Jolson\'s Broadway musical Bombo; Jolson recorded it on 17 January 1924 with the Isham Jones Orchestra (Brunswick 2569).',
      'Cliff Edwards (Perfect), the Golden Gate Orchestra and Paul Whiteman (Victor 19267, April 1924) also made 1924 records; Fletcher Henderson later turned it into the jazz variation "Casa Loma Stomp" (Wikipedia).',
      'The USS Yorktown\'s band played it as the ship left Pearl Harbor for the Battle of Midway; it appears in the 1939 film Rose of Washington Square and in a 1955 I Love Lucy episode (Wikipedia).',
      'Ray Charles recorded it in March 1960 for The Genius Hits the Road (sessions of 25 and 29 March 1960, New York).',
      'Bill Evans recorded a long live version at the Village Vanguard on 17-18 August 1967 with Eddie Gomez and Philly Joe Jones; the album California Here I Come was only issued in 1982.',
    ],
    sources: [
      { label: 'Wikipedia: California, Here I Come', url: 'https://en.wikipedia.org/wiki/California,_Here_I_Come' },
      { label: 'DAHR: Brunswick matrix 26Ch-27Ch, Al Jolson, Isham Jones (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000234780' },
      { label: 'Wikipedia: The Genius Hits the Road', url: 'https://en.wikipedia.org/wiki/The_Genius_Hits_the_Road' },
      { label: 'Wikipedia: California Here I Come (Bill Evans album)', url: 'https://en.wikipedia.org/wiki/California_Here_I_Come_(album)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  // ───────────────────────────── 1040. Hard-Hearted Hannah ─────────────────────────────
  {
    id: 'hard-hearted-hannah',
    rank: 1040,
    title: 'Hard-Hearted Hannah',
    year: 1924,
    music: ['Milton Ager'],
    lyrics: ['Jack Yellen', 'Bob Bigelow', 'Charles Bates'],
    origin: 'Vamp-of-Savannah novelty song of 1924 with words credited to Jack Yellen, Bob Bigelow and Charles Bates and music usually credited to Milton Ager. Fletcher Henderson recorded it in July 1924 and several dance bands followed within weeks, among them Paul Whiteman, the Little Ramblers and Belle Baker; Ella Fitzgerald\'s 1955 Decca version for the film Pete Kelly\'s Blues is the best-known later one.',
    firstRecording: {
      performer: 'Fletcher Henderson\'s Orchestra',
      recorded: '1924-07-15',
      certainty: 'earliest-known',
      note: 'DAHR (search result) lists Plaza matrix 5554, "Hard-hearted Hannah" by Fletcher Henderson\'s Orchestra, recorded 15 July 1924 in New York at Independent Recording Laboratories and issued on Regal 9681. A DAHR date listing for 10 July 1924 was seen to show an Edison version credited to Robert J. White, which may be earlier, but its issue was not confirmed, so Henderson is kept. No Ray Miller Orchestra record of the song was found, although it was named as a source.',
    },
    facts: [
      'DAHR lists most of the 1924 versions with the subtitle "The vamp of Savannah": Fletcher Henderson on 15 July, the Little Ramblers (Columbia 81913) on 13 August, Belle Baker (Victor) on 28 August and Paul Whiteman (Victor B-30688, Victor 19447) on 2 September.',
      'A DAHR record of a 1924 Columbia version by Dolly Kay names the songwriters as Jack Yellen, Charles Bates and Bob Bigelow.',
      'Ella Fitzgerald recorded it in Los Angeles on 3 May 1955 for the film Pete Kelly\'s Blues (Decca matrix L 8379, issued on Decca 29609), with Don Abney on piano (DAHR).',
      'Modern swing bands have recorded it too, among them Gordon Webster with Hetty Kate (2014) and Red Onion Hot Jazz on Keyhole Blues (2019).',
      'Milton Ager is the usual credit for the music, but no page read for this note names him.',
      'The Ray Miller Orchestra named as the original hit in the chart list could not be confirmed: the searched DAHR pages show only other Ray Miller titles on his Brunswick sessions.',
    ],
    sources: [
      { label: 'DAHR: Plaza matrix 5554, Hard-hearted Hannah, Fletcher Henderson (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000488619' },
      { label: 'DAHR: Victor matrix B-30688, Paul Whiteman (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800004852' },
      { label: 'DAHR: Columbia matrix 81913, Little Ramblers (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000029678' },
      { label: 'DAHR: Decca matrix L 8379, Ella Fitzgerald (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000274802' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
  // ───────────────────────────── 1041. If You Knew Susie ─────────────────────────────
  {
    id: 'if-you-knew-susie',
    rank: 1041,
    title: 'If You Knew Susie',
    year: 1925,
    music: ['Joseph Meyer'],
    lyrics: ['Buddy DeSylva'],
    origin: 'Comic Charleston-era song by Buddy DeSylva (words) and Joseph Meyer (music), published in 1925 by Shapiro, Bernstein & Co. and written for Al Jolson, who passed it to Eddie Cantor. Cantor\'s record of 6 April 1925 was his biggest success of the 1920s and sold well for five weeks.',
    firstRecording: {
      performer: 'Eddie Cantor',
      recorded: '1925-04-06',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Eddie Cantor\'s recording date as 6 April 1925, and DAHR lists Columbia matrix W140499, "If you knew Susie (Like I know Susie)" by Eddie Cantor (seen through search results). No earlier record was found; Jack Shilkret\'s Victor with Billy Murray followed on 15 May 1925.',
    },
    facts: [
      'Wikipedia says the song was originally written for Al Jolson, but Eddie Cantor\'s recording became the best-known version; it was a bestseller for five weeks in 1925.',
      'Jolson is said to have told Cantor that if he had known the song was that good he would never have given it away (Wikipedia).',
      'DAHR dates Jack Shilkret\'s Orchestra with Billy Murray (Victor BVE-32805) to 15 May 1925.',
      'Frank Sinatra and Gene Kelly sang a more suggestive version in Anchors Aweigh (1945); MusicBrainz dates the soundtrack recording to 13 June 1944.',
      'Dean Martin sang it in the 1966 film The Silencers; the 1948 Eddie Cantor film If You Knew Susie is a separate work.',
    ],
    sources: [
      { label: 'Wikipedia: If You Knew Susie', url: 'https://en.wikipedia.org/wiki/If_You_Knew_Susie' },
      { label: 'DAHR: Columbia matrix W140499, If you knew Susie, Eddie Cantor (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000030264' },
      { label: 'DAHR: Victor matrix BVE-32805, Jack Shilkret Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800007073' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
