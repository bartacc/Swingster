// Swingster catalog, tunes #1185–#1192: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight numbers that dancers use for Lindy hop: two Fats Waller numbers (The Joint Is Jumpin',
// Your Feet's Too Big), two Louis Armstrong numbers (Swing That Music, Big Butter and Egg Man), the Skeets Tolbert and
// King Cole Trio jive number Hit That Jive, Jack, two Louis Prima numbers (Jump, Jive an' Wail; Buona Sera) and Slim
// Gaillard's Cement Mixer (Put-ti Put-ti).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song, album and artist
//   articles, the Jazzdisco Nat King Cole discography, the Dippermouth blog, SecondHandSongs (search snippets only; its
//   pages return 403), Discogs, 45worlds listings (search snippets only) and MusicBrainz. See
//   research/first-recordings-1185-1192.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz and SecondHandSongs are crowd-edited; dates resting on either alone are
//   flagged in the note.
// - Rank 1185: the Victor session was 7 October 1937 in New York (DAHR snippet). Rank 1186: the first recording is NOT
//   Waller's of 3 November 1939: the Ink Spots recorded it for Victor on 4 January 1935 (DAHR snippet) and again for
//   Decca on 12 May 1936, so the song is dated 1935 although Wikipedia says 1936. Rank 1187: Armstrong's Decca session
//   was 18 May 1936 in New York; the Los Angeles remake with Jimmy Dorsey's orchestra was 7 August 1936.
//   Rank 1188: the OKeh session was 16 November 1926 in Chicago (Hot Five, with May Alix); no earlier record was found.
//   Rank 1189: the first recording is Skeets Tolbert's Decca session of 17 December 1940 (DAHR snippet), ten months
//   before the King Cole Trio's of 22 October 1941. Rank 1190: Prima's session was in April 1956 (the Wildest! sessions
//   were 19 and 20 April; the day for this track is not stated). Rank 1191: the first recording is NOT Prima's famous
//   Capitol side of 1956: his orchestra recorded it for Mercury in February 1950 (SecondHandSongs and a 45worlds
//   snippet, month only). Rank 1192: the Slim Gaillard Trio's session was 1 December 1945 in Hollywood; the Cadet
//   78 came out in 1946 and Charlie Barnet's Decca version followed on 8 March 1946.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1185. The Joint Is Jumpin' ─────────────────────────────
  {
    id: 'the-joint-is-jumpin',
    rank: 1185,
    title: 'The Joint Is Jumpin\'',
    year: 1937,
    music: ['Fats Waller', 'J. C. Johnson'],
    lyrics: ['Andy Razaf'],
    origin: 'A 1937 stomp credited to Fats Waller, Andy Razaf and J. C. Johnson (Wikipedia, DAHR). Waller recorded it with his Rhythm for Victor in New York on 7 October 1937 (DAHR search snippet, matrix BS-014646), issued as Victor 25689. No earlier record was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Fats Waller and His Rhythm',
      recorded: '1937-10-07',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet; its pages refused direct fetching) lists Victor matrix BS-014646, "The joint is jumping", Fats Waller and his Rhythm, recorded 7 October 1937 at Victor Studio 2, New York, issued on Victor 25689 with a release date of 20 October 1937. No earlier recording was found. The credits are Waller, Andy Razaf and J. C. Johnson.',
    },
    facts: [
      'DAHR\'s title spelling is "The joint is jumping"; the usual title is "The Joint Is Jumpin\'".',
      'Later Waller-tribute albums carry it: Hank Jones\'s Ain\'t Misbehavin\' (recorded 5 and 6 August 1978) and Clark Terry\'s Ain\'t Misbehavin\' (recorded 15 and 16 March 1979, 2:52).',
      'Wikipedia\'s disambiguation page also lists albums titled The Joint Is Jumpin\' by Eight to the Bar (1981), Stan Mark (1987), Jake Hanna (1998) and Ralph Sutton (2003); none was checked for the track, so none is used.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-014646, Fats Waller (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200029761' },
      { label: 'DAHR: Victor 25689 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/285434' },
      { label: 'Wikipedia: The Joint is Jumpin%27', url: 'https://en.wikipedia.org/wiki/The_Joint_is_Jumpin%27' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1186. Your Feet's Too Big ─────────────────────────────
  {
    id: 'your-feets-too-big',
    rank: 1186,
    title: 'Your Feet\'s Too Big',
    year: 1935,
    music: ['Fred Fisher'],
    lyrics: ['Ada Benson'],
    origin: 'A novelty song by Fred Fisher (music) and Ada Benson (words). Wikipedia dates it 1936, but the Ink Spots had already recorded it for Victor in New York on 4 January 1935 (DAHR search snippet, matrix BS-87270, Victor 24851), so 1935 is used. Fats Waller\'s Bluebird side of 3 November 1939, with his spoken asides, is the best-known version and is not the first. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Ink Spots',
      recorded: '1935-01-04',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix BS-87270, "Your feet\'s too big", Ink Spots, recorded 4 January 1935 in New York, coupled with "Swinging on the strings" on Victor 24851; an Ink Spots discography (uncamarvy.com) agrees (Victor 24851, Bluebird B-6530 reissue September 1936, HMV B.186) and calls it a less polished version of the Decca remake. The Ink Spots recorded it again for Decca on 12 May 1936 (matrix 61104, Decca 817). Wikipedia\'s 1936 date for the song is contradicted by the 1935 record; no earlier recording was found. A DAHR search result credits one "Jack Hancock" on the Victor label; this was not confirmed and is not used.',
    },
    facts: [
      'The proposed Waller record is 3 November 1939 (Victor matrix BS-043348, Bluebird B-10500, released 24 November 1939); the Ink Spots\' Decca side of 12 May 1936 and the Victor side of 4 January 1935 are both earlier.',
      'Erskine Butterfield and His Blue Boys recorded it for Decca in May 1940 (matrix 67674 is dated 3 May 1940 and marked rejected; Wikipedia lists the record as Decca 3209).',
      'Clark Terry\'s Ain\'t Misbehavin\' (Pablo, recorded 15 and 16 March 1979) includes it at 5:40.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-87270, Ink Spots (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200018822' },
      { label: 'DAHR: Victor 24851 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/22631' },
      { label: 'DAHR: Decca matrix 61104, Ink Spots (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000289217' },
      { label: 'DAHR: Victor matrix BS-043348, Fats Waller (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200040630' },
      { label: 'Ink Spots discography (uncamarvy.com)', url: 'https://www.uncamarvy.com/OriginalInkSpots/Discography.htm' },
      { label: 'Wikipedia: Your Feet%27s Too Big', url: 'https://en.wikipedia.org/wiki/Your_Feet%27s_Too_Big' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1187. Swing That Music ─────────────────────────────
  {
    id: 'swing-that-music',
    rank: 1187,
    title: 'Swing That Music',
    year: 1936,
    music: ['Louis Armstrong', 'Horace Gerlach'],
    lyrics: [],
    origin: 'A 1936 Louis Armstrong number credited to Armstrong and Horace Gerlach (SecondHandSongs, NYPL). Armstrong and his orchestra recorded it for Decca in New York on 18 May 1936 (Decca 866; DAHR search snippet and the Dippermouth blog) and remade it in Los Angeles on 7 August 1936 with Jimmy Dorsey\'s orchestra. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Armstrong and His Orchestra',
      recorded: '1936-05-18',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 61108, "Swing that music", Louis Armstrong and his Orchestra, recorded 18 May 1936 and issued on Decca 866; the Dippermouth blog gives the same date and place (New York) and lists it as the third of six titles that day. The Los Angeles remake of 7 August 1936 (matrix DLA 543) is a later session. No earlier recording was found. The Dippermouth page elsewhere mentions "May 19"; the 18 May date agrees with DAHR.',
    },
    facts: [
      'The 7 August 1936 remake (Decca DLA 543) was first issued as Jimmy Dorsey and His Orchestra with Louis Armstrong (Mosaic discography, snippet) and reissued on Decca 3105 in 1940 (NYPL, DAHR snippet).',
      'Armstrong played it on radio and television for years (1937, 1938, 1941 broadcasts; 1949 television); those are broadcasts, not retail records.',
      'SecondHandSongs lists some 86 covers; the ones with dates found are in the research note.',
    ],
    sources: [
      { label: 'DAHR: Decca 866 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/309816' },
      { label: 'DAHR: Decca matrix DLA 543, Louis Armstrong (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000266966' },
      { label: 'DAHR: Decca 3105 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/312055' },
      { label: 'Dippermouth blog: Swing That Music', url: 'https://dippermouth.blogspot.com/2008/03/swing-that-music.html' },
      { label: 'Dippermouth blog: the May 18, 1936 Decca session', url: 'https://dippermouth.blogspot.com/2011/05/75-years-of-louis-armstrongs.html' },
      { label: 'SecondHandSongs: Swing That Music (search snippet)', url: 'https://secondhandsongs.com/work/192368/all' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1188. Big Butter and Egg Man (from the West) ─────────────────────────────
  {
    id: 'big-butter-and-egg-man',
    rank: 1188,
    title: 'Big Butter and Egg Man (from the West)',
    year: 1926,
    music: ['Percy Venable', 'Louis Armstrong'],
    lyrics: [],
    origin: 'A 1926 number from the Sunset Cafe in Chicago, credited to Percy Venable and Louis Armstrong. Armstrong\'s Hot Five recorded it for OKeh in Chicago on 16 November 1926 (matrix 9892-A, OKeh 8423, issued as "Big Butter and Egg Man from the West"), with May Alix singing a chorus. No earlier record was found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Armstrong and His Hot Five',
      recorded: '1926-11-16',
      certainty: 'earliest-known',
      note: 'Wikipedia\'s Hot Five and Hot Seven session list gives 16 November 1926 in Chicago, matrix 9892-A, OKeh 8423, with May Alix voice, Armstrong, Kid Ory, Johnny Dodds, Lil Hardin Armstrong and Johnny St. Cyr; Discogs gives the same date for both sides of OKeh 8423 (with "Sunset Cafe Stomp"). The Dippermouth blog notes no recording of the song before November 1926. Release dating is unsettled: Wikipedia says December 1926, Discogs gives 1927.',
    },
    facts: [
      'The label spelling is "Big Butter and Egg Man from the West"; the song is also called "I Want a Big Butter and Egg Man" (Red Nichols\'s Five Pennies, no date found).',
      'Armstrong remade it with Velma Middleton for Decca on 6 February 1951 (Gordon Jenkins arrangement, Decca 27931).',
      'Merle Haggard recorded it on Kern River (Epic, 1985, 2:24).',
    ],
    sources: [
      { label: 'Wikipedia: Louis Armstrong Hot Five and Hot Seven Sessions', url: 'https://en.wikipedia.org/wiki/Louis_Armstrong_Hot_Five_and_Hot_Seven_Sessions' },
      { label: 'Wikipedia: Big Butter and Egg Man', url: 'https://en.wikipedia.org/wiki/Big_Butter_and_Egg_Man' },
      { label: 'Discogs: OKeh 8423, Louis Armstrong and his Hot Five', url: 'https://www.discogs.com/release/12088145-Louis-Armstrong-His-Hot-Five-Big-Butter-And-Egg-Man-From-The-West-Sunset-Cafe-Stomp' },
      { label: 'Dippermouth blog: Big Butter and Egg Man, revisited', url: 'https://dippermouth.blogspot.com/2009/05/big-butter-and-egg-man-revisited.html' },
      { label: 'The Syncopated Times: Louis Armstrong and his Hot Five', url: 'https://syncopatedtimes.com/louis-armstrong-and-his-hot-five/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1189. Hit That Jive, Jack ─────────────────────────────
  {
    id: 'hit-that-jive-jack',
    rank: 1189,
    title: 'Hit That Jive, Jack',
    year: 1940,
    music: ['Johnnie Alston', 'Skeets Tolbert'],
    lyrics: [],
    origin: 'A 1940 jive number credited to John (Johnnie) Alston and Skeets Tolbert (SecondHandSongs, Wikipedia). Tolbert\'s Gentlemen of Swing recorded it for Decca in New York on 17 December 1940 (matrix 68515, Decca 8528; DAHR search snippet); the King Cole Trio\'s Decca side followed on 22 October 1941 and became the best-known version. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Skeets Tolbert and His Gentlemen of Swing',
      recorded: '1940-12-17',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet, from the Decca 8528 and Skeets Tolbert pages) lists Decca matrix 68515, "Hit that jive, Jack", Skeets Tolbert and his Gentlemen of Swing, recorded 17 December 1940; SecondHandSongs gives the same date and names it as the first recording. The King Cole Trio\'s session was 22 October 1941 in New York (Jazzdisco; matrix 69853-A, Decca 8630). No earlier recording was found; the band name also appears as Gentlemen of Distinction in one source.',
    },
    facts: [
      'Decca 8630 couples the Cole Trio\'s side with "That Ain\'t Right" (Jazzdisco, Discogs).',
      'John Pizzarelli\'s second album, Hit That Jive, Jack! (Stash, released 25 June 1985), takes its title from the song.',
      'Diana Krall recorded it for All for You (3 to 8 October 1995, released 12 March 1996, 4:16).',
    ],
    sources: [
      { label: 'DAHR: Decca 8528 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/315464' },
      { label: 'DAHR: Skeets Tolbert (search snippet)', url: 'https://adp.library.ucsb.edu/names/108484' },
      { label: 'SecondHandSongs: Hit That Jive, Jack (search snippet)', url: 'https://secondhandsongs.com/work/135022' },
      { label: 'Jazzdisco: Nat King Cole discography', url: 'https://www.jazzdisco.org/nat-king-cole/discography/' },
      { label: 'Wikipedia: Hit That Jive, Jack! (album)', url: 'https://en.wikipedia.org/wiki/Hit_That_Jive,_Jack!' },
      { label: 'Wikipedia: All for You, A Dedication to the Nat King Cole Trio', url: 'https://en.wikipedia.org/wiki/All_for_You:_A_Dedication_to_the_Nat_King_Cole_Trio' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1190. Jump, Jive an' Wail ─────────────────────────────
  {
    id: 'jump-jive-an-wail',
    rank: 1190,
    title: 'Jump, Jive an\' Wail',
    year: 1956,
    music: ['Louis Prima'],
    lyrics: [],
    origin: 'A 1956 Louis Prima number, the swing-revival favorite of the late 1990s. Prima recorded it with Keely Smith and Sam Butera and the Witnesses in April 1956 (session of 19 and 20 April 1956 per Wikipedia\'s The Wildest! article) for Capitol, and it came out on The Wildest! in October 1956. No earlier record was found. Brian Setzer\'s 1998 cover won a Grammy. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Louis Prima with Sam Butera and the Witnesses',
      recorded: '1956-04',
      certainty: 'earliest-known',
      note: 'Wikipedia\'s song article gives "recorded April 1956" and release October 1956 on Capitol (3:28); its The Wildest! article gives sessions of 19 and 20 April 1956 at the Sahara Casino (Las Vegas) and Capitol Studios (Hollywood) without saying which track was cut when, so only the month is stated. No earlier recording was found; the Capitol single\'s issue number was not confirmed.',
    },
    facts: [
      'Brian Setzer Orchestra\'s cover is on The Dirty Boogie (Interscope, 1998; single August 1998, 2:53) and won the 1999 Grammy for Best Pop Performance by a Duo or Group with Vocals.',
      'Prima\'s original was used in a 1998 Gap commercial and in the film Igor (2008).',
      'Big Bad Voodoo Daddy covered it on Louie, Louie, Louie (2017).',
    ],
    sources: [
      { label: 'Wikipedia: Jump, Jive an%27 Wail', url: 'https://en.wikipedia.org/wiki/Jump,_Jive_an%27_Wail' },
      { label: 'Wikipedia: The Wildest!', url: 'https://en.wikipedia.org/wiki/The_Wildest!' },
      { label: 'Wikipedia: The Dirty Boogie', url: 'https://en.wikipedia.org/wiki/The_Dirty_Boogie' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1191. Buona Sera ─────────────────────────────
  {
    id: 'buona-sera',
    rank: 1191,
    title: 'Buona Sera',
    year: 1950,
    music: ['Peter De Rose'],
    lyrics: ['Carl Sigman'],
    origin: 'A song by Peter De Rose and Carl Sigman, best known from Louis Prima\'s 1956 Capitol record with Sam Butera and the Witnesses. It was not new then: Prima\'s orchestra had recorded it for Mercury in February 1950 and issued it in July 1950 as "Buona Sera (Good Night)" (Mercury 5451; SecondHandSongs, 45worlds search snippet). Dancers use the 1956 version for Lindy hop.',
    firstRecording: {
      performer: 'Louis Prima and His Orchestra',
      recorded: '1950-02',
      certainty: 'earliest-known',
      note: 'SecondHandSongs (search snippet; crowd-edited, and the only source for the month) gives "first recorded February 1950" by Louis Prima and His Orchestra, released July 1950; a 45worlds listing (search snippet; the page itself refused fetching) shows Mercury 5451, "Buona Sera (Good Night)" coupled with "Here Pretty Kitty", July 1950, credited to Prima, Keely Smith and chorus. No 1950 matrix or day was found. The 1956 Capitol version dates from 19 April 1956 (a Capitol discography snippet) within the 19 and 20 April sessions of The Wildest!.',
    },
    facts: [
      'Wikipedia credits only Carl Sigman and Peter de Rose; which of them wrote the music is assumed here (De Rose composer, Sigman lyricist).',
      'Prima\'s 1956 record reached number 25 on the UK chart in February 1958 (Wikipedia).',
      'Dean Martin (This Is Dean Martin!, 1958), Acker Bilk (UK hit, 1960), Van Morrison (It\'s Too Late to Stop Now, 1974) and Bad Manners (UK hit, 1981) recorded it later.',
    ],
    sources: [
      { label: 'SecondHandSongs: Buona sera (Good Night), Louis Prima (search snippet)', url: 'https://secondhandsongs.com/performance/21989/originals' },
      { label: '45worlds: Mercury 5451 (search snippet)', url: 'https://www.45worlds.com/78rpm/record/5451us' },
      { label: 'Wikipedia: Buona Sera', url: 'https://en.wikipedia.org/wiki/Buona_Sera' },
      { label: 'Wikipedia: The Wildest!', url: 'https://en.wikipedia.org/wiki/The_Wildest!' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1192. Cement Mixer (Put-ti Put-ti) ─────────────────────────────
  {
    id: 'cement-mixer-put-ti-put-ti',
    rank: 1192,
    title: 'Cement Mixer (Put-ti Put-ti)',
    year: 1945,
    music: ['Slim Gaillard', 'Lee Ricks'],
    lyrics: [],
    origin: 'A 1945 nonsense novelty by Slim Gaillard and Lee Ricks (SecondHandSongs credits Gaillard and Paul Mills, the publisher\'s name). The Slim Gaillard Trio, with Zutty Singleton and Tiny Brown, recorded it in Hollywood on 1 December 1945 (Discogs, Proper and Classics discographies) for Cadet CR 201, issued March or April 1946. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Slim Gaillard Trio',
      recorded: '1945-12-01',
      certainty: 'earliest-known',
      note: 'Discogs lists both sides of Cadet CR 201 as recorded in Hollywood on 1 December 1945, and the Proper and Classics discographies and the Folklyric LP notes (as quoted in the search results) agree; "Cement Mixer" is take 4. A Sonichits comment gives 21 March 1946, which conflicts and is not used. The Cadet 78 was released March 1946 (45worlds, Billboard review) or April 1946 (Discogs). Charlie Barnet\'s Decca version followed on 8 March 1946. No earlier recording was found.',
    },
    facts: [
      'Gaillard said the title came from a cement mixer working in the street outside the recording session (sourced to a profile, not verified).',
      'Charlie Barnet recorded it for Decca on 8 March 1946 (matrix L 4113, Decca 18862; DAHR snippet).',
      'Mel Torme recorded it for Decca on 3 August 1954 (matrix L 7777, DAHR snippet from Ruppli\'s Decca discography).',
    ],
    sources: [
      { label: 'Discogs: Cadet CR 201, Slim Gaillard Trio', url: 'https://www.discogs.com/release/4859727-Slim-Gaillard-Trio-Scotchin-With-The-Soda-Cement-Mixer' },
      { label: '45worlds: Cadet CR 201 (search snippet)', url: 'https://www.45worlds.com/78rpm/record/nc738912us' },
      { label: 'DAHR: Decca matrix L 4113, Charlie Barnet (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270536' },
      { label: 'DAHR: Decca matrix L 7777, Mel Torme (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000274200' },
      { label: 'SecondHandSongs: Cement Mixer (search snippet)', url: 'https://secondhandsongs.com/work/183728/all' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
