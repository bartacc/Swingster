// Swingster catalog, tunes #1025–#1033: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song/album
//   articles, MusicBrainz web-service searches (crowd-edited; used for release dates and lengths), news and
//   label pages for reissued live albums, and search-result snippets of the UCSB Discography of American
//   Historical Recordings (DAHR; direct fetches answer 405).
//   See research/first-recordings-1025-1033.md for every candidate version and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - Rank 1026 is Louis Jordan's 1946 song only, not the Shirley and Lee song of the same title.
// - Spotify matching is pending: every tune below has `recordings: []` until the matching step runs on the
//   query lines in .matching/extras/1025-1033/queries.txt.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1025. Why Don't You Do Right? ─────────────────────────────
  {
    id: 'why-dont-you-do-right',
    rank: 1025,
    title: 'Why Don\'t You Do Right?',
    year: 1936,
    music: ['Kansas Joe McCoy'],
    lyrics: ['Kansas Joe McCoy'],
    origin: 'Blues-jazz song by Kansas Joe McCoy. The melody was first recorded in Chicago in October 1936 by the Harlem Hamfats, which McCoy and Herb Morand belonged to, as the marijuana-themed "Weed Smoker\'s Dream"; McCoy later rewrote the words from a woman\'s point of view (a scolding of a penniless lover) and retitled it, and Lil Green\'s 1941 record made it a hit before Peggy Lee\'s 1942 Benny Goodman version sold over a million.',
    firstRecording: {
      performer: 'Harlem Hamfats (as "Weed Smoker\'s Dream")',
      recorded: '1936-10-02',
      certainty: 'earliest-known',
      note: 'Same melody under another title. Wikipedia says the Harlem Hamfats recorded "Weed Smoker\'s Dream" in Chicago on 2 October 1936 for Decca (credited McCoy-Moran) and calls it the original recording; DAHR lists Decca matrix 90915 ("Weed smoker\'s dream (Why don\'t you do it now?)") with that date, issued on Decca 7234 as the coupling of "Little Girl". The later retitled lyric first appears on Lil Green\'s Bluebird B-8714 of 23 April 1941 (DAHR). Nora Lee King recorded "Why Don\'t You Do Right" for Decca on 11 September 1941 (DAHR), before Peggy Lee\'s 27 July 1942 Goodman record.',
    },
    facts: [
      'Wikipedia says the Harlem Hamfats, a jazz band that included McCoy and Herb Morand, recorded "Weed Smoker\'s Dream" in Chicago on 2 October 1936; it was the B-side of "Little Girl" on Decca and its words were about a marijuana smoker regretting lost chances.',
      'McCoy later reworked the melody and lyric as "Why Don\'t You Do Right?" from a woman\'s point of view; Lil Green recorded it for Bluebird on 23 April 1941 (DAHR), with Big Bill Broonzy on guitar according to Wikipedia.',
      'Peggy Lee said in 1971 that she had played Lil Green\'s record over and over; her version with Benny Goodman\'s orchestra was recorded in New York on 27 July 1942, sold over a million and reached number four on the Billboard chart.',
      'Nora Lee King\'s Decca 7866 (recorded 11 September 1941, DAHR) is a third early version, issued before the Goodman record.',
      'Lee and Goodman performed it in the 1943 film Stage Door Canteen; Amy Irving sang it as Jessica Rabbit in Who Framed Roger Rabbit (1988), and Lee\'s soundie version was used in Fallout: New Vegas.',
    ],
    sources: [
      { label: 'Wikipedia: Why Don\'t You Do Right?', url: 'https://en.wikipedia.org/wiki/Why_Don%27t_You_Do_Right%3F' },
      { label: 'DAHR: Decca matrix 90915, Weed smoker\'s dream, Harlem Hamfats (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000282266' },
      { label: 'DAHR: Bluebird matrix BS-064130, Why don\'t you do it right, Lil Green (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200050279' },
      { label: 'DAHR: Decca matrix 69743, Why don\'t you do right, Nora Lee King (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000297856' },
      { label: 'DAHR: Columbia matrix CO33048, Benny Goodman and Peggy Lee (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000599548' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1026. Let the Good Times Roll ─────────────────────────────
  {
    id: 'let-the-good-times-roll',
    rank: 1026,
    title: 'Let the Good Times Roll',
    year: 1946,
    music: ['Sam Theard', 'Fleecie Moore'],
    lyrics: ['Sam Theard', 'Fleecie Moore'],
    origin: 'Mid-tempo twelve-bar jump blues recorded by Louis Jordan and His Tympany Five for Decca in New York on 26 June 1946. Sam Theard, a New Orleans-born blues singer and songwriter, showed Jordan the song in Chicago in 1942; the writing credit went to Theard and Fleecie Moore. It is a different song from the Shirley and Lee R&B hit of 1956 that shares its title.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1946-06-26',
      certainty: 'earliest-known',
      note: 'Wikipedia gives the session as 26 June 1946 in New York and the release as December 1946 on Decca 23741 (backed with "Ain\'t Nobody Here but Us Chickens"); DAHR lists Decca matrix 73645 for the title. No earlier recording of this song was found.',
    },
    facts: [
      'Louis Jordan and His Tympany Five recorded it in New York on 26 June 1946; it came out on Decca 23741 in December 1946 and reached number two on the Billboard R&B chart in 1947 (Wikipedia).',
      'Sam Theard first showed the song to Jordan in 1942 while playing Chicago clubs; Fleecie Moore, Jordan\'s wife, was co-credited and Wikipedia notes her name was sometimes put in for his to get round a publishing contract.',
      'It won a Grammy Hall of Fame Award in 2009 and the Blues Foundation\'s Classic of Blues Recording award in 2013, the citation noting that it became a standard show opener for B.B. King and Koko Taylor.',
      'Ray Charles recorded it for The Genius of Ray Charles in 1959 (arranged by Quincy Jones); that version won the Grammy for Best Rhythm and Blues Performance in 1961 and has been the model for many later covers.',
      'B.B. King made it a track of his 1999 tribute album Let the Good Times Roll: The Music of Louis Jordan; Shirley and Lee\'s 1956 hit of the same title is a different song.',
    ],
    sources: [
      { label: 'Wikipedia: Let the Good Times Roll (Louis Jordan song)', url: 'https://en.wikipedia.org/wiki/Let_the_Good_Times_Roll_(Louis_Jordan_song)' },
      { label: 'DAHR: Decca matrix 73645, Louis Jordan and his Tympany Five (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301862' },
      { label: 'Old Time Blues: Decca 23741', url: 'https://oldtimeblues.net/2016/07/08/decca-23741-louis-jordan-and-his-tympany-five-1946/' },
      { label: 'Wikipedia: The Genius of Ray Charles', url: 'https://en.wikipedia.org/wiki/The_Genius_of_Ray_Charles' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1027. Fine Brown Frame ─────────────────────────────
  {
    id: 'fine-brown-frame',
    rank: 1027,
    title: 'Fine Brown Frame',
    year: 1944,
    music: ['Guadalupe Cartiero', 'J. Mayo Williams'],
    lyrics: [],
    origin: 'Mid-tempo rhythm and blues number first recorded by Buddy Johnson\'s orchestra for Decca in New York on 4 October 1944 and issued in late 1946; Nellie Lutcher\'s 1948 Capitol cover was a hit and made it her signature.',
    firstRecording: {
      performer: 'Buddy Johnson and His Orchestra',
      recorded: '1944-10-04',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 72409, "Fine brown frame", by the Buddy Johnson Orchestra, recorded 4 October 1944 in New York and issued on Decca 48019 in late 1946 (one 78 listing shows June 1945, sources differ on the release date). Nellie Lutcher\'s Capitol 15032 followed in 1948. No earlier recording was found.',
    },
    facts: [
      'DAHR dates Buddy Johnson\'s Decca master to 4 October 1944; the record was released late in 1946 (Decca 48019), and one 1940s source says Johnson himself sang the vocal.',
      'Songwriter credits on the originals.be page are Guadalupe Cartiero and J. Mayo Williams.',
      'Nellie Lutcher\'s version on Capitol 15032 (1948) was her third number-two R&B hit of that year.',
      'The Thad Jones/Mel Lewis Orchestra with Ruth Brown recorded it in June-July 1968 for Solid State; Wikipedia says that album was also issued under the title Fine Brown Frame.',
      'Lou Rawls and Dianne Reeves made it a duet in 1989; Etta Jones included it on her 1998 Buddy Johnson tribute My Buddy.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 72409, Fine brown frame, Buddy Johnson Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000300626' },
      { label: 'DAHR: Decca 48019 (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/323732' },
      { label: 'originals.be: Fine Brown Frame', url: 'https://www.originals.be/en/originals/1818' },
      { label: '45worlds: Capitol 15032, Nellie Lutcher', url: 'https://mail.45worlds.com/78rpm/record/15032us' },
      { label: 'Wikipedia: Fine Brown Frame (1968 album)', url: 'https://en.wikipedia.org/wiki/Fine_Brown_Frame' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1028. Rock It for Me ─────────────────────────────
  {
    id: 'rock-it-for-me',
    rank: 1028,
    title: 'Rock It for Me',
    year: 1937,
    music: ['Kay Werner', 'Sue Werner'],
    lyrics: ['Kay Werner', 'Sue Werner'],
    origin: 'Swing novelty written by the twin sisters Kay and Sue Werner, first recorded in New York in August 1937 by Teddy Grace and in November 1937 by Chick Webb with Ella Fitzgerald; the lyric is an early popular use of the phrase "rock and roll".',
    firstRecording: {
      performer: 'Teddy Grace',
      recorded: '1937-08-03',
      certainty: 'earliest-known',
      note: 'Earlier than the Chick Webb record named in the hint. DAHR\'s entry for Decca 1398 lists matrix 62492, "Rock it for me" by Teddy Grace (vocal with Slats Long clarinet, Frank Froeba piano, Frank Victor guitar, Haig Stephens bass, Stan King drums), take A, 3 August 1937, New York, coupled with "I\'m losing my mind over you". Chick Webb\'s Decca 62738 followed on 1 November 1937 (DAHR). A DAHR snippet was the source for both dates.',
    },
    facts: [
      'Wikipedia calls it a 1938 song by twins Kay and Sue Werner, issued as a single by Chick Webb with Ella Fitzgerald that year (number 19 on the US Billboard chart); DAHR dates Webb\'s master (Decca 62738) to 1 November 1937, so 1938 is the release year.',
      'The lyric mentions a new kind of rhythm and sets it against symphony and opera; Wikipedia notes it as an early reference to "rock and roll" years before the term was widely used for a genre.',
      'Teddy Grace\'s Decca 1398 (recorded 3 August 1937, DAHR) predates Webb\'s record by three months.',
      'Hot Lips Page recorded it for Bluebird (B-7567) on 27 April 1938, and Mildred Bailey with Red Norvo\'s orchestra cut it in April 1938.',
      'Ella Fitzgerald kept it in her live act: a 1961 Berlin concert and the 1961-62 Crescendo club recordings both include it.',
    ],
    sources: [
      { label: 'Wikipedia: Rock It for Me', url: 'https://en.wikipedia.org/wiki/Rock_It_for_Me' },
      { label: 'DAHR: Decca matrix 62492, Rock it for me, Teddy Grace (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290605' },
      { label: 'DAHR: Decca matrix 62738, Rock it for me, Chick Webb Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290851' },
      { label: 'DAHR: Victor matrix BS-022926, Hot Lips Page (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200032228' },
      { label: 'Wikipedia: Ella Returns to Berlin', url: 'https://en.wikipedia.org/wiki/Ella_Returns_to_Berlin' },
      { label: 'Wikipedia: Twelve Nights in Hollywood', url: 'https://en.wikipedia.org/wiki/Twelve_Nights_in_Hollywood' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1029. Knock Me a Kiss ─────────────────────────────
  {
    id: 'knock-me-a-kiss',
    rank: 1029,
    title: 'Knock Me a Kiss',
    year: 1941,
    music: ['Mike Jackson'],
    lyrics: ['Andy Razaf'],
    origin: 'Jump-blues novelty by Mike Jackson (music) and Andy Razaf (lyrics), first recorded by Louis Jordan and His Tympany Five in November 1941 and a hit on Decca 8593 in 1942.',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1941-11-15',
      certainty: 'earliest-known',
      note: 'DAHR (search summary) lists Decca matrix 93786 as 15 November 1941 and Wikipedia gives November 1941, issued on Decca 8593 (backed with "I\'m Gonna Move to the Outskirts of Town") in 1942. Gene Krupa\'s Columbia 36591 (26 February 1942) and Jimmie Lunceford\'s Decca (26 June 1942) are later. No earlier recording was found.',
    },
    facts: [
      'Louis Jordan and His Tympany Five recorded it in November 1941 (DAHR: 15 November 1941, Chicago); Decca 8593 was an immediate hit in 1942, before the Harlem Hit Parade chart began that October (Wikipedia).',
      'Gene Krupa\'s orchestra recorded it for Columbia 36591 on 26 February 1942 with a vocal by Roy Eldridge, on the same disc as Anita O\'Day\'s "Deliver Me to Tennessee".',
      'Jimmie Lunceford cut it in Los Angeles on 26 June 1942 (Decca matrix L 3065, Decca 18463).',
      'Ella Fitzgerald recorded it on 22-23 November 1958 for Ella Swings Lightly (Verve), where it runs 4:06.',
      'B.B. King included it (2:41) on his 1999 album Let the Good Times Roll: The Music of Louis Jordan.',
    ],
    sources: [
      { label: 'Wikipedia: Knock Me a Kiss', url: 'https://en.wikipedia.org/wiki/Knock_Me_a_Kiss' },
      { label: 'DAHR: Decca matrix 93786, Louis Jordan and his Tympany Five (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000285137' },
      { label: 'DAHR: Decca matrix L 3065, Jimmie Lunceford (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000269488' },
      { label: 'Wikipedia: Ella Swings Lightly', url: 'https://en.wikipedia.org/wiki/Ella_Swings_Lightly' },
      { label: 'Gene Krupa discography (seen through search results)', url: 'https://gkrp.net/?p=227' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1030. Life Is So Peculiar ─────────────────────────────
  {
    id: 'life-is-so-peculiar',
    rank: 1030,
    title: 'Life Is So Peculiar',
    year: 1950,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Burke'],
    origin: 'Novelty song by Jimmy Van Heusen and Johnny Burke from the Bing Crosby film Mr. Music (1950). Crosby sang it in the film with Peggy Lee; because Lee was under contract to Capitol, Decca had Crosby record it with the Andrews Sisters in Los Angeles on 24 March 1950, and several other 1950 versions followed, among them Louis Armstrong\'s duet with Louis Jordan.',
    firstRecording: {
      performer: 'Bing Crosby and the Andrews Sisters',
      recorded: '1950-03-24',
      certainty: 'earliest-known',
      note: 'Wikipedia\'s Songs from Mr. Music article and DAHR (Decca matrix L 5451, session 24 March 1950, Los Angeles, issued as Decca 27173 in album A-790) agree on the date. Peggy Lee\'s Capitol 1244 (released October 1950) and Frank Sinatra\'s Columbia record (1950) have no session date that sources agree on; Armstrong and Jordan recorded 23 August 1950. The film soundtrack itself was not issued at the time.',
    },
    facts: [
      'The song comes from the 1950 Paramount film Mr. Music, which has words by Johnny Burke and music by Jimmy Van Heusen; Bing Crosby sang it with Peggy Lee on screen.',
      'Peggy Lee was a Capitol artist, so Decca\'s issue was made with Crosby and the Andrews Sisters (Vic Schoen\'s orchestra) on 24 March 1950; Lee\'s own Capitol 1244, with Dave Barbour\'s orchestra, appeared in October 1950.',
      'Louis Armstrong and Louis Jordan and his Tympany Five cut it in New York on 23 August 1950 (Decca 27212, coupled with "You Rascal You"); producer Milt Gabler paired the two Decca stars.',
      'Frank Sinatra recorded it for Columbia in 1950 with Percy Faith\'s orchestra; sources differ between 28 June and 2 August 1950.',
      'The Jordan-Armstrong record was reused in the Five Guys Named Moe stage-show catalogue and on Ennio Morricone\'s 1994 Love Affair soundtrack.',
    ],
    sources: [
      { label: 'Wikipedia: Songs from Mr. Music', url: 'https://en.wikipedia.org/wiki/Songs_from_Mr._Music' },
      { label: 'DAHR: Decca matrix L 5451, Life is so peculiar, Andrews Sisters and Bing Crosby (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000271874' },
      { label: 'DAHR: Decca matrix 76744, Louis Armstrong and Louis Jordan (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000304961' },
      { label: 'JazzWax: Armstrong and Jordan, Two Sides', url: 'https://www.jazzwax.com/p/armstrong-and-jordan-two-sideshtml' },
      { label: '45worlds: Capitol 1244, Peggy Lee', url: 'https://mail.45worlds.com/78rpm/record/capitol1244' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1031. All That Meat and No Potatoes ─────────────────────────────
  {
    id: 'all-that-meat-and-no-potatoes',
    rank: 1031,
    title: 'All That Meat and No Potatoes',
    year: 1941,
    music: ['Fats Waller'],
    lyrics: ['Ed Kirkeby'],
    origin: 'Bawdy rent-party style novelty written by Fats Waller with his manager Ed Kirkeby and recorded by Waller and His Rhythm for Victor/Bluebird in New York on 20 March 1941.',
    firstRecording: {
      performer: 'Fats Waller and His Rhythm',
      recorded: '1941-03-20',
      certainty: 'earliest-known',
      note: 'DAHR lists Victor matrix BS-062765 recorded 20 March 1941 and issued on Bluebird B-11102 (released 4 April 1941, per the Victor blue history card). The next dated version, Bon Bon and His Buddies on Decca 8567, was recorded 23 July 1941 (DAHR). No earlier recording was found.',
    },
    facts: [
      'Waller recorded it on 20 March 1941 for Victor with Al Casey on guitar, Bugs Hamilton on trumpet and Slick Jones on drums (DAHR); Bluebird B-11102 came out on 4 April 1941.',
      'A V-Disc edit of the Waller master was issued in November 1944 (DAHR note).',
      'Bon Bon and His Buddies (the Three Keys\' Bon Bon Tunnell) recorded it for Decca 8567 on 23 July 1941 in New York (DAHR).',
      'Louis Armstrong and His All-Stars recorded it with Velma Middleton as a duet on Satch Plays Fats (Columbia, April-May 1955); reviews are split on whether the duet works.',
      'Modern swing bands such as Gordon Webster\'s (This., 2017) and the New Orleans Jazz Vipers have played it.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-062765, Fats Waller and his Rhythm (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200049601' },
      { label: 'DAHR: Bluebird B-11102 (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/59712' },
      { label: 'DAHR: Decca matrix 69560, Bon Bon and his Buddies (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000297673' },
      { label: 'Wikipedia: Satch Plays Fats', url: 'https://en.wikipedia.org/wiki/Satch_Plays_Fats' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1032. Hallelujah I Love Her So ─────────────────────────────
  {
    id: 'hallelujah-i-love-her-so',
    rank: 1032,
    title: 'Hallelujah I Love Her So',
    year: 1955,
    music: ['Ray Charles'],
    lyrics: ['Ray Charles'],
    origin: 'Rhythm and blues song by Ray Charles, recorded for Atlantic in New York on 30 November 1955 and released in May 1956; its rocking, gospel-flavoured shuffle made it a favourite of early rock and roll and British beat groups.',
    firstRecording: {
      performer: 'Ray Charles',
      recorded: '1955-11-30',
      certainty: 'documented',
      note: 'Wikipedia says Charles recorded it on 30 November 1955 for Atlantic (producer Jerry Wexler), released May 1956 (number five R&B); DAHR has Atlantic matrix 1769. Eddie Cochran\'s cover followed on 31 August 1959.',
    },
    facts: [
      'Ray Charles recorded it on 30 November 1955 for Atlantic, released in May 1956; it reached number five on the Billboard R&B chart and later opened his 1957 debut LP (Wikipedia).',
      'Wikipedia notes the song is loosely based on Ike Turner\'s "Get It Over Baby" (1953).',
      'Eddie Cochran recorded it on 31 August 1959 for Liberty (released November 1959; UK number 22 in 1960).',
      'The Quarrymen (later the Beatles) played it in 1960 and the Beatles performed it at Hamburg\'s Star-Club in December 1962.',
      'George Jones and Brenda Lee recorded it as a country duet ("Hallelujah, I Love You So") in 1984, which reached number 15 on the country chart.',
    ],
    sources: [
      { label: 'Wikipedia: Hallelujah I Love Her So', url: 'https://en.wikipedia.org/wiki/Hallelujah_I_Love_Her_So' },
      { label: 'DAHR: Atlantic matrix 1769, Ray Charles (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000495916' },
      { label: 'uDiscoverMusic: Eddie Cochran covers Ray Charles', url: 'https://www.udiscovermusic.com/stories/eddie-cochran-hallelujah-i-love-her-so-song/' },
    ],
    recordings: [], // TODO pending Spotify match
  },

  // ───────────────────────────── 1033. Crying My Heart Out for You ─────────────────────────────
  {
    id: 'crying-my-heart-out-for-you',
    rank: 1033,
    title: 'Crying My Heart Out for You',
    year: 1936,
    music: ['Claude Hopkins'],
    lyrics: ['J. C. Johnson'],
    origin: 'Swing ballad by pianist Claude Hopkins and lyricist J. C. Johnson, one of the numbers Johnson wrote for Chick Webb\'s band; recorded for Decca by Chick Webb with Ella Fitzgerald on 7 April 1936 (DAHR title "Cryin\' my heart out for you"). Not Neil Sedaka\'s 1962 song or Diana Ross\'s 1981 song with the same title.',
    firstRecording: {
      performer: 'Chick Webb and His Orchestra (vocal Ella Fitzgerald)',
      recorded: '1936-04-07',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 61000, "Cryin\' my heart out for you", Chick Webb Orchestra with vocalist (Ella Fitzgerald), recorded 7 April 1936 in New York, issued on Decca 785; a Presto Music track list for The Complete Decca Singles Vol. 1 gives 2 June 1936 instead, so the date is not firmly settled. Russ Morgan also recorded the song in 1936 (DAHR-derived artist list, no matrix date seen). No earlier recording was found.',
    },
    facts: [
      'J. C. Johnson, who wrote for Chick Webb\'s band when Ella Fitzgerald sang with it, is credited with the words; SecondHandSongs and Presto list Claude Hopkins as co-writer.',
      'DAHR dates the Chick Webb master (Decca matrix 61000) to 7 April 1936, though a Presto listing for the Decca singles box says 2 June 1936.',
      'Russ Morgan\'s orchestra also recorded it in 1936, and Tiny Hill\'s Decca master (matrix 72501) dates from the mid-1940s.',
      'Claude Hopkins himself played it on Swing Time! (Swingville, recorded 22 May 1963, with Budd Johnson and Vic Dickenson).',
      'Which tune dancers mean: the only swing-era tune with this title is the Webb-Fitzgerald one; the Neil Sedaka (1962), Diana Ross (1981) and Doris Day entries in MusicBrainz are different songs and were not used.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 61000, Cryin\' my heart out for you, Chick Webb Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000289113' },
      { label: 'Presto Music: The Complete Decca Singles Vol. 1 1935-1939', url: 'https://live.prestomusic.com/jazz/products/8496441--the-complete-decca-singles-vol-1-1935-1939' },
      { label: 'Wikipedia: J. C. Johnson', url: 'https://www.wikipedia.org/wiki/J._C._Johnson' },
      { label: 'Wikipedia: Swing Time! (Claude Hopkins album)', url: 'https://en.wikipedia.org/wiki/Swing_Time!' },
    ],
    recordings: [], // TODO pending Spotify match
  },

];
