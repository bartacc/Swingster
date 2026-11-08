// Swingster catalog, tunes #61–#70 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia song/album articles
//   and other discographies. Where sources disagree, the date is given only to the precision they agree on,
//   and a note explains the disagreement.
// - The shared Spotify app was rate-limited (search banned for ~23 hours) before any track could be matched
//   for this batch, so every song's recordings list is still empty. The candidate versions, with session
//   dates, sources, likely Spotify albums and expected track lengths, are listed under "Pending Spotify
//   match" in research/first-recordings-061-070.md.
// - research/first-recordings-061-070.md records the evidence and conflicts behind every firstRecording
//   and date decision below.

import type { Song } from '../catalog.ts';
import { JS, cjs, js, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 61. I Got It Bad (and That Ain't Good) ─────────────────────────────
  {
    id: 'i-got-it-bad-and-that-aint-good',
    rank: 61,
    title: 'I Got It Bad (and That Ain’t Good)',
    year: 1941,
    music: ['Duke Ellington'],
    lyrics: ['Paul Francis Webster'],
    origin: 'Introduced by Ivie Anderson in Ellington’s revue Jump for Joy (Mayan Theater, Los Angeles, opened July 10, 1941).',
    jazzStandardsUrl: JS('igotitbad'),
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (Ivie Anderson, vocal)',
      recorded: '1941-06-26',
      certainty: 'earliest-known',
      note: 'Recorded for Victor two weeks before Jump for Joy opened. No source calls it the first recording outright, but it is the earliest dated one; Ella Fitzgerald followed on July 31, 1941.',
    },
    facts: [
      'Ellington wrote it for Jump for Joy, an all-Black Los Angeles revue meant to sweep away the demeaning stereotypes of 1940s stage and screen.',
      'The show’s outspoken politics reportedly drew death threats and an FBI file on Ellington; it closed after 101 performances and never reached Broadway as he had hoped.',
      'Ellington’s record, with Ivie Anderson singing and Johnny Hodges soloing, reached No. 13 on the pop charts.',
      'Benny Goodman’s version came out about a month later and gave a young Peggy Lee her first hit vocal.',
    ],
    sources: [js('igotitbad'), cjs('i-got-it-bad-and-that-ain-t-good'), wiki('I_Got_It_Bad_(and_That_Ain%27t_Good)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 62. Skylark ─────────────────────────────
  {
    id: 'skylark',
    rank: 62,
    title: 'Skylark',
    year: 1941,
    music: ['Hoagy Carmichael'],
    lyrics: ['Johnny Mercer'],
    origin: 'Melody first written for an unproduced musical about Bix Beiderbecke; published with Mercer’s lyric in 1941.',
    jazzStandardsUrl: JS('skylark'),
    firstRecording: {
      performer: 'Gene Krupa and His Orchestra (Anita O’Day, vocal; Roy Eldridge, trumpet)',
      recorded: '1941-11-25',
      certainty: 'earliest-known',
      note: 'The earliest dated recording on CJS, and the earliest one JazzStandards.com mentions; neither calls it the first. The four 1942 chart versions followed in January and February 1942.',
    },
    facts: [
      'Carmichael wrote the melody for a never-produced stage musical about his late friend Bix Beiderbecke, and the tune is said to echo Bix’s phrasing.',
      'When Mercer phoned to sing him the finished song months later, Carmichael had forgotten he had written it.',
      'Four different recordings reached the pop charts in 1942, led by Dinah Shore’s at No. 5.',
      'Mercer’s biographer links the lyric’s longing to his affair with Judy Garland; Mercer denied any debt to Shelley’s poem “To a Skylark”.',
      'Its bridge passes through two key changes in only eight bars.',
    ],
    sources: [js('skylark'), cjs('skylark'), wiki('Skylark_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 63. Over the Rainbow ─────────────────────────────
  {
    id: 'over-the-rainbow',
    rank: 63,
    title: 'Over the Rainbow',
    year: 1938,
    music: ['Harold Arlen'],
    lyrics: ['E. Y. “Yip” Harburg'],
    origin: 'Written for the MGM film The Wizard of Oz, sung by Judy Garland (premiered August 15, 1939).',
    jazzStandardsUrl: JS('overtherainbow'),
    firstRecording: {
      performer: 'Judy Garland (MGM studio orchestra, arranged by Murray Cutter)',
      recorded: '1938-10-07',
      certainty: 'earliest-known',
      note: 'Garland’s soundtrack recording for The Wizard of Oz, made at MGM months before any record. No source calls it the first recording outright. The first commercial record is Glenn Miller’s (July 12, 1939); Garland’s own Decca record followed in late July 1939.',
    },
    facts: [
      'Arlen thought of the melody while driving; he felt the film needed a ballad among its novelty numbers.',
      'Harburg disliked the tune at first and only came round after Ira Gershwin encouraged him.',
      'MGM executives cut the song from the film three times before producer Arthur Freed got it reinstated for good.',
      'It won the Academy Award for Best Song, and in 2004 the American Film Institute named it the greatest movie song of all time.',
      'Within a month of the film’s premiere four recordings were in the top ten, with Glenn Miller’s at No. 1.',
    ],
    sources: [js('overtherainbow'), cjs('over-the-rainbow'), wiki('Over_the_Rainbow')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 64. The Nearness of You ─────────────────────────────
  {
    id: 'the-nearness-of-you',
    rank: 64,
    title: 'The Nearness of You',
    year: 1937,
    music: ['Hoagy Carmichael'],
    lyrics: ['Ned Washington'],
    origin: 'Intended for the unproduced Paramount film Romance in the Rough; published in 1940.',
    jazzStandardsUrl: JS('thenearnessofyou'),
    firstRecording: {
      performer: 'Chick Bullock and His Orchestra',
      recorded: '1940',
      certainty: 'documented',
      note: 'Wikipedia says the song was first recorded by Chick Bullock on Vocalion, but gives no date; one discography listing dates it April 26, 1940 and a reader comment says March 1940, so only the year is given. Glenn Miller’s hit followed on April 28, 1940.',
    },
    facts: [
      'Carmichael first wrote the melody for a planned film of A Midsummer Night’s Dream.',
      'Many references credit it to the 1938 film Romance in the Dark, but it was really meant for Romance in the Rough, a film that was never made.',
      'Glenn Miller’s 1940 record with Ray Eberle stayed on the charts for eleven weeks and peaked at No. 5.',
      'Ella Fitzgerald and Louis Armstrong recorded it as a duet for Ella and Louis in 1956.',
    ],
    sources: [js('thenearnessofyou'), cjs('the-nearness-of-you'), wiki('The_Nearness_of_You')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 65. If I Had You ─────────────────────────────
  {
    id: 'if-i-had-you',
    rank: 65,
    title: 'If I Had You',
    year: 1928,
    music: ['Ted Shapiro', 'Jimmy Campbell', 'Reg Connelly'],
    lyrics: ['Jimmy Campbell', 'Reg Connelly'],
    origin: 'A British popular song of 1928, first made popular in Britain by Al Bowlly.',
    jazzStandardsUrl: JS('ifihadyou'),
    firstRecording: {
      performer: 'Fred Elizalde and His Music (Al Bowlly, vocal)',
      recorded: '1928-11-21',
      certainty: 'documented',
      note: 'CJS says the first recording was made by Al Bowlly. CJS and Wikipedia’s Al Bowlly discography give November 21, 1928 (London, Brunswick); the US Brunswick issue is dated November 1928.',
    },
    facts: [
      'The sheet music cover advertised it as the Prince of Wales’ favourite fox-trot.',
      'Campbell and Connelly were best known as publishers: their London firm, founded in 1925, came to hold more than 75,000 song copyrights.',
      'Ted Shapiro spent over forty years as Sophie Tucker’s accompanist and musical director.',
      'Rudy Vallée brought it to America within weeks, and his record reached No. 7 in 1929.',
      'Benny Goodman’s sextet made the first notable jazz recording of it in 1941.',
    ],
    sources: [js('ifihadyou'), cjs('if-i-had-you'), wiki('Al_Bowlly_discography', 'Wikipedia (Al Bowlly discography)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 66. (I Don't Stand A) Ghost of a Chance ─────────────────────────────
  {
    id: 'ghost-of-a-chance',
    rank: 66,
    title: '(I Don’t Stand A) Ghost of a Chance',
    year: 1932,
    music: ['Victor Young'],
    lyrics: ['Ned Washington', 'Bing Crosby'],
    origin: 'Introduced on record by Bing Crosby (Brunswick, 1932).',
    jazzStandardsUrl: JS('ghostofachance'),
    firstRecording: {
      performer: 'Bing Crosby (Lennie Hayton and the Brunswick Studio Orchestra)',
      recorded: '1932-10-14',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says Crosby introduced the song with this Brunswick record, and no earlier recording is known; CJS and Wikipedia give the session date, October 14, 1932, in New York. “Introduced” is not an explicit first-recording claim, so this is labelled earliest known.',
    },
    facts: [
      'Brunswick had so little faith in it that Crosby’s record put it on the B-side, yet it reached No. 5 in January 1933.',
      'Today it has been recorded dozens of times for every recording of the A-side it was paired with.',
      'Chu Berry made it his feature with Cab Calloway’s orchestra, and his 1940 version is often rated above later ones by Coleman Hawkins and Lester Young.',
      'Alec Wilder praised it as an unusually tasteful ballad.',
    ],
    sources: [js('ghostofachance'), cjs('ghost-of-a-chance'), wiki('I_Don%27t_Stand_a_Ghost_of_a_Chance_with_You')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 67. Angel Eyes ─────────────────────────────
  {
    id: 'angel-eyes',
    rank: 67,
    title: 'Angel Eyes',
    year: 1946,
    music: ['Matt Dennis'],
    lyrics: ['Earl K. Brent'],
    origin: 'Written in 1946; first heard on screen in the film Jennifer (1953), sung by Matt Dennis.',
    jazzStandardsUrl: JS('angeleyes'),
    firstRecording: {
      performer: 'Herb Jeffries (Buddy Baker and His Orchestra)',
      recorded: '1947',
      certainty: 'documented',
      note: 'Matt Dennis said Jeffries recorded it first, for the small Exclusive label, which then folded. Record listings date the Exclusive 78 to 1947, while the UCSB discography gives 1949, so the year is uncertain.',
    },
    facts: [
      'Herb Jeffries made the first record, but his label went out of business and the song faded until the 1950s.',
      'Matt Dennis credited Ella Fitzgerald with making it popular; she first recorded it in June 1952 and returned to it several more times.',
      'Frank Sinatra’s 1958 version on Only the Lonely is the best known, and he chose it to close his 1971 farewell concert.',
      'The song is in a minor key, with a bridge that moves into major keys.',
    ],
    sources: [js('angeleyes'), wiki('Angel_Eyes_(1946_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 68. Out of Nowhere ─────────────────────────────
  {
    id: 'out-of-nowhere',
    rank: 68,
    title: 'Out of Nowhere',
    year: 1931,
    music: ['Johnny Green'],
    lyrics: ['Edward Heyman'],
    origin: 'Used in the Paramount film Dude Ranch (1931); introduced on record by Bing Crosby.',
    jazzStandardsUrl: JS('outofnowhere'),
    firstRecording: {
      performer: 'Bing Crosby (Brunswick Studio Orchestra)',
      recorded: '1931-03-30',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says Crosby introduced the song on Brunswick, and no earlier recording is known; CJS gives the session as March 30, 1931, in Los Angeles, six weeks before Dude Ranch premiered. “Introduced” is not an explicit first-recording claim, so this is labelled earliest known.',
    },
    facts: [
      'It was Bing Crosby’s first No. 1 hit as a solo singer.',
      'Johnny Green dedicated it to his first wife, Carol, who had encouraged him to give up finance for music.',
      'Coleman Hawkins’ 1937 Paris recording, with Django Reinhardt on guitar, became a classic; afterwards tenor players mostly left the tune alone until Don Byas in 1945.',
      'Its chord changes were reused for bebop tunes such as Tadd Dameron’s “Casbah” and Fats Navarro’s “Nostalgia”.',
    ],
    sources: [js('outofnowhere'), cjs('out-of-nowhere')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 69. Lover Come Back to Me ─────────────────────────────
  {
    id: 'lover-come-back-to-me',
    rank: 69,
    title: 'Lover Come Back to Me',
    year: 1928,
    music: ['Sigmund Romberg'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway operetta The New Moon (Imperial Theatre, opened September 19, 1928), introduced by Evelyn Herbert.',
    jazzStandardsUrl: JS('lovercomebacktome'),
    firstRecording: {
      performer: 'Arden–Ohman Orchestra (The Revelers, vocal)',
      recorded: '1928-10-25',
      certainty: 'earliest-known',
      note: 'The earliest dated recording on CJS, about five weeks after the show opened; no source names the first recording.',
    },
    facts: [
      'The New Moon was reworked for most of a year after a Philadelphia tryout, then ran 509 performances in New York.',
      'Three recordings reached the top ten during the show’s run, Paul Whiteman’s highest at No. 3.',
      'The middle section borrows the mood of Tchaikovsky’s “June” barcarolle.',
      'Art Blakey’s “Quicksilver” is built on its chord changes.',
    ],
    sources: [js('lovercomebacktome'), cjs('lover-come-back-to-me'), wiki('Lover,_Come_Back_to_Me')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 70. Darn That Dream ─────────────────────────────
  {
    id: 'darn-that-dream',
    rank: 70,
    title: 'Darn That Dream',
    year: 1939,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Eddie DeLange'],
    origin: 'Broadway musical Swingin’ the Dream (Center Theatre, opened November 29, 1939).',
    jazzStandardsUrl: JS('darnthatdream'),
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra (Mildred Bailey, vocal)',
      recorded: '1939-11-22',
      certainty: 'earliest-known',
      note: 'Recorded a week before the show opened; the earliest dated recording on CJS, though no source calls it the first. Tommy Dorsey followed two days later.',
    },
    facts: [
      'Swingin’ the Dream set A Midsummer Night’s Dream in 1890s New Orleans, with a cast of about 150 including Louis Armstrong and Maxine Sullivan.',
      'The show closed after thirteen performances and lost its backers close to $100,000.',
      'This song was the only hit from the score: Goodman’s record with Mildred Bailey went to No. 1 in 1940.',
      'Miles Davis’ Birth of the Cool band recorded it with singer Kenny Hagood in an arrangement by Gerry Mulligan.',
    ],
    sources: [js('darnthatdream'), cjs('darn-that-dream'), wiki('Darn_That_Dream')],
    // TODO pending Spotify match
    recordings: [],
  },
];
