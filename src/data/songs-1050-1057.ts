// Swingster catalog, tunes #1050–#1057: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Swing-era chart hits of the mid-1930s to early 1940s that dancers still use (Charleston,
// Balboa, Lindy hop, slow dancing).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song and album
//   articles and search-result snippets of the UCSB Discography of American Historical Recordings (DAHR; direct
//   fetches answer 405). See research/first-recordings-1050-1057.md for every candidate version and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1050. The Music Goes 'Round and Around ─────────────────────────────
  {
    id: 'the-music-goes-round-and-around',
    rank: 1050,
    title: 'The Music Goes \'Round and Around',
    year: 1935,
    music: ['Edward Farley', 'Mike Riley'],
    lyrics: ['Red Hodgson'],
    origin: 'Novelty song of 1935 by the trumpeter Eddie Farley and trombonist Mike Riley (music) with words by Red Hodgson. Farley and Riley were playing at the Onyx Club in New York in Red McKenzie\'s band when they cut it for the young Decca label; the record sold about a hundred thousand copies, and Tommy Dorsey\'s Clambake Seven, with Edythe Wright, made it a national hit in 1936.',
    firstRecording: {
      performer: 'Riley-Farley and their Onyx Club Band',
      recorded: '1935-09-26',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 60006, "The music goes round and around" by Riley-Farley and their Onyx Club Band, with a take date of 26 September 1935 in New York (seen through search results). DAHR also lists Decca matrix 60110 by Mike Riley, Eddie Farley and their Onyx Club Boys on 24 October 1935 (reported as issued on Decca 578); whether 60006 was issued was not established, so 26 September is the earliest dated record found. Wikipedia\'s text says the Decca record was made in September 1935 but its infobox gives 24 October 1935. Tommy Dorsey\'s Victor version followed on 9 December 1935.',
    },
    facts: [
      'Wikipedia credits the music to Edward (Eddie) Farley and Mike Riley and the lyric to Red Hodgson; the song was published in 1935 and also circulates as "The Music Goes \'Round and \'Round".',
      'Wikipedia says the Decca record was an overnight success that sold about a hundred thousand copies and helped turn the year-old label into a major one.',
      'Tommy Dorsey\'s Clambake Seven version with Edythe Wright was made for Victor on 9 December 1935 (DAHR matrix BS-98363, Victor 25201) and became a 1936 hit.',
      'The song was the musical interlude of the 1936 Columbia film The Music Goes \'Round, and Danny Kaye and Susan Gordon sang it in the 1959 Gene Krupa biopic The Five Pennies.',
      'Ella Fitzgerald recorded it in Los Angeles on 22-23 June 1961 for her Verve album Clap Hands, Here Comes Charlie! (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: The Music Goes \'Round and Around', url: 'https://en.wikipedia.org/wiki/The_Music_Goes_%27Round_and_Around' },
      { label: 'DAHR: Decca matrix 60006, Riley-Farley and their Onyx Club Band (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000288119' },
      { label: 'DAHR: Decca matrix 60110, Mike Riley, Eddie Farley and their Onyx Club Boys (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000288223' },
      { label: 'DAHR: Victor matrix BS-98363, Tommy Dorsey\'s Clambake Seven (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200022665' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1051. You Can't Stop Me from Dreaming ─────────────────────────────
  {
    id: 'you-cant-stop-me-from-dreaming',
    rank: 1051,
    title: 'You Can\'t Stop Me from Dreaming',
    year: 1937,
    music: ['Cliff Friend', 'Dave Franklin'],
    lyrics: [],
    origin: 'Pop song of 1937 by Cliff Friend and Dave Franklin, published by Remick Music. It was recorded by a string of dance bands within weeks of publication (Guy Lombardo, Dick Robertson, Teddy Wilson, Ozzie Nelson, Dick Powell). The title is listed in some charts under Teddy Wilson and Billie Holiday, but the Wilson record of it (29 August 1937) has no Holiday credit in the sources found.',
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians',
      recorded: '1937-08-18',
      certainty: 'earliest-known',
      note: 'DAHR (seen through search results) lists Victor matrix BS-011730, "You can\'t stop me from dreaming" by Guy Lombardo and his Royal Canadians, taken on 18 August 1937 and issued on Victor 25656 (release date 1 September 1937). Dick Robertson\'s Decca record followed on 24 August and Teddy Wilson\'s on 29 August. No earlier dated record was found.',
    },
    facts: [
      'The University of Wisconsin popular-music catalog credits the song to Cliff Friend (1893-1974) and Dave Franklin (1895-1970), published by Remick Music in 1937.',
      'Dick Robertson recorded it for Decca in New York on 24 August 1937 (DAHR matrix 62561; seen through search results).',
      'Teddy Wilson and his orchestra recorded it on 29 August 1937 for Brunswick; the listings found name no Billie Holiday vocal, and the record is backed with "The Big Apple" (Frances Hunt vocal) on Brunswick 7954 (45worlds, DAHR snippet).',
      'Ozzie Nelson\'s orchestra recorded it for Victor on 2 September 1937 (matrix BS-013323, Bluebird B-7159), and Dick Powell cut it for Decca in Los Angeles on 5 November 1937 (matrix DLA 1023, Decca 1543).',
      'No Billie Holiday recording of the song turned up in billieholiday.be, DAHR or MusicBrainz searches; her 1937 Teddy Wilson sessions list other titles.',
    ],
    sources: [
      { label: 'Wisconsin popular music catalog: You can\'t stop me from dreaming', url: 'https://popularmusic.library.wisc.edu/catalog/pop006974' },
      { label: 'DAHR: Victor matrix BS-011730, Guy Lombardo (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200028410' },
      { label: 'DAHR: Decca matrix 62561, Dick Robertson (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290674' },
      { label: 'DAHR: Victor matrix BS-013323, Ozzie Nelson (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200029000' },
      { label: 'DAHR: Decca matrix DLA 1023, Dick Powell (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000267446' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1052. Carelessly ─────────────────────────────
  {
    id: 'carelessly',
    rank: 1052,
    title: 'Carelessly',
    year: 1937,
    music: ['Norman Ellis'],
    lyrics: ['Charles Kenny', 'Nick Kenny'],
    origin: 'Ballad of 1937 credited to Norman Ellis (music) and Charles and Nick Kenny (words). Billie Holiday\'s record with Teddy Wilson\'s studio band, made on 31 March 1937, is the version dancers know for slow dancing; Bunny Berigan\'s Victor record followed the next day.',
    firstRecording: {
      performer: 'Billie Holiday with Teddy Wilson and His Orchestra',
      recorded: '1937-03-31',
      certainty: 'earliest-known',
      note: 'DAHR lists Brunswick matrix B20911, take 3, "Carelessly" by Billie Holiday with the Teddy Wilson Orchestra, recorded 31 March 1937 in New York and issued on Brunswick 7867 (about 3:08, per billieholiday.be; seen through search results). Bunny Berigan\'s Victor matrix BS-06592 was made on 1 April 1937. No earlier dated record was found.',
    },
    facts: [
      'DAHR lists Norman Ellis as composer; billieholiday.be gives the author line as Ellis/Kenny/Kenny, i.e. Norman Ellis with Charles and Nick Kenny.',
      'Holiday\'s session was at Brunswick\'s studio at 1776 Broadway in New York on 31 March 1937 (billieholiday.be); a French library record lists Buck Clayton, Buster Bailey, Johnny Hodges, Teddy Wilson and Lester Young for the date.',
      'Bunny Berigan and His Orchestra recorded it for Victor in New York on 1 April 1937 (DAHR matrix BS-06592); a Mr. Trumpet blog post on Berigan\'s version says it was probably arranged by Joe Lippman.',
      'Victor also issued 1937 versions by Ted Mack\'s orchestra and Kay Thompson\'s orchestra with the Rhythm Singers (DAHR; exact session dates not read).',
    ],
    sources: [
      { label: 'billieholiday.be: Carelessly', url: 'https://billieholiday.be/song/0041_carelessly.html' },
      { label: 'DAHR: Brunswick 7867 (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/526153' },
      { label: 'DAHR: Victor matrix BS-06592, Bunny Berigan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200026618' },
      { label: 'Mr. Trumpet: Carelessly (1937)', url: 'https://bunnyberiganmrtrumpet.com/2020/08/31/carelessly-1937/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1053. Big Noise from Winnetka ─────────────────────────────
  {
    id: 'big-noise-from-winnetka',
    rank: 1053,
    title: 'Big Noise from Winnetka',
    year: 1938,
    music: ['Bob Haggart', 'Ray Bauduc'],
    lyrics: ['Gil Rodin', 'Bob Crosby'],
    origin: 'Bass-and-drums showpiece improvised in 1938 by Bob Haggart and Ray Bauduc of Bob Crosby\'s band at the Blackhawk restaurant in Chicago while other musicians were late back from a break; Haggart whistles the melody over his own bass line. They recorded it with the band\'s Bob-Cats the same autumn, and the tune became a drummer\'s standard.',
    firstRecording: {
      performer: 'Bob Haggart and Ray Bauduc (Bob Crosby\'s Bob-Cats)',
      recorded: '1938-10-14',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix 91518, "The big noise from Winnetka" by Bob Haggart with Ray Bauduc, taken in Chicago on 14 October 1938 and issued on Decca 2208 (seen through search results); the same session also made "I hear you talking" by the Bob Cats. Wikipedia names the Haggart and Bauduc duet as the original recording.',
    },
    facts: [
      'Wikipedia credits Bob Haggart and Ray Bauduc as composers, with lyrics later added by Gil Rodin and Bob Crosby.',
      'The duet is Haggart\'s bass (and whistling) with Bauduc on drums; the Crosby band re-recorded it with the full orchestra in Los Angeles on 23 December 1940 (DAHR matrix DLA 2292, Decca 3611).',
      'Haggart and Bauduc played it in the 1941 film Let\'s Make Music and in Reveille with Beverly (1943) (Wikipedia).',
      'Bob Haggart\'s Lawson-Haggart Jazz Band recorded it for Decca on 8 May 1954 (DAHR matrix 87961, issued on LP DL-8151).',
      'Later versions include Gene Krupa\'s live album (1959), Cozy Cole\'s 1963 single (Billboard Bubbling Under no. 121) and Bette Midler\'s 1979 disco 12-inch (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Big Noise from Winnetka', url: 'https://en.wikipedia.org/wiki/Big_Noise_from_Winnetka' },
      { label: 'DAHR: Decca matrix 91518, Bob Haggart (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000282869' },
      { label: 'DAHR: Decca matrix DLA 2292, Bob Crosby Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000268715' },
      { label: 'DAHR: Decca matrix 87961, Lawson-Haggart Jazz Band (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000316178' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1054. Yes, Indeed! ─────────────────────────────
  {
    id: 'yes-indeed',
    rank: 1054,
    title: 'Yes, Indeed!',
    year: 1941,
    music: ['Sy Oliver'],
    lyrics: [],
    origin: 'Jump-spiritual written by the trumpeter-arranger Sy Oliver, who first offered it to his former boss Jimmie Lunceford; Lunceford refused it as sacrilegious. Tommy Dorsey, whose staff arranger Oliver had become, recorded it with Jo Stafford and Oliver trading vocals in February 1941 and it reached number 4 on the Billboard chart that summer.',
    firstRecording: {
      performer: 'Bing Crosby and Connee Boswell',
      recorded: '1940-12-13',
      certainty: 'earliest-known',
      note: 'A DAHR search snippet lists Decca matrix DLA 2272, "Yes indeed!" by Connie Boswell and Bing Crosby, with the session date 13 December 1940 and Bob Crosby\'s Bob Cats personnel, issued on Decca 3689 (only the search snippet was seen; DAHR fetches answer 405). If that holds it predates Tommy Dorsey\'s Victor session of 17 February 1941 (DAHR matrix BS-060908, with Jo Stafford and Sy Oliver), which Wikipedia treats as the main recording. originals.be lists the Crosby/Boswell record as the earliest version.',
    },
    facts: [
      'Wikipedia says Oliver wrote the song for Jimmie Lunceford, who turned it down as sacrilegious, and that Tommy Dorsey\'s recording charted in summer 1941 (number 4 on Billboard).',
      'Dorsey\'s Victor session was on 17 February 1941 (DAHR matrix BS-060908, credited Sy Oliver, Jo Stafford, Tommy Dorsey Orchestra).',
      'Teddy Powell\'s orchestra with Ruth Gaylor recorded it as "Yes, Indeed! (A jive spiritual)" for Victor on 18 July 1941 (DAHR matrix BS-066964, seen through search results); Harry James with Dick Haymes cut it for Columbia the same year (matrix CO30806, date not read).',
      'Ray Charles recorded it for his Atlantic album Yes Indeed!! (sessions 1952-58, released October 1958; 2:12), and Dinah Shore sang it on Dinah, Yes Indeed! (Capitol, recorded 1958; 5:12) (Wikipedia).',
      'originals.be lists covers by Della Reese, Bill Haley, Pat Boone, the Isley Brothers, B.B. King, Julie London, Frank Sinatra, Pete Fountain, Chubby Checker, the Righteous Brothers, Big Maybelle and Georgie Fame.',
    ],
    sources: [
      { label: 'Wikipedia: Yes, Indeed! (1941 song)', url: 'https://en.wikipedia.org/wiki/Yes,_Indeed!_(1941_song)' },
      { label: 'DAHR: Victor matrix BS-060908, Tommy Dorsey (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200048859' },
      { label: 'DAHR: Decca matrix DLA 2272, Connie Boswell and Bing Crosby (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000268695' },
      { label: 'DAHR: Victor matrix BS-066964, Teddy Powell (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200051641' },
      { label: 'originals.be: Yes Indeed (versions list)', url: 'https://www.originals.be/en/originals/18633' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1055. (I've Got a Gal In) Kalamazoo ─────────────────────────────
  {
    id: 'ive-got-a-gal-in-kalamazoo',
    rank: 1055,
    title: '(I\'ve Got a Gal In) Kalamazoo',
    year: 1942,
    music: ['Harry Warren'],
    lyrics: ['Mack Gordon'],
    origin: 'Novelty song by Harry Warren (music) and Mack Gordon (words) for the 1942 Fox film Orchestra Wives, in which the Nicholas Brothers danced to it. Glenn Miller\'s band, with Tex Beneke, Marion Hutton and the Modernaires, recorded it in Hollywood on 20 May 1942; it was Billboard\'s best-selling record of that year and the song earned an Oscar nomination.',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra',
      recorded: '1942-05-20',
      certainty: 'documented',
      note: 'Wikipedia dates the Glenn Miller record to 20 May 1942 in Hollywood (arranged by Jerry Gray; vocals Tex Beneke, Marion Hutton and the Modernaires; Victor 27934 with "At Last"). DAHR\'s date listing for 20 May 1942 agrees (seen through search results).',
    },
    facts: [
      'Wikipedia credits Mack Gordon (lyrics) and Harry Warren (music); the film performer was the fictional Gene Morrison Orchestra, standing in for Glenn Miller\'s band.',
      'Miller\'s record, issued on Victor 27934, was named Billboard\'s best-selling record of 1942 and the song was nominated for the Academy Award for Best Original Song (Wikipedia).',
      'Jimmy Dorsey recorded it for Decca in New York on 2 June 1942 (DAHR matrix 70810, Decca 18433), and the Four King Sisters with the Rhythm Reys made a Victor version on 10 July 1942 (matrix BS-075550).',
      'The Andrews Sisters recorded it for Decca on 17 July 1942 (DAHR matrix 71103, Decca 18464).',
      'Tex Beneke later re-recorded it with his own orchestra; that version has an extended introduction and runs 4:34 against Miller\'s 3:14.',
    ],
    sources: [
      { label: 'Wikipedia: (I\'ve Got a Gal in) Kalamazoo', url: 'https://en.wikipedia.org/wiki/(I%27ve_Got_a_Gal_in)_Kalamazoo' },
      { label: 'DAHR: Victor 27934, Glenn Miller (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/25980' },
      { label: 'DAHR: Decca matrix 70810, Jimmy Dorsey (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000298923' },
      { label: 'DAHR: Decca matrix 71103, The Andrews Sisters (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299216' },
      { label: 'DAHR: Victor matrix BS-075550, Four King Sisters (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200055808' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1056. Don't Sit Under the Apple Tree (with Anyone Else but Me) ─────────────────────────────
  {
    id: 'dont-sit-under-the-apple-tree',
    rank: 1056,
    title: 'Don\'t Sit Under the Apple Tree (with Anyone Else but Me)',
    year: 1942,
    music: ['Sam H. Stept'],
    lyrics: ['Lew Brown', 'Charles Tobias'],
    origin: 'Wartime song by Sam H. Stept (music) with Lew Brown and Charles Tobias (words). The tune began as "Anywhere the Bluebird Goes" in the 1939 Broadway show Yokel Boy; after Pearl Harbor the lyric was rewritten as a soldier\'s warning to his sweetheart. Glenn Miller\'s 18 February 1942 record was a number-two hit, and the Andrews Sisters\' record also charted.',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra',
      recorded: '1942-02-18',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Glenn Miller\'s recording to 18 February 1942 (Bluebird B-11474, with Tex Beneke, Marion Hutton and the Modernaires; released 6 March 1942, number 2 on Billboard) and does not name an earlier record of the revised 1942 lyric. The earlier "Anywhere the Bluebird Goes" version from Yokel Boy (1939) has no dated record found.',
    },
    facts: [
      'Wikipedia credits the melody to Sam H. Stept and the lyrics to Lew Brown and Charles Tobias, and says Stept\'s melody is an updated take on the English folk song "Long, Long Ago".',
      'Miller\'s record was the B-side of "The Lamplighter\'s Serenade" on Bluebird B-11474 and spent 13 weeks on the Billboard chart (Wikipedia).',
      'Bob Crosby\'s Orchestra (Decca matrix DLA 2930) and the Jesters with Guy Bonham (Decca 70434, Decca 4281) both recorded it on 3 March 1942; Art Jarrett\'s orchestra followed for Victor on 16 March (BS-074142) (DAHR, seen through search results).',
      'The Andrews Sisters recorded it for Decca on 4 April 1942 (DAHR matrix DLA 2973, Decca 18312), with Vic Schoen\'s orchestra; it reached number 16 and entered the Grammy Hall of Fame in 2016.',
      'They performed it in the film Private Buckaroo (1942); Bing Crosby (1962), Barry Manilow (1994) and Carol Channing with T. Graham Brown (2012) are among later versions (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Don\'t Sit Under the Apple Tree', url: 'https://en.wikipedia.org/wiki/Don%27t_Sit_Under_the_Apple_Tree_(with_Anyone_Else_but_Me)' },
      { label: 'History on the Net: Glenn Miller recording of 18 February 1942', url: 'https://historyonthenet.com/authentichistory/1939-1945/3-music/11-Separation/19420218_Dont_Sit_Under_The_Apple_Tree-Glenn_Miller.html' },
      { label: 'DAHR: Decca matrix DLA 2973, The Andrews Sisters (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000269396' },
      { label: 'DAHR: Decca matrix 70434, The Jesters (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000298547' },
      { label: 'DAHR: Bob Crosby Orchestra recordings (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/mastertalent/detail/304796/Bob_Crosby_Orchestra?Matrix_page=12' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1057. Beat Me Daddy, Eight to the Bar ─────────────────────────────
  {
    id: 'beat-me-daddy-eight-to-the-bar',
    rank: 1057,
    title: 'Beat Me Daddy, Eight to the Bar',
    year: 1940,
    music: ['Don Raye', 'Hughie Prince', 'Ray McKinley'],
    lyrics: [],
    origin: 'Boogie-woogie novelty of 1940 by Don Raye, Hughie Prince and the drummer Ray McKinley (credited under his wife\'s maiden name, Eleanore Sheehy, because of a publishing contract). McKinley took the phrase from asking the pianist Freddie Slack for an "eight to the bar" boogie beat. Will Bradley\'s band, with McKinley singing and Slack on piano, recorded it first on 21 May 1940.',
    firstRecording: {
      performer: 'Will Bradley and His Orchestra (Ray McKinley vocal)',
      recorded: '1940-05-21',
      certainty: 'documented',
      note: 'Wikipedia says Will Bradley\'s orchestra, with Ray McKinley on vocal and Freddie Slack on piano, recorded it on 21 May 1940 for Columbia (35530, with Part 2 on the reverse). The Andrews Sisters (3 and 28 August 1940), Glenn Miller (12 September 1940) and Woody Herman followed.',
    },
    facts: [
      'Wikipedia credits Don Raye, Hughie Prince and Ray McKinley (credited as Eleanore Sheehy); it was published by Leeds Music in 1940 and runs 2:39 on the Bradley record.',
      'The Andrews Sisters recorded it for Decca in New York on 28 August 1940 (DAHR matrix 68020, Decca 3375; an earlier take, matrix 67961, is dated 3 August 1940).',
      'Glenn Miller\'s version with Jack Lathrop was recorded for Bluebird on 12 September 1940 (DAHR matrix BS-056107, Bluebird B-10876).',
      'Ella Fitzgerald recorded it with Russell Garcia\'s orchestra at United Recorders, Hollywood, on 3 September 1959 for Get Happy! (2:28; Wikipedia).',
      'Commander Cody and His Lost Planet Airmen recorded a live version in Ann Arbor in April 1971 for Lost in the Ozone (5:08) and later re-cut it as a 1972 single that reached number 81 on the Hot 100.',
    ],
    sources: [
      { label: 'Wikipedia: Beat Me Daddy, Eight to the Bar', url: 'https://en.wikipedia.org/wiki/Beat_Me_Daddy,_Eight_to_the_Bar' },
      { label: 'DAHR: Decca matrix 68020, The Andrews Sisters (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000296133' },
      { label: 'DAHR: Victor matrix BS-056107, Glenn Miller (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200046707' },
      { label: 'Wikipedia: Get Happy! (Ella Fitzgerald album)', url: 'https://en.wikipedia.org/wiki/Get_Happy!_(Ella_Fitzgerald_album)' },
      { label: 'Wikipedia: Lost in the Ozone', url: 'https://en.wikipedia.org/wiki/Lost_in_the_Ozone' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
