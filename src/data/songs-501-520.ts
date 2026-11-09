// Swingster catalog, tunes #501–#520 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub for each of these tunes (credits and audio samples), so the
//   "facts" are paraphrased from Wikipedia articles (no ClassicJazzStandards.com page exists for any of them).
// - Recording dates are ORIGINAL session dates, never reissue dates, taken from Wikipedia and the UCSB
//   Discography of American Historical Recordings (DAHR). Where only a year was found, only a year is given.
// - Spotify matching has not been done (the account is banned), so every song's recordings list is empty.
//   The candidate versions are listed under "Pending Spotify match" in research/first-recordings-501-520.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 501. Birth of the Blues ─────────────────────────────
  {
    id: 'birth-of-the-blues',
    rank: 501,
    title: 'Birth of the Blues',
    year: 1926,
    music: ['Ray Henderson'],
    lyrics: ['Lew Brown', 'BG De Sylva'],
    origin: 'Broadway revue George White’s Scandals of 1926.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/birthoftheblues.htm',
    firstRecording: {
      performer: 'Leo Reisman and His Orchestra',
      recorded: '1926-07-12',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: Columbia matrix W142386 (issued on Columbia 701-D), take dated July 12, 1926 in the UCSB DAHR listing. Paul Whiteman’s Victor session (matrix BVE-36036) is dated August 11, 1926, but both takes are marked destroyed. Wikipedia only says Whiteman, Harry Richman and The Revelers recorded it in 1926, with no dates. No source calls any version the first, and the Reisman date comes from a search snippet of DAHR that I could not open.',
    },
    facts: [
      'It was written for the 1926 revue George White’s Scandals, with music by Ray Henderson and words by the team of Buddy DeSylva and Lew Brown.',
      'Several bands issued it in 1926, the show’s debut year, among them Paul Whiteman, Harry Richman and The Revelers.',
      'Bing Crosby sang it in the 1941 film Birth of the Blues, and Frank Sinatra performed it in the 1957 film of the same name.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/birthoftheblues.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Birth_of_the_Blues' },
      { label: 'UCSB DAHR: Columbia matrix W142386 (Leo Reisman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000032147' },
      { label: 'UCSB DAHR: Victor matrix BVE-36036 (Paul Whiteman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800010281' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 502. Main Stem ─────────────────────────────
  {
    id: 'main-stem',
    rank: 502,
    title: 'Main Stem',
    year: 1942,
    music: ['Duke Ellington'],
    lyrics: [],
    origin: 'Ellington instrumental recorded for Victor in 1942.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/mainstem.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1942-06-26',
      certainty: 'earliest-known',
      note: 'Victor matrix PBS-072438, first take dated June 26, 1942 in Hollywood (UCSB DAHR); issued on Victor 20-1556 in 1944. No source says it was the first recording, but no earlier one turned up.',
    },
    facts: [
      'Ellington cut it in June 1942, one of his last Victor sessions before the musicians’ recording ban, but Victor did not release it until 1944.',
      'Once out, it topped the Harlem Hit Parade, the fourth of Ellington’s number ones there, and reached No. 20 on the Billboard pop chart.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/mainstem.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Main_Stem' },
      { label: 'UCSB DAHR: Victor matrix PBS-072438', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200054424' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 503. Day In, Day Out ─────────────────────────────
  {
    id: 'day-in-day-out',
    rank: 503,
    title: 'Day In, Day Out',
    year: 1939,
    music: ['Rube Bloom'],
    lyrics: ['Johnny Mercer'],
    origin: 'Popular song of 1939 by Rube Bloom and Johnny Mercer.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/dayindayout.htm',
    firstRecording: {
      performer: 'Bob Crosby and His Orchestra (Helen Ward, vocal)',
      recorded: '1939-07-24',
      certainty: 'earliest-known',
      note: 'Decca matrix 66000, both takes dated July 24, 1939 in New York (UCSB DAHR), issued as Decca 2703. Wikipedia names Helen Forrest with Artie Shaw (Bluebird) as the earliest recording, but gives no session date, so the Crosby date is the earliest one confirmed.',
    },
    facts: [
      'The melody runs 56 bars; Alec Wilder praised its soaring line.',
      'Helen Ward’s 1939 record with Bob Crosby’s orchestra reached No. 1 on the Billboard charts.',
      'Mercer sets the everyday phrase of the title against exotic imagery in the lyric.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/dayindayout.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Day_In,_Day_Out_(1939_song)' },
      { label: 'UCSB DAHR: Decca matrix 66000', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000294113' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 504. Nuages ─────────────────────────────
  {
    id: 'nuages',
    rank: 504,
    title: 'Nuages',
    year: 1939,
    music: ['Django Reinhardt'],
    lyrics: ['Jacques Larue'],
    origin: 'Gypsy-swing composition by Django Reinhardt, first recorded in occupied Paris in 1940.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/nuages.htm',
    firstRecording: {
      performer: 'Django Reinhardt and the Quintette du Hot Club de France',
      recorded: '1940',
      certainty: 'earliest-known',
      note: 'Wikipedia says Reinhardt recorded two versions in 1940, then a second clarinet was added for a December 1940 remake; it does not give exact days. Sources I saw disagree on the first session (October 1 vs December 1940), so only the year is given. Not explicitly called the first recording.',
    },
    facts: [
      'The title means “Clouds”; an English version of the lyric is titled “It’s the Bluest Kind of Blues.”',
      'Reinhardt recorded the tune at least thirteen times, and it is a mainstay of the gypsy-swing repertoire.',
      'Jon Hendricks wrote vocalese words for the Manhattan Transfer’s 1997 recording.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/nuages.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Nuages' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 505. Sometimes I feel Like a Motherless Child ─────────────────────────────
  {
    id: 'sometimes-i-feel-like-a-motherless-child',
    rank: 505,
    title: 'Sometimes I feel Like a Motherless Child',
    year: 1918,
    music: ['Traditional', 'Henry Thacker Burleigh'],
    lyrics: [],
    origin: 'African American spiritual dating from the era of slavery; Burleigh’s arrangement was published in 1918.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/sometimesifeellikeamotherlesschild.htm',
    firstRecording: {
      performer: 'Paul Robeson',
      recorded: '1926-01-07',
      certainty: 'earliest-known',
      note: 'Victor matrix BVE-34077, recorded January 7, 1926 in Camden, New Jersey (UCSB DAHR), issued as Victor 20013 in June 1926; the arrangement is credited to Lawrence Brown. Wikipedia cites a Discogs date of May 28, 1926 for Robeson’s earliest recording; the DAHR session date is used. Not stated to be the first recording of the spiritual.',
    },
    facts: [
      'It is a traditional spiritual that goes back to the time of slavery in the United States.',
      'Samuel Coleridge-Taylor arranged it as the first movement of his 1893 Trio in E minor.',
      'Richie Havens, retitling it “Freedom,” opened the Woodstock festival with it on August 15, 1969.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/sometimesifeellikeamotherlesschild.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sometimes_I_Feel_Like_a_Motherless_Child' },
      { label: 'UCSB DAHR: Victor matrix BVE-34077', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800008330' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 506. Emily ─────────────────────────────
  {
    id: 'emily',
    rank: 506,
    title: 'Emily',
    year: 1964,
    music: ['Johnny Mandel'],
    lyrics: ['Johnny Mercer'],
    origin: 'Title song of the 1964 film The Americanization of Emily.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/emily.htm',
    firstRecording: {
      performer: 'Frank Sinatra',
      recorded: '1964-10-03',
      certainty: 'earliest-known',
      note: 'Sweep: Sinatra’s Reprise session for Softly, as I Leave You (track recorded October 3, 1964, per Wikipedia’s album article) is the earliest dated version found. Andy Williams (B-side of “Dear Heart”, Columbia 43180) and Jack Jones (Kapp) both issued it in November 1964 with no session dates in the sources read, so either could be as early. The song is not sung in the film.',
    },
    facts: [
      'It is the title song of the 1964 film The Americanization of Emily, with music by Johnny Mandel and words by Johnny Mercer.',
      'Because it is not sung in the film, it could not be nominated for an Academy Award.',
      'Bill Evans made it a signature piece; Wikipedia says he first recorded it on Further Conversations with Myself (1967).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/emily.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Emily_(1964_song)' },
      { label: 'Wikipedia: Softly, as I Leave You (album)', url: 'https://en.wikipedia.org/wiki/Softly,_as_I_Leave_You_(album)' },
      { label: 'Wikipedia: Dear Heart (song)', url: 'https://en.wikipedia.org/wiki/Dear_Heart_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 507. Everybody Loves My Baby ─────────────────────────────
  {
    id: 'everybody-loves-my-baby',
    rank: 507,
    title: 'Everybody Loves My Baby',
    year: 1924,
    music: ['Spencer Williams'],
    lyrics: ['Jack Palmer'],
    origin: 'Popular song published by Clarence Williams Music in 1924.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/everybodylovesmybaby.htm',
    firstRecording: {
      performer: 'Clarence Williams’ Blue Five (Louis Armstrong)',
      recorded: '1924-11-06',
      certainty: 'earliest-known',
      note: 'Recorded in New York on November 6, 1924 and issued as Okeh 8181 (Wikipedia). No source calls it the first recording, but it is the earliest dated one found.',
    },
    facts: [
      'Armstrong recorded it with Clarence Williams’ Blue Five in November 1924; before that he had won a vaudeville night at Roseland Ballroom by singing and playing it.',
      'The title’s double negative (“Everybody loves my baby, but my baby don’t love nobody but me”) has long amused logic teachers.',
      'Although often sung by women, the lyric works for either a man or a woman.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/everybodylovesmybaby.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Everybody_Loves_My_Baby' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 508. People ─────────────────────────────
  {
    id: 'people',
    rank: 508,
    title: 'People',
    year: 1963,
    music: ['Jule Styne'],
    lyrics: ['Bob Merrill'],
    origin: 'Broadway musical Funny Girl (opened March 26, 1964), written about Fanny Brice.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/people.htm',
    firstRecording: {
      performer: 'Barbra Streisand',
      recorded: '1963-12-20',
      certainty: 'earliest-known',
      note: 'Single recorded December 20, 1963 at Columbia’s 30th Street Studio, New York (Wikipedia), before the show opened. Wikipedia lists the Funny Girl cast recording first but gives it no session date, so it may be earlier or later.',
    },
    facts: [
      'Jule Styne and Bob Merrill wrote it for Funny Girl, one of the first numbers of the score.',
      'It nearly got cut during tryouts, but Streisand’s performance stopped the show.',
      'Streisand’s single reached No. 5 on the Billboard pop chart and No. 1 on adult contemporary.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/people.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/People_(Barbra_Streisand_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 509. All Through the Night ─────────────────────────────
  {
    id: 'all-through-the-night',
    rank: 509,
    title: 'All Through the Night',
    year: 1934,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Anything Goes (1934); introduced by William Gaxton and Betina Hume.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/allthroughthenight.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Bob Lawrence, vocal)',
      recorded: '1934-10-26',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-84773, recorded in New York on October 26, 1934 and issued on Victor 24770 (DAHR, via search results; 45worlds gives the same date). The Dorsey Brothers followed on November 27, 1934 (Decca 318); Harry Rosenthal’s Columbia 2986 is undated. No earlier session found.',
    },
    facts: [
      'Cole Porter wrote it for Anything Goes, where William Gaxton and Betina Hume introduced it.',
      'The melody opens with a descending chromatic run from the third, broken by an octave leap after four bars.',
      'The first hit records, in 1935, were by Paul Whiteman (vocal Bob Lawrence) and Harry Rosenthal (vocal Helen Ward).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/allthroughthenight.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/All_Through_the_Night_(Cole_Porter_song)' },
      { label: 'UCSB DAHR: Victor matrix BS-84773 (Whiteman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200018000' },
      { label: 'Sondheim Guide: Anything Goes recordings', url: 'https://sondheimguide.com/porter/anything.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 510. Move ─────────────────────────────
  {
    id: 'move',
    rank: 510,
    title: 'Move',
    year: 1949,
    music: ['Denzil Best'],
    lyrics: [],
    origin: 'Bebop-era instrumental by drummer Denzil Best, arranged by John Lewis for the Miles Davis Nonet.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/move.htm',
    firstRecording: {
      performer: 'Miles Davis Nonet',
      recorded: '1949-01-21',
      certainty: 'earliest-known',
      note: 'Capitol studio session of January 21, 1949, the Nonet’s first for Capitol; John Lewis arranged it. A search snippet suggests the band also played it at the Royal Roost in September 1948 (a listing gives 1948-09-18), and SecondHandSongs lists November 29, 1948 without a source. Neither was confirmed, so the studio date is used as the earliest verified.',
    },
    facts: [
      'Drummer Denzil Best wrote it; John Lewis made the arrangement the Miles Davis Nonet recorded.',
      'The Nonet played the tune at New York’s Royal Roost in 1948, before the Capitol studio date.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/move.htm' },
      { label: 'Wikipedia: Birth of the Cool', url: 'https://en.wikipedia.org/wiki/Birth_of_the_Cool' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 511. Joy Spring ─────────────────────────────
  {
    id: 'joy-spring',
    rank: 511,
    title: 'Joy Spring',
    year: 1954,
    music: ['Clifford Brown'],
    lyrics: ['Jon Hendricks'],
    origin: 'Clifford Brown composition first recorded by his quintet with Max Roach in 1954.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/joyspring.htm',
    firstRecording: {
      performer: 'Clifford Brown–Max Roach Quintet',
      recorded: '1954-08-06',
      certainty: 'earliest-known',
      note: 'Recorded August 6, 1954 at Capitol Studios, Los Angeles (takes 10877-3 and -4), with Harold Land, Richie Powell, George Morrow and Max Roach (Wikipedia). A Jack Montrose arrangement followed on August 12. No source states it was the first, but no earlier one exists.',
    },
    facts: [
      'Brown’s nickname for his wife Larue was “Joy Spring,” and the tune became his signature piece.',
      'Six days after the quintet’s session, a Jack Montrose arrangement was cut with a different band including Zoot Sims and Shelly Manne.',
      'Jon Hendricks added words, and the Manhattan Transfer sang it as “Sing Joy Spring” on Vocalese (1985).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/joyspring.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Joy_Spring' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 512. Waltz for Debby ─────────────────────────────
  {
    id: 'waltz-for-debby',
    rank: 512,
    title: 'Waltz for Debby',
    year: 1956,
    music: ['Bill Evans'],
    lyrics: ['Gene Lees'],
    origin: 'Bill Evans composition of 1956; Gene Lees added lyrics in September 1964.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/waltzfordebby.htm',
    firstRecording: {
      performer: 'Bill Evans (solo piano, New Jazz Conceptions)',
      recorded: '1956',
      certainty: 'documented',
      note: 'Wikipedia states Evans first recorded it as a short solo piece on his debut album New Jazz Conceptions (1956); no session date is given there. Title often misspelled “Debbie.”',
    },
    facts: [
      'The title honors Evans’s niece Debby, who was three years old and often went to the beach with him.',
      'The definitive version was recorded live at the Village Vanguard on June 25, 1961 by Evans with Scott LaFaro and Paul Motian.',
      'Gene Lees’s lyrics, written in September 1964, were first used on Tony Bennett’s Who Can I Turn To.',
      'Beppe Wolgers’s Swedish lyric, “Monicas vals,” was released by Monica Zetterlund in November 1963.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/waltzfordebby.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Waltz_for_Debby_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 513. At the Jazz Band Ball ─────────────────────────────
  {
    id: 'at-the-jazz-band-ball',
    rank: 513,
    title: 'At the Jazz Band Ball',
    year: 1918,
    music: ['Eddie Edwards', 'Nick LaRocca', 'Anthony Sbarbaro', 'Larry Shields'],
    lyrics: [],
    origin: 'Instrumental of the Original Dixieland Jazz Band, first recorded as “At the Jass Band Ball.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/atthejazzbandball.htm',
    firstRecording: {
      performer: 'Original Dixieland Jazz Band',
      recorded: '1917-09-03',
      certainty: 'documented',
      note: 'Wikipedia says the ODJB first recorded the piece, as “At the Jass Band Ball,” on September 3, 1917 in New York (Aeolian Vocalion A1205). They remade it for Victor on March 19, 1918. Recorded under a different spelling of the title.',
    },
    facts: [
      'It is described as one of the earliest and most recorded jazz compositions; Nick LaRocca and Larry Shields are the composers named in Wikipedia.',
      'The ODJB made it three times: Vocalion (1917), Victor (March 19, 1918) and Columbia in London (April 16, 1919).',
      'Johnny Mercer added lyrics in 1950, and Bing Crosby and Louis Armstrong sang it on Bing & Satchmo (1960).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/atthejazzbandball.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/At_the_Jazz_Band_Ball' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 514. Frankie and Johnny ─────────────────────────────
  {
    id: 'frankie-and-johnny',
    rank: 514,
    title: 'Frankie and Johnny',
    year: null,
    music: ['Traditional'],
    lyrics: [],
    origin: 'Traditional American murder ballad, also known as “Frankie and Johnnie.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/frankieandjohnny.htm',
    firstRecording: {
      performer: 'Gene Greene',
      recorded: '1912',
      certainty: 'documented',
      note: 'Wikipedia says the first recording was made in London in 1912 by American singer Gene Greene; a secondary blog gives December 1912 (Pathé), not verified. His Victor version is dated March 9, 1917 (DAHR).',
    },
    facts: [
      'The best-known candidate for the real story is the 1899 shooting of Allen Britt by Frankie Baker in St. Louis; she was acquitted.',
      'Sheet music first appeared in 1904 as “He Done Me Wrong” under Hughie Cannon’s name; the familiar words were printed in 1925.',
      'Elvis Presley’s 1966 version was the title song of his film and went gold.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/frankieandjohnny.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Frankie_and_Johnny_(song)' },
      { label: 'UCSB DAHR: Victor matrix B-19356 (Gene Greene)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700004432' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 515. I’m Gonna Sit Right Down and Write Myself a Letter ─────────────────────────────
  {
    id: 'im-gonna-sit-right-down-and-write-myself-a-letter',
    rank: 515,
    title: 'I’m Gonna Sit Right Down and Write Myself a Letter',
    year: 1935,
    music: ['Fred Ahlert'],
    lyrics: ['Joseph Young'],
    origin: '1935 popular song by Fred Ahlert and Joe Young, popularized by Fats Waller.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/imgonnasitrightdownandwritemyselfaletter.htm',
    firstRecording: {
      performer: 'Fats Waller and His Rhythm',
      recorded: '1935-05-08',
      certainty: 'earliest-known',
      note: 'Recorded May 8, 1935 at Victor Studios, New York; single released May 29, 1935 (Wikipedia). Not stated to be the first recording.',
    },
    facts: [
      'Fats Waller’s 1935 record popularized it.',
      'Billy Williams’s 1957 revival reached No. 3 on Billboard and later appeared in the film You’ve Got Mail.',
      'It is one of the Harlem-era songs featured in the revue Ain’t Misbehavin’.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/imgonnasitrightdownandwritemyselfaletter.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I%27m_Gonna_Sit_Right_Down_and_Write_Myself_a_Letter' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 516. Carioca ─────────────────────────────
  {
    id: 'carioca',
    rank: 516,
    title: 'Carioca',
    year: 1933,
    music: ['Vincent Youmans'],
    lyrics: ['Edward Eliscu', 'Gus Kahn'],
    origin: 'Film Flying Down to Rio (1933), the picture that first teamed Fred Astaire and Ginger Rogers on screen.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/carioca.htm',
    firstRecording: {
      performer: 'Max Steiner and the RKO Orchestra (film soundtrack)',
      recorded: '1933',
      certainty: 'earliest-known',
      note: 'Wikipedia lists this soundtrack-derived record as one of the earliest, with no exact date. Other early entries found: a Victor side by the Edgewater Beach Hotel Orchestra (matrix BS-77169, date given ambiguously as 12/2/1933) and Victor BS-78949 by the RKO studio orchestra, dubbed from the film (January 4, 1934). The first of these should be checked.',
    },
    facts: [
      'It was written for Flying Down to Rio; the partners danced with foreheads touching.',
      'The Astaire–Rogers dance was their first on screen together and RKO billed them as the “King and Queen of the Carioca.”',
      'It was nominated for the first Best Original Song Oscar (7th Academy Awards) but lost to “The Continental.”',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/carioca.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Carioca_(1933_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 517. When Sunny Gets Blue ─────────────────────────────
  {
    id: 'when-sunny-gets-blue',
    rank: 517,
    title: 'When Sunny Gets Blue',
    year: 1956,
    music: ['Marvin Fisher'],
    lyrics: ['Jack Segal'],
    origin: '1956 ballad by Marvin Fisher and Jack Segal.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/whensunnygetsblue.htm',
    firstRecording: {
      performer: 'Johnny Mathis (Ray Conniff and His Orchestra)',
      recorded: '1956-09-21',
      certainty: 'earliest-known',
      note: 'Recorded September 21, 1956 at Columbia’s 30th Street Studio, New York, and issued November 5, 1956 as the B-side of “Wonderful! Wonderful!” (Wikipedia). Nat King Cole followed on December 28, 1956.',
    },
    facts: [
      'Johnny Mathis’s 1956 record was the first, as the B-side of a hit single.',
      'The song was the subject of Fisher v. Dees (9th Circuit, 1986), a landmark fair-use case sparked by a 1984 parody by disc jockey Rick Dees.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/whensunnygetsblue.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/When_Sunny_Gets_Blue' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 518. There’s No You ─────────────────────────────
  {
    id: 'theres-no-you',
    rank: 518,
    title: 'There’s No You',
    year: 1944,
    music: ['Harold S Hopper'],
    lyrics: ['Thomas Adair'],
    origin: 'Song of 1944 by Hal Hopper and Tom Adair, also titled “There Is No You.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/theresnoyou.htm',
    firstRecording: {
      performer: 'Frank Sinatra (Axel Stordahl and His Orchestra)',
      recorded: '1944-11-14',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Sinatra’s first recording to November 14, 1944 (Columbia). A search snippet mentions a Sinatra V-Disc dated October 11, 1944, which would be earlier; not confirmed. Jo Stafford recorded it December 13, 1944.',
    },
    facts: [
      'Hal Hopper wrote the music and Tom Adair the lyric, and it was published in 1944.',
      'Jo Stafford’s recording reached No. 7 on the Billboard charts in 1945.',
      'Sinatra revisited it on Where Are You? (1957).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/theresnoyou.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/There%27s_No_You' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 519. The Peanut Vendor ─────────────────────────────
  {
    id: 'the-peanut-vendor',
    rank: 519,
    title: 'The Peanut Vendor',
    year: 1928,
    music: ['Moises Simons'],
    lyrics: ['Marion Sunshine', 'L Wolfe Gilbert'],
    origin: 'Cuban son-pregón “El manisero,” by Moisés Simons; English words by Marion Sunshine and L. Wolfe Gilbert.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/thepeanutvendor.htm',
    firstRecording: {
      performer: 'Rita Montaner',
      recorded: '1928',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Columbia, 1928, but says it could be 1927 because surviving records cannot settle it. Spanish title “El manisero.”',
    },
    facts: [
      'Don Azpiazú’s 1930 recording was the first million-selling Cuban record in the US.',
      'Louis Armstrong’s 1930 record was the first version by a US jazz band; Stan Kenton’s 1948 recording was the first major instrumental one.',
      'It has been recorded over 200 times, and the Library of Congress added it to the National Recording Registry in 2005.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/thepeanutvendor.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Peanut_Vendor' },
      { label: 'UCSB DAHR: OKeh matrix W404419 (Louis Armstrong)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000213410' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 520. Swinging the Blues ─────────────────────────────
  {
    id: 'swinging-the-blues',
    rank: 520,
    title: 'Swinging the Blues',
    year: 1938,
    music: ['Count Basie', 'Eddie Durham'],
    lyrics: [],
    origin: 'Count Basie Orchestra instrumental recorded for Decca in 1938.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/swingingtheblues.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1938-02-16',
      certainty: 'earliest-known',
      note: 'Decca matrix 63289-A, recorded February 16, 1938 (UCSB DAHR), issued on Decca 1880 in June 1938. No source calls it the first recording.',
    },
    facts: [
      'Basie and Eddie Durham are credited; Durham also arranged it.',
      'Decca 1880 paired it with “Sent for You Yesterday.”',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/swingingtheblues.htm' },
      { label: 'UCSB DAHR: Decca matrix 63289', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000291402' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
