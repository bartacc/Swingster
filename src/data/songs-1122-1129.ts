// Swingster catalog, tunes #1122–#1129: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). R&B and early rock and roll hits of 1954-57 (Little Walter, Fats Domino, Priscilla Bowman,
// Bill Haley, Ray Charles, Bill Doggett, Nat King Cole, Mickey and Sylvia) that dancers use for Lindy hop, blues and
// rock and roll dancing.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from Wikipedia song, album and artist
//   articles, DAHR and search-result snippets of MusicFactsDB, SecondHandSongs and MusicBrainz (SecondHandSongs refused
//   direct fetching). See research/first-recordings-1122-1129.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so.
// - Rank 1124 Hands Off is the 1955 Jay McShann and Priscilla Bowman R&B hit. Rank 1125 has an earlier recording
//   (Sonny Dae and His Knights, March 1954) than Bill Haley's. Rank 1129: Bo Diddley's earlier recording of Love Is
//   Strange (May 1956) stayed unissued until 2007, so Mickey and Sylvia's record is the first issued version.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1122. My Babe ─────────────────────────────
  {
    id: 'my-babe',
    rank: 1122,
    title: 'My Babe',
    year: 1955,
    music: ['Willie Dixon'],
    lyrics: [],
    origin: 'Chicago blues written by Willie Dixon for the harmonica player Little Walter, recorded with Walter\'s group at the Chess studio on 25 January 1955 and issued on Checker, a Chess subsidiary. It was Dixon\'s only composition to top the R&B chart, and its walking groove made it a staple for blues and Lindy hop dancers. Dixon reworked the gospel song This Train.',
    firstRecording: {
      performer: 'Little Walter',
      recorded: '1955-01-25',
      certainty: 'documented',
      note: 'Wikipedia and the Blues Hall of Fame give 25 January 1955 (Little Walter with Robert Lockwood Jr. and Leonard Caston guitars, Willie Dixon bass, Fred Below drums), issued on Checker in February 1955. The Blues Foundation says Walter had tried an earlier attempt in 1954; it is not known to have been issued. Dixon based the song on the traditional gospel song This Train (Sister Rosetta Tharpe, Decca, 10 January 1939), which has different words and is not counted as the same tune.',
    },
    facts: [
      'Wikipedia: recorded 25 January 1955, released in February 1955 on Checker (length 2:44); Luther Tucker, Walter\'s usual guitarist, was absent from the session.',
      'Wikipedia: Dixon adapted the secular song from the traditional gospel song This Train (Is Bound for Glory); Sister Rosetta Tharpe recorded it as This Train (DAHR: Decca matrix 64882, 10 January 1939, New York).',
      'The record reached number one on the R&B chart; Wikipedia notes later versions by rock, R&B, country and jazz artists.',
      'A MusicBrainz listing dates Bo Diddley\'s version to 2 May 1961 (crowd-edited), and a MusicFactsDB listing dates a Ramsey Lewis Trio live version to June 1964.',
      'Not Ronnie Dove\'s or the Spencer Davis Group\'s songs of the same title, which are different songs.',
    ],
    sources: [
      { label: 'Wikipedia: My Babe', url: 'https://en.wikipedia.org/wiki/My_Babe' },
      { label: 'Blues Hall of Fame: My Babe', url: 'https://blues.org/?p=14063' },
      { label: 'DAHR: Decca matrix 64882, This train / Sister Rosetta Tharpe', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000292995' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1123. Ain't That a Shame ─────────────────────────────
  {
    id: 'aint-that-a-shame',
    rank: 1123,
    title: 'Ain\'t That a Shame',
    year: 1955,
    music: ['Fats Domino', 'Dave Bartholomew'],
    lyrics: [],
    origin: 'New Orleans R&B hit by Fats Domino, co-credited to his bandleader Dave Bartholomew and recorded in Hollywood on 15 March 1955 for Imperial. Pat Boone\'s cover the same year took it to a wider pop audience; the rolling triplet piano makes it a rock and roll and swing dance favourite.',
    firstRecording: {
      performer: 'Fats Domino',
      recorded: '1955-03-15',
      certainty: 'documented',
      note: 'Wikipedia gives 15 March 1955 at Master Recorders, Hollywood, issued on Imperial on 14 April 1955. No earlier version is known.',
    },
    facts: [
      'Wikipedia: Domino\'s Imperial single is 2:24 long; Pat Boone recorded his cover in May 1955 at Universal Recording, Chicago, and Dot issued it on 26 May 1955 (2:23).',
      'The Four Seasons put it on their 1963 album Ain\'t That A Shame and 11 Others (a number 22 hit); no session date was found.',
      'John Lennon cut it for his 1975 album Rock \'n\' Roll (track length 2:38); the album\'s sessions were in October 1973 (Phil Spector) and 21-25 October 1974 (Lennon), and the article does not say which produced this track.',
      'Cheap Trick\'s version comes from Cheap Trick at Budokan, recorded 28 and 30 April 1978 (the Wikipedia article says in Osaka rather than the Budokan; album track 5:10, 1979 single 3:08).',
      'The title is sometimes written Ain\'t It a Shame.',
    ],
    sources: [
      { label: 'Wikipedia: Ain\'t That a Shame', url: 'https://en.wikipedia.org/wiki/Ain%27t_That_a_Shame' },
      { label: 'Wikipedia: Rock \'n\' Roll (John Lennon album)', url: 'https://en.wikipedia.org/wiki/Rock_%27n%27_Roll_(John_Lennon_album)' },
      { label: 'Wikipedia: Cheap Trick at Budokan', url: 'https://en.wikipedia.org/wiki/Cheap_Trick_at_Budokan' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1124. Hands Off ─────────────────────────────
  {
    id: 'hands-off',
    rank: 1124,
    title: 'Hands Off',
    year: 1955,
    music: ['Jay McShann'],
    lyrics: [],
    origin: 'Kansas City style R&B shouter recorded by Jay McShann\'s band with the singer Priscilla Bowman for Vee-Jay in 1955. It spent three weeks at number one on the R&B chart without crossing to the pop chart, and became a jump blues and swing dance staple.',
    firstRecording: {
      performer: 'Jay McShann and Priscilla Bowman',
      recorded: '1955',
      certainty: 'documented',
      note: 'Wikipedia dates the Vee-Jay single (backed with Another Night) to 1955. One fan history places the Chicago session on 4 September 1955 with Al Duncan on drums, but it is a single non-authoritative source, so only the year is used. No earlier version is known.',
    },
    facts: [
      'Wikipedia: the single is 2:45 long and was McShann\'s biggest R&B chart hit, three weeks at number one; the label misspelled the title as Hand\'s Off.',
      'Wikipedia credits McShann alone as songwriter, while Shazam and Musicnotes list Priscilla Bowman as co-writer.',
      'Wikipedia (citation needed) says Preston Foster reworked the song into Got My Mojo Working (1956), made famous by Muddy Waters.',
      'Not the Damita Jo song Keep Your Hands Off of Him or other Hands Off titles.',
    ],
    sources: [
      { label: 'Wikipedia: Hands Off (song)', url: 'https://en.wikipedia.org/wiki/Hands_Off_(song)' },
      { label: 'Priscilla Bowman fan history (single source for the session date)', url: 'https://www.uncamarvy.com/PriscillaBowman/priscillabowman.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1125. Rock Around the Clock ─────────────────────────────
  {
    id: 'rock-around-the-clock',
    rank: 1125,
    title: 'Rock Around the Clock',
    year: 1952,
    music: ['Max C. Freedman', 'James E. Myers'],
    lyrics: [],
    origin: 'Twelve-bar rock and roll song by Max C. Freedman and James E. Myers (as Jimmy De Knight), written in late 1952. Sonny Dae and His Knights recorded it first, in March 1954; Bill Haley and His Comets cut their version at Decca in New York on 12 April 1954. It became the anthem of early rock and roll after it was used in Blackboard Jungle (1955) and is a Lindy hop and jive standard.',
    firstRecording: {
      performer: 'Sonny Dae and His Knights',
      recorded: '1954-03-20',
      certainty: 'documented',
      note: 'Wikipedia says Sonny Dae and His Knights recorded it in Philadelphia and issued it on Arcade (label number 123), giving 20 March 1954; the articles note that other sources date the session to late 1953 or as late as March 1954. It was the first recording; Bill Haley\'s Decca session followed on 12 April 1954.',
    },
    facts: [
      'Wikipedia: Haley and the Comets recorded it at Decca\'s Pythian Temple studio, New York, on 12 April 1954 with Milt Gabler producing, and Decca issued it in May 1954 as the B-side of Thirteen Women (length 2:08, or 2:10 on most CDs because of an added count-in).',
      'Wikipedia: Haley\'s producer Dave Miller refused to let him record it for Essex, so the writer Jimmy Myers gave it to Sonny Dae and His Knights; their record was a regional success on Jack Howard\'s Arcade label.',
      'Wikipedia notes later Haley re-recordings, including a 1968 Sonet version that reached number 20 in the UK.',
      'The song reuses phrases of Count Basie\'s Red Wagon (1939) but is a different song.',
    ],
    sources: [
      { label: 'Wikipedia: Rock Around the Clock', url: 'https://en.wikipedia.org/wiki/Rock_Around_the_Clock' },
      { label: 'Wikipedia: Sonny Dae and His Knights', url: 'https://en.wikipedia.org/wiki/Sonny_Dae_and_His_Knights' },
      { label: '45worlds: Arcade 123', url: 'https://mail.45worlds.com/78rpm/record/ar123us' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1126. Drown in My Own Tears ─────────────────────────────
  {
    id: 'drown-in-my-own-tears',
    rank: 1126,
    title: 'Drown in My Own Tears',
    year: 1951,
    music: ['Henry Glover'],
    lyrics: [],
    origin: 'Slow gospel-tinged blues written by Henry Glover and first recorded as I\'ll Drown in My Tears by the singer Lula Reed with Sonny Thompson\'s orchestra for King in December 1951. Ray Charles recorded it for Atlantic on 30 November 1955 and took it to number one on the R&B chart in 1956; it is a favourite slow blues for dancers.',
    firstRecording: {
      performer: 'Lula Reed with Sonny Thompson',
      recorded: '1951-12-14',
      certainty: 'documented',
      note: 'Wikipedia says Lula Reed first recorded it for King in 1951 as I\'ll Drown in My Tears (King 4527, a split single with Sonny Thompson\'s Clang, Clang, Clang; number 5 on the R&B chart). A Lula Reed biography gives the session as 14 December 1951; that day rests on that one page.',
    },
    facts: [
      'Wikipedia: Ray Charles recorded it on 30 November 1955 (DAHR: Atlantic matrix 1768, New York); Atlantic issued it in early 1956 (February per Wikipedia, January per SecondHandSongs), length 3:21, B-side Mary Ann.',
      'Dinah Washington put it on Dinah \'63 (Roulette, 1963; 2:36); Aretha Franklin\'s version is on I Never Loved a Man the Way I Love You (sessions 10 January to 26 February 1967; 4:07).',
      'Joe Cocker played it as part of a blue medley at the Fillmore East on 27-28 March 1970 (Mad Dogs & Englishmen).',
      'The title on the King record was I\'ll Drown in My Tears.',
    ],
    sources: [
      { label: 'Wikipedia: Drown in My Own Tears', url: 'https://en.wikipedia.org/wiki/Drown_in_My_Own_Tears' },
      { label: 'DAHR: Atlantic matrix 1768, Drown in my own tears / Ray Charles', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000495915' },
      { label: 'Lula Reed biography (session date)', url: 'https://tims.blackcat.nl/messages/lula_reed.htm' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1127. Honky Tonk ─────────────────────────────
  {
    id: 'honky-tonk',
    rank: 1127,
    title: 'Honky Tonk (Parts 1 and 2)',
    year: 1956,
    music: ['Billy Butler', 'Bill Doggett', 'Clifford Scott', 'Shep Shepherd'],
    lyrics: [],
    origin: 'Instrumental by the organist Bill Doggett\'s combo, a two-part King single of 1956 built on a jam by the guitarist Billy Butler and the saxophonist Clifford Scott. Part 2, with Scott\'s tenor, was the hit; it topped the R&B chart for months and is a dance-floor staple for Lindy hop, shag and slow dancing.',
    firstRecording: {
      performer: 'Bill Doggett',
      recorded: '1956-06-16',
      certainty: 'documented',
      note: 'A discography listing (Ruppli, cited on the Everybody Dance the Honky Tonk album page and in forum notes) gives 16 June 1956 in New York; Clifford Scott recalled a Cincinnati jam and so the place is disputed. Issued on King in 1956. No earlier version is known.',
    },
    facts: [
      'Wikipedia: Part 1 is 3:05 and Part 2 2:32; the credits are Billy Butler, Bill Doggett, Clifford Scott and Shep Shepherd.',
      'Wikipedia: the combo\'s album Everybody Dance the Honky Tonk (King, 1956) was recorded in Cincinnati and New York City in 1954-56.',
      'James Brown recorded a two-part Honky Tonk with the J.B.\'s in 1972, credited to The James Brown Soul Train (number 7 R&B).',
      'Bill Doggett re-recorded the tune later, for example on Bill\'s Honky Tonk (August 1977).',
    ],
    sources: [
      { label: 'Wikipedia: Honky Tonk (instrumental)', url: 'https://en.wikipedia.org/wiki/Honky_Tonk_(instrumental)' },
      { label: 'Wikipedia: Everybody Dance the Honky Tonk', url: 'https://en.wikipedia.org/wiki/Everybody_Dance_the_Honky_Tonk' },
      { label: 'Organissimo forum: Honky Tonk Parts 1 and 2 (session discography)', url: 'https://www.organissimo.org/forum/topic/93856-honky-tonk-parts-1-2-70-years-old-this-year/' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1128. Send for Me ─────────────────────────────
  {
    id: 'send-for-me',
    rank: 1128,
    title: 'Send for Me',
    year: 1957,
    music: ['Ollie Jones'],
    lyrics: [],
    origin: 'Rhythm-and-blues song by Ollie Jones, recorded by Nat King Cole with Billy May\'s arrangement, the McCoy Boys vocal group and Plas Johnson on tenor at Capitol, Hollywood, on 14 May 1957. It reached number one on the R&B chart and number six on the pop chart.',
    firstRecording: {
      performer: 'Nat King Cole',
      recorded: '1957-05-14',
      certainty: 'documented',
      note: 'Wikipedia gives 14 May 1957 at Capitol Studios, Hollywood; Capitol issued it on 6 June 1957 (B-side My Personal Possession). The article lists no earlier version.',
    },
    facts: [
      'Wikipedia: length 2:38; arranged by Billy May with the McCoy\'s Boys; number 1 R&B, number 6 pop, number 40 on Billboard\'s year-end 1957 singles.',
      'A credits database cited by search results lists Plas Johnson tenor saxophone and Paul Smith piano on the session.',
      'Maynard Ferguson and Chris Connor recorded it on 30 January 1961 for Two\'s Company (Roulette; 2:32).',
      'Wikipedia lists covers by Earl Grant (1958), Brook Benton (1962), Marvin Gaye (1965), Hank Crawford (1991), Freddy Cole (1996) and Monty Alexander (2009), with album years only.',
    ],
    sources: [
      { label: 'Wikipedia: Send for Me (song)', url: 'https://en.wikipedia.org/wiki/Send_for_Me_(song)' },
      { label: 'Wikipedia: Two\'s Company (Maynard Ferguson and Chris Connor album)', url: 'https://en.wikipedia.org/wiki/Two%27s_Company_(Maynard_Ferguson_and_Chris_Connor_album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1129. Love Is Strange ─────────────────────────────
  {
    id: 'love-is-strange',
    rank: 1129,
    title: 'Love Is Strange',
    year: 1956,
    music: ['Mickey Baker', 'Sylvia Robinson', 'Bo Diddley'],
    lyrics: [],
    origin: 'Rhythm-and-blues duet by Mickey Baker and Sylvia Vanderpool (later Sylvia Robinson), recorded by Mickey and Sylvia on 17 October 1956 and issued on Groove that November. Bo Diddley is the co-writer behind the credit Ethel Smith; his own earlier recording was not issued until 2007. The song is a slow-dance and swing standard.',
    firstRecording: {
      performer: 'Mickey and Sylvia',
      recorded: '1956-10-17',
      certainty: 'documented',
      note: 'Wikipedia gives 17 October 1956 for Mickey and Sylvia, issued on Groove in November 1956 (length 2:52). Bo Diddley recorded the song on 24 May 1956 with Jody Williams, but it was only released in 2007 on I\'m a Man: The Chess Masters, 1955-1958, so the 1956 Groove record is the first issued version.',
    },
    facts: [
      'Wikipedia credits the writing to Bo Diddley (as Ethel Smith); Sylvia Robinson has said she and Mickey Baker wrote the lyrics.',
      'The Everly Brothers recorded it on 7-9 June 1965 for Beat & Soul (2:53); Wings cut the backing track on 24 July 1971 at EMI Studios, London, for Wild Life (4:50).',
      'Mickey and Sylvia re-recorded it in 1962 (Bernard Purdie\'s first paid session, per a search result).',
      'It appears in the 1987 film Dirty Dancing; Wikipedia also lists Peaches and Herb (1967), Kenny Rogers and Dolly Parton (1990) and others.',
    ],
    sources: [
      { label: 'Wikipedia: Love Is Strange', url: 'https://en.wikipedia.org/wiki/Love_Is_Strange' },
      { label: 'Wikipedia: Beat & Soul', url: 'https://en.wikipedia.org/wiki/Beat_%26_Soul' },
      { label: 'Wikipedia: Wild Life (Wings album)', url: 'https://en.wikipedia.org/wiki/Wild_Life_(Wings_album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
