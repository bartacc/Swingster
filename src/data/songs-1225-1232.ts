// Swingster catalog, tunes #1225–#1232: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight jump blues, early R&B and blues-and-swing numbers that dancers use for Lindy hop and blues:
// Buddy Johnson's Hittin' on Me, three Ray Charles numbers (What'd I Say; I Got a Woman; Mess Around), Charles Brown's
// Drifting Blues with Johnny Moore's Three Blazers, the novelty Rag Mop, Smack Dab in the Middle and Corrine, Corrina.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song, album and artist
//   articles, the Freddie Green Basie discography, 45worlds (search snippets only), honkingduck.com's Buddy Johnson
//   discography, Bear Family notes, SecondHandSongs (search snippets only; its pages return 403) and MusicBrainz
//   (crowd-edited). See research/first-recordings-1225-1232.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz and SecondHandSongs are crowd-edited; dates resting on either alone are
//   flagged in the note.
// - Rank 1225: DAHR (search snippet) gives the session as 17 February 1953; honkingduck.com and a 78rpm listing give
//   April 1953. Rank 1227: the Southern Tones' gospel record "It Must Be Jesus" (Duke 205, issued April 1954) is the
//   earlier issued record of the melody; its session date was not found, so only the year is used. Rank 1228:
//   Pinetop Smith's "Pine Top's Boogie Woogie" (1928) is echoed in the lyrics but is not treated as the same melody.
//   Rank 1229: the session is 14 September 1945 per Wikipedia and 11 September 1945 per Bear Family, so only the month
//   is used. Rank 1230: Red Allen's "Get the Mop (The Ignorant Stick)" (Victor 20-1808, recorded 14 January 1946) is
//   the record Wikipedia says "Rag Mop" was adapted from; the two melodies were not compared. Rank 1231: the proposed
//   Basie record is from January 1956, not 1955; the 1955 original is Charlie Calhoun's. Rank 1232: DAHR gives the Bo
//   Carter session as November 1928 (Wikipedia's text says December).
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1225. Hittin' on Me ─────────────────────────────
  {
    id: 'hittin-on-me',
    rank: 1225,
    title: 'Hittin\' on Me',
    year: 1953,
    music: ['Buddy Johnson'],
    lyrics: [],
    origin: 'A jumping blues written by the pianist and bandleader Buddy Johnson and sung by his sister Ella Johnson. The Buddy Johnson orchestra recorded it in New York in 1953 (DAHR, search snippet, gives 17 February 1953) for Mercury, which issued it on Mercury 70116 as the flip of "Ecstasy". Dancers use it for Lindy hop and blues dancing.',
    firstRecording: {
      performer: 'Buddy Johnson and His Orchestra',
      recorded: '1953-02-17',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet, Mercury matrix 9482 / YW9482) dates the session 17 February 1953; honkingduck.com and a Mercury 78rpm listing give April 1953 (honkingduck uses the first of the month for other entries too, so April may be a placeholder), and Discogs and MusicBrainz date the single March 1953. No earlier record of the tune was found. Mercury 70116 was coupled with "Ecstasy" (Nolan Lewis vocal).',
    },
    facts: [
      'Ella Johnson is the vocalist on "Hittin\' on Me"; the A-side "Ecstasy" is sung by Nolan Lewis (honkingduck.com).',
      'Etta Jones recorded a Buddy Johnson songbook album, My Buddy (MusicBrainz release date 1998), that includes it.',
    ],
    sources: [
      { label: 'DAHR: Mercury matrix 9482 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000539529' },
      { label: 'honkingduck.com: Buddy Johnson and His Orchestra discography', url: 'http://honkingduck.com/discography/artist/buddy_johnson_and_his_orchestra' },
      { label: '45worlds: Mercury 70116 (search snippet)', url: 'https://www.45worlds.com/78rpm/record/70116' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1226. What'd I Say ─────────────────────────────
  {
    id: 'whatd-i-say',
    rank: 1226,
    title: 'What\'d I Say',
    year: 1959,
    music: ['Ray Charles'],
    lyrics: [],
    origin: 'Ray Charles\'s call-and-response rhythm and blues number, built on a Latin-tinged electric-piano riff and the Raelettes\' answers. Charles recorded it with his band and the Raelettes on 18 February 1959 (Wikipedia); Atlantic issued it in two parts as Atlantic 2031 in June 1959, and it also gave its name to his 1959 album. Dancers use it for Lindy hop and rock and roll.',
    firstRecording: {
      performer: 'Ray Charles',
      recorded: '1959-02-18',
      certainty: 'documented',
      note: 'Wikipedia gives 18 February 1959 for the session; the single (Parts 1 and 2, 3:05 and 1:59) came out in June 1959. No earlier record of the tune was found.',
    },
    facts: [
      'Wikipedia: Charles played it live, again with the Raelettes, on the 28 May 1959 Atlanta concert released as Ray Charles in Person (Atlantic, July 1960); that live version is a remake, not the first recording.',
      'Wikipedia: Jerry Lee Lewis (single February 1961), Bobby Darin (album March 1962) and Elvis Presley (B-side of "Viva Las Vegas", 1964) all covered it.',
    ],
    sources: [
      { label: 'Wikipedia: What\'d I Say', url: 'https://en.wikipedia.org/wiki/What%27d_I_Say' },
      { label: 'Wikipedia: Ray Charles in Person', url: 'https://en.wikipedia.org/wiki/Ray_Charles_in_Person' },
      { label: 'Wikipedia: Jerry Lee\'s Greatest!', url: 'https://en.wikipedia.org/wiki/Jerry_Lee%27s_Greatest!' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1227. I Got a Woman ─────────────────────────────
  {
    id: 'i-got-a-woman-charles',
    rank: 1227,
    title: 'I Got a Woman',
    year: 1954,
    music: ['Ray Charles', 'Renald Richard'],
    lyrics: [],
    origin: 'The rhythm and blues hit that Ray Charles built on the gospel record "It Must Be Jesus" by the Southern Tones (Duke 205, issued April 1954), which he heard on the radio while touring in summer 1954. Charles recorded it at the WGST studio in Atlanta on 18 November 1954 and Atlantic issued it as Atlantic 1050 in December 1954. Dancers use it for Lindy hop and blues dancing. It is not the Tin Pan Alley song "I Got a Woman Crazy for Me" (She\'s Funny That Way, #192).',
    firstRecording: {
      performer: 'The Southern Tones',
      recorded: '1954',
      certainty: 'earliest-known',
      note: 'As "It Must Be Jesus" (Bob King lead and writer), Duke 205, issued April 1954 (45worlds and Rate Your Music; Billboard advertisement 24 April 1954 per a forum thread). Gospel scholars, per KWBU and Wikipedia, say Charles\'s tune is based on it; the melody was not compared note for note and the Southern Tones\' session date was not found, so only the year is given. Ray Charles\'s own recording is dated 18 November 1954 (Wikipedia).',
    },
    facts: [
      'Wikipedia: Charles recorded it on 18 November 1954 at WGST in Atlanta; Atlantic 1050 was released in December 1954 (2:51).',
      'Charles recorded it live at the Newport Jazz Festival on 5 July 1958 (Ray Charles at Newport, Atlantic, 6:24); that is a remake.',
    ],
    sources: [
      { label: 'Wikipedia: I Got a Woman', url: 'https://en.wikipedia.org/wiki/I_Got_a_Woman' },
      { label: '45worlds: Duke 205, Southern Tones (search snippet)', url: 'https://www.45worlds.com/78rpm/record/205us' },
      { label: 'KWBU: Shout! Black Gospel Music Moments, It Must Be Jesus', url: 'https://www.kwbu.org/post/shout-black-gospel-music-moments-it-must-be-jesus' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1228. Mess Around ─────────────────────────────
  {
    id: 'mess-around',
    rank: 1228,
    title: 'Mess Around',
    year: 1953,
    music: ['Ahmet Ertegun'],
    lyrics: [],
    origin: 'A New Orleans-flavored boogie-woogie piano number written by Atlantic\'s Ahmet Ertegun under the pseudonym A. Nugetre, in the manner of Pinetop Smith\'s "Pine Top\'s Boogie Woogie". Ray Charles recorded it in New York on 17 May 1953 (Wikipedia; DAHR Atlantic matrix 1069) and Atlantic issued it as Atlantic 999 in June 1953. Dancers use it for Lindy hop and boogie-woogie.',
    firstRecording: {
      performer: 'Ray Charles',
      recorded: '1953-05-17',
      certainty: 'documented',
      note: 'Wikipedia gives 17 May 1953 and a 19 June 1953 release on Atlantic 999 (coupled with "Funny but I Still Love You"). The lyrics recall Pinetop Smith\'s 1928 "Pine Top\'s Boogie Woogie", and the riff has been compared with Cow Cow Davenport\'s "Cow Cow Blues" (1928), but neither is the same tune, so neither is treated as an earlier recording.',
    },
    facts: [
      'Wikipedia: the credit reads A. Nugetre, Ahmet Ertegun\'s name backwards; Ertegun named stride pianist Pete Johnson as his inspiration.',
      'The Animals recorded it on 16 November 1964 (The Animals on Tour, MGM, 1965) and Dr. John on Dr. John\'s Gumbo (1972).',
    ],
    sources: [
      { label: 'Wikipedia: Mess Around', url: 'https://en.wikipedia.org/wiki/Mess_Around' },
      { label: 'DAHR: Atlantic matrix 1069 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000495216' },
      { label: 'Wikipedia: The Animals on Tour', url: 'https://en.wikipedia.org/wiki/The_Animals_on_Tour' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1229. Drifting Blues ─────────────────────────────
  {
    id: 'drifting-blues',
    rank: 1229,
    title: 'Drifting Blues',
    year: 1945,
    music: ['Johnny Moore', 'Charles Brown', 'Eddie Williams'],
    lyrics: [],
    origin: 'A slow West Coast blues sung and played by Charles Brown, whose own composition it was, with Johnny Moore\'s Three Blazers. They recorded it at their first session for the Philo label in Los Angeles in September 1945 (the label spells it "Driftin\' Blues"); Philo 112 was backed with "Groovy" and the record reached number 2 on the race chart in 1946. Dancers use it for slow blues dancing.',
    firstRecording: {
      performer: 'Johnny Moore\'s Three Blazers',
      recorded: '1945-09',
      certainty: 'documented',
      note: 'Wikipedia gives 14 September 1945 in Los Angeles; Bear Family gives 11 September 1945 at Radio Recorders; only the month is used. SecondHandSongs gives October 1945 (probably the release). Wikipedia notes Bumble Bee Slim\'s "Walking and Drifting Blues" (1935) shares only a similar idea and working title; it is not the same song.',
    },
    facts: [
      'Wikipedia: the record is Philo 112 (3:12, backed with "Groovy"); credits went to all three Blazers although Brown had written it earlier (Bear Family).',
      'Charles Brown re-recorded it many times, including a 1969 session with Earl Hooker on slide guitar (Wikipedia; the album Legend!, Bluesway, is dated 1970 by MusicBrainz). Johnny Moore\'s Three Blazers also made a later Victor remake (DAHR matrix D9VB-2109, date not read).',
    ],
    sources: [
      { label: 'Wikipedia: Driftin\' Blues', url: 'https://en.wikipedia.org/wiki/Driftin%27_Blues' },
      { label: 'Bear Family: Johnny Moore\'s Three Blazers', url: 'https://www.bear-family.com/moore-s-three-blazers-johnny/?c=128583' },
      { label: 'DAHR: Victor matrix D9VB-2109 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300014253' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1230. Rag Mop ─────────────────────────────
  {
    id: 'rag-mop',
    rank: 1230,
    title: 'Rag Mop',
    year: 1949,
    music: ['Johnnie Lee Wills', 'Deacon Anderson'],
    lyrics: [],
    origin: 'A novelty twelve-bar blues that spells out its title ("R-A-G-G, M-O-P-P") written by the Western swing bandleader Johnnie Lee Wills and his steel guitarist Deacon Anderson. Wills\'s band recorded it for Bullet (issued Bullet 696 in December 1949), and the Ames Brothers\' Coral version (recorded 5 December 1949) made it a number 1 hit in 1950; Lionel Hampton\'s big-band version was recorded 29 December 1949. Wikipedia says it was adapted from Henry "Red" Allen\'s 1946 record "Get the Mop". Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Red Allen and His Orchestra',
      recorded: '1946-01-14',
      certainty: 'earliest-known',
      note: 'As "Get the Mop (The Ignorant Stick)", Victor 20-1808 (DAHR matrix D6VB-1563, New York, 14 January 1946, released 28 January 1946; search snippet). Wikipedia says the Wills-Anderson song was adapted from this record, and secondary sources report a later plagiarism suit by Allen\'s publisher; no source compares the two melodies, so treat this as the earliest-known source, not a proven same tune. Allen also cut "Get the Mop" for Decca on 5 May 1944 (matrix C 25191), but that master was first issued on LPs decades later (Phoenix LP24, Jazz Showcase 5009), so it is not a first recording. The first record under the title "Rag Mop" is Johnnie Lee Wills\'s Bullet 696 (December 1949; session date not found).',
    },
    facts: [
      'Wikipedia: the Ames Brothers\' version (Coral 60140) reached number 1 in 1950.',
      'DAHR search snippets date Lionel Hampton\'s Decca 24855 to 29 December 1949, Leon McAuliffe\'s Columbia matrix CO42637 to 2 January 1950 and Pee Wee King\'s Victor 21-0167 to 16 January 1950.',
    ],
    sources: [
      { label: 'Wikipedia: Rag Mop', url: 'https://en.wikipedia.org/wiki/Rag_Mop' },
      { label: 'DAHR: Victor matrix D6VB-1563, Get the mop (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300004452' },
      { label: 'DAHR: Decca matrix 75569, Ames Brothers (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000303786' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1231. Smack Dab in the Middle ─────────────────────────────
  {
    id: 'smack-dab-in-the-middle',
    rank: 1231,
    title: 'Smack Dab in the Middle',
    year: 1955,
    music: ['Charles Calhoun'],
    lyrics: [],
    origin: 'A rocking jump blues credited to Charles Calhoun, an alias of Atlantic\'s house arranger Jesse Stone. The first record was Charlie Calhoun\'s own in 1955 (MGM); the Mills Brothers recorded it for Decca on 5 April 1955, and Count Basie and Joe Williams cut the famous big-band version in New York on 4 January 1956, issued on the Verve album One O\'Clock Jump (1957). Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Charlie Calhoun and His Orchestra and Chorus',
      recorded: '1955',
      certainty: 'earliest-known',
      note: 'originals.be lists "Chuck Calhoun" on MGM, 1955 as the original; SecondHandSongs (search snippet, crowd-edited) gives a first-recording session of April 1955 for Charlie Calhoun and His Orchestra and Chorus, so only the year is used. No MGM issue number was found. The Mills Brothers\' Decca session (5 April 1955, DAHR matrix 87620, 45worlds snippet) is the same month, so which came first is not settled.',
    },
    facts: [
      'The proposed Basie record is from 1956: the Freddie Green discography dates the studio version 4 January 1956, and Wikipedia gives One O\'Clock Jump sessions of 4 and 5 January 1956 at Fine Sound, New York; it is not on Count Basie Swings, Joe Williams Sings (1955).',
      'Wikipedia (One O\'Clock Jump): Joe Williams sings it as track 2 (3:36) of Verve MG V-8288.',
    ],
    sources: [
      { label: 'originals.be: Chuck Calhoun, Smack Dab in the Middle', url: 'https://www.originals.be/en/originals/5625' },
      { label: 'Freddie Green discography: Basie recordings by date', url: 'https://m.freddiegreen.org/discog_cbo_date.html' },
      { label: 'Wikipedia: One O\'Clock Jump (album)', url: 'https://en.wikipedia.org/wiki/One_O%27Clock_Jump_(album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1232. Corrine, Corrina ─────────────────────────────
  {
    id: 'corrine-corrina',
    rank: 1232,
    title: 'Corrine, Corrina',
    year: 1928,
    music: ['Bo Carter'],
    lyrics: [],
    origin: 'A country blues first recorded by Bo Carter (Armenter Chatmon) with Charlie McCoy in New Orleans in November 1928 (DAHR, search snippet) for Brunswick 7080. It was then taken up by blues, jazz and Western swing bands, and Big Joe Turner\'s Atlantic version (recorded 24 February 1956, issued March 1956 as Atlantic 1088) made it a rhythm and blues hit. Dancers use it for Lindy hop and blues.',
    firstRecording: {
      performer: 'Bo Carter',
      recorded: '1928-11',
      certainty: 'documented',
      note: 'DAHR (search snippet, Brunswick matrix NOR761, New Orleans) gives November 1928 and also shows it on Supertone S2212; the label credits "Bo Chatman" and Chas. McCoy. Wikipedia\'s text says December 1928 and its infobox November 1928, and gives release dates of December 1928 and August 1929; 45worlds says 31 May 1929. Wikipedia names this the earliest known version; Blind Lemon Jefferson\'s "Corrina Blues" (April 1926) is a version of "C.C. Rider" and not this song.',
    },
    facts: [
      'DAHR (search snippet): Big Joe Turner\'s Atlantic matrix 1884 is dated 24 February 1956 in New York; it reached number 2 on the R&B chart (45worlds).',
      'Wikipedia: Bob Wills and His Texas Playboys recorded it on 15 April 1940 (OKeh 06530, released December 1941).',
    ],
    sources: [
      { label: 'Wikipedia: Corrine, Corrina', url: 'https://en.wikipedia.org/wiki/Corrine,_Corrina' },
      { label: 'DAHR: Brunswick matrix NOR761 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000246006' },
      { label: 'DAHR: Atlantic matrix 1884 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000496031' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
