// Swingster catalog, tunes #1058–#1065: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Jump-blues and swing-era chart hits of 1942–43 (Harlem Hit Parade and pop charts) that
// dancers still use (Charleston, Balboa, Lindy hop, slow dancing).
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song and album
//   articles and search-result snippets of the UCSB Discography of American Historical Recordings (DAHR; direct
//   fetches answer 405). See research/first-recordings-1058-1065.md for every candidate version and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where a date rests on a snippet or one
//   database only, the firstRecording note says so.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1058. Mr. Five by Five ─────────────────────────────
  {
    id: 'mr-five-by-five',
    rank: 1058,
    title: 'Mr. Five by Five',
    year: 1942,
    music: ['Gene de Paul', 'Don Raye'],
    lyrics: [],
    origin: 'Jump novelty of 1942 by Don Raye and Gene de Paul, a tribute to the heavyweight blues shouter Jimmy Rushing of Count Basie\'s band. Ella Mae Morse sang it with Freddie Slack\'s orchestra for the young Capitol label (Capitol 115), and Harry James with Helen Forrest and the Andrews Sisters covered it the same year.',
    firstRecording: {
      performer: 'Ella Mae Morse with Freddie Slack and His Orchestra',
      recorded: '1942',
      certainty: 'earliest-known',
      note: 'Wikipedia names the Slack and Morse record (Capitol 115, 1942) as the original; it was number one on the Harlem Hit Parade for two non-consecutive weeks. No session date was found: Slack\'s third Capitol session was 21 May 1942 (Cow-Cow Boogie, Capitol 102) and Mr. Five by Five followed on a later session, so the year only is given. The Andrews Sisters\' Decca session of 22 July 1942 is the earliest exact date found for the tune.',
    },
    facts: [
      'Wikipedia credits the song to Don Raye and Gene de Paul and says it was inspired by Jimmy Rushing, featured vocalist of Count Basie\'s orchestra from 1935 to 1948.',
      'The Slack/Morse record on Capitol 115 reached number 10 on the pop chart and number one on the Harlem Hit Parade for two non-consecutive weeks (Wikipedia).',
      'The Andrews Sisters recorded it for Decca on 22 July 1942 (DAHR matrix 71152, Decca 18470) and reached number 14 on Billboard.',
      'Harry James and his orchestra with Helen Forrest recorded it for Columbia later in 1942 and it appeared on Variety\'s coin-machine best-seller list in December 1942 (Wikipedia).',
      'The Harmony Sisters recorded it in Stockholm on 31 August 1943 with Thore Ehrling\'s orchestra (Telefunken A-5359), and Imelda May sang it on the 2013 film soundtrack of Gangster Squad (Wikipedia).',
    ],
    sources: [
      { label: 'Wikipedia: Mr. Five by Five', url: 'https://en.wikipedia.org/wiki/Mr._Five_by_Five' },
      { label: 'DAHR: Decca matrix 71152, The Andrews Sisters (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299265' },
      { label: 'DAHR: Columbia matrix HCO911, Harry James (seen through search results; no date read)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000617705' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1059. Cow-Cow Boogie ─────────────────────────────
  {
    id: 'cow-cow-boogie',
    rank: 1059,
    title: 'Cow-Cow Boogie',
    year: 1942,
    music: ['Don Raye'],
    lyrics: ['Benny Carter', 'Gene de Paul'],
    origin: 'Country-flavoured boogie novelty of 1942, written for the Abbott and Costello film Ride \'Em Cowboy, in which Ella Fitzgerald was to sing it; the number was cut from the film. Ella Mae Morse learned it from a soundtrack of Fitzgerald and recorded it with Freddie Slack\'s orchestra in one take; the record was Capitol\'s first million-seller.',
    firstRecording: {
      performer: 'Ella Mae Morse with Freddie Slack and His Orchestra',
      recorded: '1942-05-21',
      certainty: 'documented',
      note: 'A discography entry and Freddie Slack\'s Wikipedia article place the Capitol 102 session in Los Angeles on 21 May 1942; Wikipedia calls it Capitol\'s second release and first million-seller. Morse recalled doing it in a single take she thought was a rehearsal. Wikipedia also lists the Ink Spots with Ella Fitzgerald (3 November 1943).',
    },
    facts: [
      'Wikipedia credits the music to Don Raye and the lyrics to Benny Carter and Gene de Paul; a Decca session listing credits all three jointly.',
      'The song was written for the 1942 Abbott and Costello film Ride \'Em Cowboy and cut from it, though Ella Fitzgerald was in the cast (Wikipedia).',
      'Slack and Morse recorded it in Los Angeles on 21 May 1942 and Capitol released it around 29 June to 1 July 1942 as Capitol 102 (45worlds, Wikipedia).',
      'The Ink Spots with Ella Fitzgerald recorded it for Decca on 3 November 1943 (DAHR matrix 71482); it reached number one on the Harlem Hit Parade and number 10 on the pop chart.',
      'Later versions include Frankie Laine (1961), the Mills Brothers (San Antonio Rose, 1961), Ray Stevens (Misty, 1975), Mel Torme with Rob McConnell and the Boss Brass (1986) and The Judds (Heartland, 1987).',
    ],
    sources: [
      { label: 'Wikipedia: Cow-Cow Boogie', url: 'https://en.wikipedia.org/wiki/Cow-Cow_Boogie' },
      { label: 'Wikipedia: Freddie Slack', url: 'https://en.wikipedia.org/wiki/Freddie_Slack' },
      { label: '45worlds: Capitol 102 (seen through search results)', url: 'https://mail.45worlds.com/78rpm/record/nc543764us' },
      { label: 'DAHR: Decca matrix 71482, Ella Fitzgerald and the Ink Spots (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299699' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1060. Apollo Jump ─────────────────────────────
  {
    id: 'apollo-jump',
    rank: 1060,
    title: 'Apollo Jump',
    year: 1941,
    music: ['Lucky Millinder', 'Prince Robinson', 'Ernest Purce'],
    lyrics: [],
    origin: 'Fast instrumental by Lucky Millinder, the tenor saxophonist Prince Robinson and the baritone saxophonist Ernest Purce, named for the Apollo Theater in Harlem. Millinder\'s Decca record (Decca 18529, issued early 1943) was his second number one on the Harlem Hit Parade and became a Lindy hop favourite.',
    firstRecording: {
      performer: 'Lucky Millinder and His Orchestra',
      recorded: '1941-09-05',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix 69708, "Apollo jump" by the Lucky Millinder Orchestra, taken in New York on 5 September 1941 and issued on Decca 18529 (seen through search results). Wikipedia says 29 July 1942, but the DAHR matrix for that date is a different title ("Are you ready?"), so DAHR is preferred. No earlier recording is known.',
    },
    facts: [
      'Wikipedia credits Lucius "Lucky" Millinder, Prince Robinson and Ernest Purce; DAHR\'s credit field does not identify a composer.',
      'DAHR dates Decca matrix 69708 to 5 September 1941 in New York; Wikipedia gives 29 July 1942, a date DAHR attaches to a different matrix.',
      'The record was issued as Decca 18529 with "Are You Ready" on the flip side (45worlds dates the issue January 1943).',
      'It was Millinder\'s second number one on the Harlem Hit Parade and held the top spot for two weeks in February 1943 (Wikipedia).',
      'Modern reissues include The Chronological Lucky Millinder 1941-1942 (Classics 712) and a 2002 Proper Records collection titled Apollo Jump.',
    ],
    sources: [
      { label: 'Wikipedia: Apollo Jump', url: 'https://en.wikipedia.org/wiki/Apollo_Jump' },
      { label: 'DAHR: Decca matrix 69708, Lucky Millinder Orchestra (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000297821' },
      { label: 'DAHR: Decca 18529', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/317686' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1061. Take It and Git ─────────────────────────────
  {
    id: 'take-it-and-git',
    rank: 1061,
    title: 'Take It and Git',
    year: 1942,
    music: [],
    lyrics: [],
    origin: 'Kansas City-style riff number that Andy Kirk and his Twelve Clouds of Joy recorded for Decca in July 1942; it became the first record to top the Harlem Hit Parade (24 October 1942). The chart list that prompted this entry dates it 1936, probably from the Kirk compilation of that title; Kirk\'s 1936 Decca session instead produced "Git" (matrix 60861), whose relation to this tune was not checked.',
    firstRecording: {
      performer: 'Andy Kirk and His Twelve Clouds of Joy',
      recorded: '1942-07-31',
      certainty: 'earliest-known',
      note: 'DAHR lists Decca matrix 71240, "Take it and git" by Andy Kirk and his Twelve Clouds of Joy, taken in New York on 31 July 1942 and issued on Decca 4366 with "Hip hip hooray" (seen through search results). A different title, "Git" (Decca matrix 60861, 3 March 1936, Decca 931), was not shown to share the melody, so it is not treated as the first recording; DAHR does not identify the composer of either.',
    },
    facts: [
      'DAHR dates the Decca 4366 recording to 31 July 1942 in New York and does not identify a composer.',
      'Wikipedia\'s Andy Kirk article says the 1942 record was the first single to reach number one on the Harlem Hit Parade, on 24 October 1942.',
      'Mary Lou Williams, the band\'s pianist and arranger, left the Kirk band in 1941 per a Folkways note, so she is probably not on the 1942 record (not confirmed from a personnel listing).',
      'Kirk\'s 1936 Decca session of 3 March 1936 produced a different title, "Git" (Decca 931 with "Steppin\' pretty"); whether it is the same riff was not established.',
      'The tune was reissued on compilations such as Jukebox Hits 1936-1949 (2005) and Take It and Git: The Very Best of Andy Kirk.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 71240, Andy Kirk (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299353' },
      { label: 'DAHR: Decca 4366', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/313316' },
      { label: 'DAHR: Decca matrix 60861 "Git" (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000288974' },
      { label: 'Wikipedia: Andy Kirk (musician)', url: 'https://en.wikipedia.org/wiki/Andy_Kirk_(musician)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1062. Don't Cry Baby ─────────────────────────────
  {
    id: 'dont-cry-baby',
    rank: 1062,
    title: 'Don\'t Cry Baby',
    year: 1929,
    music: ['James P. Johnson'],
    lyrics: ['Saul Bernie', 'Stella Unger'],
    origin: 'Blues ballad written by the stride pianist James P. Johnson with words by Saul Bernie and Stella Unger. Bessie Smith recorded it with Johnson at the piano in 1929, her last year of major-label sessions; Erskine Hawkins\' 1942 Bluebird record, with a trimmed arrangement and a Jimmy Mitchell vocal, became the biggest Harlem Hit Parade success of 1943 and a slow-dance standard.',
    firstRecording: {
      performer: 'Bessie Smith with James P. Johnson',
      recorded: '1929-10-11',
      certainty: 'documented',
      note: 'DAHR lists Columbia matrix W149137, "Don\'t cry, baby" by James P. Johnson and Bessie Smith, taken in New York on 11 October 1929 and issued on Columbia 14487-D; Wikipedia names it as the earliest documented recording.',
    },
    facts: [
      'DAHR credits James P. Johnson as composer with Saul Bernie and Stella Unger as lyricists; the Bluebird label of the Hawkins record credits Jimmy Mitchell and Sammy Lowe.',
      'Erskine Hawkins recorded it for Victor in New York on 27 May 1942 (matrix BS-073288, Bluebird 30-0813, released 2 July 1943) with Jimmy Mitchell singing.',
      'Wikipedia says Hawkins simplified Johnson\'s original, dropping the verse and the bridge, and that the record went to number one on the Harlem Hit Parade and number 15 on the pop chart.',
      'The Hawkins record is heard on the soundtrack of Spike Lee\'s 1992 film Malcolm X (Wikipedia).',
      'Etta James had a hit with it in 1961 (Argo; number six R&B), Aretha Franklin recorded it on 27 April 1962 (SecondHandSongs snippet), and Ray Charles and James Brown cut it in 1964.',
    ],
    sources: [
      { label: 'Wikipedia: Don\'t Cry Baby', url: 'https://en.wikipedia.org/wiki/Don%27t_Cry_Baby' },
      { label: 'DAHR: Columbia matrix W149137, Bessie Smith (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000038695' },
      { label: 'DAHR: Victor matrix BS-073288, Erskine Hawkins (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200054611' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1063. A Slip of the Lip (Can Sink a Ship) ─────────────────────────────
  {
    id: 'a-slip-of-the-lip',
    rank: 1063,
    title: 'A Slip of the Lip (Can Sink a Ship)',
    year: 1942,
    music: ['Mercer Ellington', 'Luther Henderson'],
    lyrics: [],
    origin: 'Wartime caution song ("loose lips sink ships") by Mercer Ellington and Luther Henderson, recorded by Duke Ellington\'s orchestra with Ray Nance singing and playing cornet and Johnny Hodges on alto. The Victor record (20-1528) topped the Harlem Hit Parade for a week in 1943.',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1942-07-28',
      certainty: 'documented',
      note: 'DAHR lists Victor matrix BS-074783, "A slip of the lip (can sink a ship)" by the Duke Ellington Famous Orchestra with Ray Nance, recorded in Chicago (Studio A) on 28 July 1942 and issued as Victor 20-1528; one Fitt Collection entry gives 27 July. Wikipedia says the single was sung by Nance with a cornet solo by him and an alto solo by Hodges.',
    },
    facts: [
      'Wikipedia credits Mercer Ellington and Luther Henderson as writers.',
      'Victor 20-1528 has "Sentimental Lady" on the flip side; the catalogue release date is 1943.',
      'The record reached number one on the Harlem Hit Parade for one week in September 1943 (Wikipedia).',
      'Ellington made a "very similar" version in November 1943 for World Transcriptions; a Circle Records release lists 8 November 1943 (Wikipedia, NYPL).',
      'Sources disagree by one day on the 1942 session (27 or 28 July).',
    ],
    sources: [
      { label: 'Wikipedia: A Slip of the Lip (Can Sink a Ship)', url: 'https://en.wikipedia.org/wiki/A_Slip_of_the_Lip_(Can_Sink_a_Ship)' },
      { label: 'DAHR: Victor matrix BS-074783 (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200055332' },
      { label: 'DAHR: Victor 20-1528', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/15961' },
      { label: 'NYPL Research Catalog: Circle release', url: 'https://www.nypl.org/research/research-catalog/bib/b16159414' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1064. Shoo-Shoo Baby ─────────────────────────────
  {
    id: 'shoo-shoo-baby',
    rank: 1064,
    title: 'Shoo-Shoo Baby',
    year: 1943,
    music: ['Phil Moore'],
    lyrics: ['Phil Moore'],
    origin: 'Wartime song by Phil Moore (a soldier\'s girl waiting at home), sung by the Andrews Sisters in the 1943 film Three Cheers for the Boys. Their Decca record reached number two on the pop chart in 1944 and Ella Mae Morse took it to number one on the R&B chart for Capitol in December 1943.',
    firstRecording: {
      performer: 'The Andrews Sisters',
      recorded: '1943-10-05',
      certainty: 'documented',
      note: 'Wikipedia gives the Andrews Sisters\' recording date as 5 October 1943, released in December 1943 on Decca with "Down in the Valley" on the other side. It is the earliest version listed; Ella Mae Morse\'s Capitol 143 was released the same month.',
    },
    facts: [
      'Wikipedia credits the song to Phil Moore; the Andrews Sisters sang it in the 1943 film Three Cheers for the Boys.',
      'The Andrews Sisters\' Decca single was a 1944 hit reaching number two (Wikipedia).',
      'Ella Mae Morse recorded it with Dick Walters and his orchestra for Capitol 143 (December 1943); it reached number four on the pop chart and number one on the R&B charts for two weeks.',
      'Glenn Miller (with the Crew Chiefs) and Frank Sinatra also recorded it in the 1940s, and Georgia Gibbs cut it for Decca (DAHR matrix 80498); no dates for these were read.',
      'Later covers include Bobbysocks! (1984) and Mis-Teeq, who recorded it for the 2005 film Valiant.',
    ],
    sources: [
      { label: 'Wikipedia: Shoo Shoo Baby (song)', url: 'https://en.wikipedia.org/wiki/Shoo_Shoo_Baby_(song)' },
      { label: '45worlds: Capitol 143 (seen through search results)', url: 'https://mail.45worlds.com/78rpm/record/143us' },
      { label: 'DAHR: Decca matrix 80498, Georgia Gibbs (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000308715' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1065. That Ain't Right ─────────────────────────────
  {
    id: 'that-aint-right',
    rank: 1065,
    title: 'That Ain\'t Right',
    year: 1941,
    music: ['Nat King Cole', 'Irving Mills'],
    lyrics: ['Irving Mills'],
    origin: 'Blues-flavoured swing number credited to Nat King Cole and the publisher Irving Mills, who according to Will Friedwald bought it and "Straighten Up and Fly Right" from Cole outright. The King Cole Trio\'s only issued Decca record of it (backed with "Hit That Jive Jack") topped the Harlem Hit Parade in early 1943.',
    firstRecording: {
      performer: 'King Cole Trio',
      recorded: '1941-10',
      certainty: 'documented',
      note: 'DAHR lists Decca matrix 69852, "That ain\'t right" by the King Cole Trio, with a session date of 22 October 1941; 45worlds gives 23 October, so only the month is stated here. Wikipedia and Friedwald place it at the trio\'s last of four Decca sessions (Cole, Oscar Moore guitar, Wesley Prince bass).',
    },
    facts: [
      'Wikipedia credits Nat King Cole and Irving Mills; both Decca reissues credit Cole alone, according to Will Friedwald.',
      'The record was the trio\'s debut single on Decca and number one on the Harlem Hit Parade for one week (Wikipedia).',
      'Fats Waller and Ada Brown performed it in the 1943 film Stormy Weather (a musicfactsdb listing gives 23 January 1943).',
      'Mildred Bailey recorded it with the Ellis Larkins Trio for Victor (matrix D7VB-0154), dated 20 February 1947 in DAHR\'s Cole listing.',
      'Frankie Laine included it on his 1957 album Rockin\'; Savoy rushed out an early cover by the "Bunny Banks Trio" while the song charted (Friedwald).',
    ],
    sources: [
      { label: 'Wikipedia: That Ain\'t Right', url: 'https://en.wikipedia.org/wiki/That_Ain%27t_Right' },
      { label: 'DAHR: Decca matrix 69852, King Cole Trio (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000297965' },
      { label: 'Will Friedwald: Nat King Cole deep cuts, That Ain\'t Right', url: 'https://willfriedwald.substack.com/p/nat-king-cole-deep-cuts-that-aint' },
      { label: 'DAHR: Victor matrix D7VB-0154, Mildred Bailey (seen through search results)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300008363' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
