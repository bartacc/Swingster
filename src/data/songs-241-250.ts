// Swingster catalog, tunes #241–#250 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come from ClassicJazzStandards.com
//   (CJS, which has a page only for Begin the Beguine in this batch), Wikipedia song/album articles and the
//   UCSB Discography of American Historical Recordings (DAHR).
// - Spotify was not used for this batch (the account's API access is banned), so every song's recordings list
//   is empty. The researched candidate versions, with session dates, sources, likely Spotify albums and expected
//   track lengths, are listed under "Pending Spotify match" in research/first-recordings-241-250.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

const JSU = 'https://www.jazzstandards.com/compositions-2';
const jsx = (slug: string) => ({ label: 'JazzStandards.com', url: `${JSU}/${slug}.htm` });

export const songs: Song[] = [
  // ───────────────────────────── 241. We’ll Be Together Again ─────────────────────────────
  {
    id: 'well-be-together-again',
    rank: 241,
    title: 'We’ll Be Together Again',
    year: 1945,
    music: ['Carl Fischer'],
    lyrics: ['Frankie Laine'],
    origin: 'Popular song written by Laine’s pianist Carl Fischer and Laine himself; not from a show or film.',
    jazzStandardsUrl: `${JSU}/wellbetogetheragain.htm`,
    firstRecording: {
      performer: 'The Pied Pipers',
      recorded: '1945',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says Fischer and Laine recorded the song in 1945 but the Pied Pipers’ version was released first; Wikipedia instead says Fischer’s wife Terry was first to release it, then the Pied Pipers. Neither gives a session date or says which record was made first, so this is only the earliest version we could name. Frankie Laine’s own 1945 recording is also undated in our sources.',
    },
    facts: [
      'Carl Fischer became Frankie Laine’s pianist and musical director in the early 1940s, before Laine’s 1946 breakthrough with “That’s My Desire”.',
      'In 1945 Fischer showed Laine a tune he had written and asked him for a lyric; the result is a reassuring wartime-era promise of reunion.',
      'Fischer and Laine recorded it that year, but a version by the vocal group the Pied Pipers reached record shops first. It never charted, yet it stayed a favourite.',
      'Alec Wilder held it up as a model of pop-ballad sophistication, as opposed to the theatre ballad, and doubted Kern, Rodgers or Gershwin could have written it.',
      'It became the title track of a Pat Martino album, and Tony Bennett recorded it as a duo with Bill Evans.',
    ],
    sources: [jsx('wellbetogetheragain'), wiki('We%27ll_Be_Together_Again')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 242. Old Devil Moon ─────────────────────────────
  {
    id: 'old-devil-moon',
    rank: 242,
    title: 'Old Devil Moon',
    year: 1946,
    music: ['Burton Lane'],
    lyrics: ['Yip Harburg'],
    origin: 'Broadway musical Finian’s Rainbow (opened January 10, 1947, at the 46th Street Theatre); introduced by Ellen Logan and Donald Richards.',
    jazzStandardsUrl: `${JSU}/olddevilmoon.htm`,
    firstRecording: {
      performer: 'Charlie Spivak and His Orchestra (Margaret Manning, vocal)',
      recorded: '1947',
      certainty: 'earliest-known',
      note: 'Sources disagree on the year: Wikipedia lists the Spivak/Manning record as 1946 (citing a YouTube upload), while the “Songs with Earlier Histories” site says it was first recorded for commercial release by Spivak in 1947. No session date found, and no DAHR entry turned up, so 1947 is a best guess. Margaret Whiting’s hit (No. 11 in 1947) followed.',
    },
    facts: [
      'Burton Lane’s melody was written for a film that never used it, with another lyric (reportedly titled “This Is Where I Came In” for Lena Horne), and Harburg later wrote the new words.',
      'Harold Arlen, visiting Harburg, spotted a weak spot in the Finian’s Rainbow score; Harburg answered by playing him this tune, and Arlen’s praise made him replace the first lyric.',
      'It has no verse and is not a standard 32-bar song; Alec Wilder noted its leaps and use of the Mixolydian mode would have startled 1947 listeners.',
      'In 1947 Margaret Whiting’s version reached No. 11 and Gene Krupa’s orchestra with Carolyn Grey reached No. 21.',
      'The 1968 film of Finian’s Rainbow starred Fred Astaire and Petula Clark, who sings the song with Don Francks.',
    ],
    sources: [jsx('olddevilmoon'), wiki('Old_Devil_Moon'), { label: 'Songs with Earlier Histories', url: 'https://songswithearlierhistories.com/?p=11020' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 243. You’re Driving Me Crazy (What Did I Do?) ─────────────────────────────
  {
    id: 'youre-driving-me-crazy',
    rank: 243,
    title: 'You’re Driving Me Crazy (What Did I Do?)',
    year: 1930,
    music: ['Walter Donaldson'],
    lyrics: ['Walter Donaldson'],
    origin: 'Popular song by Walter Donaldson, introduced by Guy Lombardo and His Royal Canadians and then interpolated by Ziegfeld into the 1930 Broadway show Smiles.',
    jazzStandardsUrl: `${JSU}/youredrivingmecrazy.htm`,
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal)',
      recorded: '1930',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says Lombardo introduced the song, and Wikipedia says Lee Morse, Rudy Vallée and Lombardo all recorded it in 1930; none of those sources gives a session date or says which was first. The only 1930 session date we found is Louis Armstrong’s, December 23, 1930 (a secondary blog, not checked against DAHR).',
    },
    facts: [
      'Walter Donaldson wrote both words and music, after his hits with lyricist Gus Kahn such as “Makin’ Whoopee” and “Love Me or Leave Me”.',
      'Guy Lombardo’s record spent four weeks at No. 1 in 1930, and Rudy Vallée, Nick Lucas and (in 1953) Buddy Greco all charted with it too.',
      'Florenz Ziegfeld slotted it into Vincent Youmans’s show Smiles, to Youmans’s annoyance.',
      'Its chord changes became the basis of Bennie Moten’s “Moten Swing”.',
      'According to a singing-history book, Mel Tormé first sang professionally at age four in 1930 with this song, and a 1961 hit by Britain’s Temperance Seven revived it.',
    ],
    sources: [jsx('youredrivingmecrazy'), wiki('You%27re_Driving_Me_Crazy')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 244. That Old Feeling ─────────────────────────────
  {
    id: 'that-old-feeling',
    rank: 244,
    title: 'That Old Feeling',
    year: 1937,
    music: ['Sammy Fain'],
    lyrics: ['Lew Brown'],
    origin: 'Film Vogues of 1938 (Walter Wanger’s Vogues of 1938, released August 1937), where Virginia Verrill sang it in a supper-club scene.',
    jazzStandardsUrl: `${JSU}/thatoldfeeling.htm`,
    firstRecording: {
      performer: 'Shep Fields and His Rippling Rhythm Orchestra (Bobby Goday, vocal)',
      recorded: '1937-07-02',
      certainty: 'earliest-known',
      note: 'The earliest dated record we found: Victor matrix BS-011071 (issued on Bluebird B-7066), per DAHR. The film soundtrack with Virginia Verrill is undated and a different kind of recording; no source calls Fields’s record the first.',
    },
    facts: [
      'The song was nominated for the Oscar for Best Original Song, one of nine nominations for composer Sammy Fain.',
      'Shep Fields’s “rippling rhythm” sound came from blowing through a straw into a glass of water; his record spent 14 weeks on the chart, four at No. 1.',
      'Jane Froman, who dubbed Susan Hayward’s singing in the 1952 film With a Song in My Heart, was strongly linked with it.',
      'Zoot Sims, Bud Shank and Cleo Laine each used it as an album title.',
      'It returns in the 1997 comedy That Old Feeling, with Louis Armstrong and Oscar Peterson among those heard on the soundtrack.',
    ],
    sources: [
      jsx('thatoldfeeling'),
      wiki('That_Old_Feeling_(song)'),
      { label: 'UCSB DAHR: Victor matrix BS-011071 (Shep Fields)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200028194' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 245. I Cried for You ─────────────────────────────
  {
    id: 'i-cried-for-you',
    rank: 245,
    title: 'I Cried for You',
    year: 1923,
    music: ['Gus Arnheim', 'Abe Lyman'],
    lyrics: ['Arthur Freed'],
    origin: 'Popular song of 1923 introduced by Abe Lyman and His Orchestra; later heard in films such as Babes in Arms (1939).',
    jazzStandardsUrl: `${JSU}/icriedforyou.htm`,
    firstRecording: {
      performer: 'Benny Krueger and His Orchestra',
      recorded: '1923-05-29',
      certainty: 'earliest-known',
      note: 'The earliest dated record we found (Brunswick, New York; DAHR matrices 10771–10773). Wikipedia marks an undated 1923 recording by Abe Lyman’s orchestra as the “first recording” and JazzStandards.com says Lyman introduced the song, but Lyman’s Brunswick sessions only began that summer; his record may be earlier or later, so the label stays earliest-known.',
    },
    facts: [
      'Gus Arnheim and Abe Lyman, co-writers, were co-leaders of the Syncopated Five in the early 1920s, and Arthur Freed, who wrote the words, became a major Hollywood musical producer.',
      'Three 1923 records charted: Benny Krueger’s reached No. 2, and the song kept returning to the charts into the 1940s.',
      'Alec Wilder named it among the outstanding individual songs of 1920–1950, praising its unusual opening leap of a fifth and an octave.',
      'Billie Holiday’s 1930s recording with Teddy Wilson’s orchestra is credited with reviving interest in it.',
      'Judy Garland sang it in the film Babes in Arms (1939) and Diana Ross in Lady Sings the Blues (1972).',
    ],
    sources: [
      jsx('icriedforyou'),
      wiki('I_Cried_for_You'),
      { label: 'UCSB DAHR: Brunswick matrices 10771–10773 (Benny Krueger)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000217627' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 246. My Heart Stood Still ─────────────────────────────
  {
    id: 'my-heart-stood-still',
    rank: 246,
    title: 'My Heart Stood Still',
    year: 1927,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'First heard in the London revue One Dam’ Thing After Another (May 1927), then used in the Broadway musical A Connecticut Yankee (November 1927).',
    jazzStandardsUrl: `${JSU}/myheartstoodstill.htm`,
    firstRecording: {
      performer: 'Ben Selvin as the Broadway Nitelites (Franklyn Baur, vocal)',
      recorded: '1927-11-07',
      certainty: 'earliest-known',
      note: 'The earliest dated record we found: Columbia matrix W144960 (issued 1187-D), per DAHR. Wikipedia lists Jessie Matthews’s and the Hamilton Sisters and Fordyce’s 1927 London records but gives no session dates, so one of those could be earlier.',
    },
    facts: [
      'The title is said to come from a hair-raising taxi ride in Paris, when a companion cried that their hearts had stood still.',
      'The Prince of Wales was a fan and taught it to a band at a London yacht club, which helped the London revue run for 237 performances.',
      'Rodgers and Hart bought back the American rights and put it into A Connecticut Yankee, which ran 418 performances.',
      'The refrain is made entirely of one-syllable words; Hart used it to show he could resist silly rhymes such as “look at you” and “threw a book at you”.',
      'Three versions charted in 1928: George Olsen (No. 5), Ben Selvin (No. 8) and Paul Whiteman (No. 11).',
    ],
    sources: [
      jsx('myheartstoodstill'),
      wiki('My_Heart_Stood_Still'),
      { label: 'UCSB DAHR: Columbia matrix W144960 (Ben Selvin / Franklyn Baur)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000034675' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 247. Begin the Beguine ─────────────────────────────
  {
    id: 'begin-the-beguine',
    rank: 247,
    title: 'Begin the Beguine',
    year: 1935,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Jubilee (opened October 12, 1935, at the Imperial Theatre); sung by June Knight, who danced it with Charles Walters.',
    jazzStandardsUrl: `${JSU}/beginthebeguine.htm`,
    firstRecording: {
      performer: 'Xavier Cugat and His Waldorf Astoria Orchestra (Don Reid, vocal)',
      recorded: '1935-09-05',
      certainty: 'earliest-known',
      note: 'The earliest dated recording on CJS, made a month before Jubilee opened; CJS says it does not name a first recording. It charted at No. 13. Artie Shaw’s 1938 record is the famous one.',
    },
    facts: [
      'The song got little notice until Artie Shaw recorded Jerry Gray’s arrangement in July 1938; it was the B-side of “Indian Love Call”, which the record company thought was the hit.',
      'Shaw’s record sold millions, was the best-selling instrumental up to then, spent six weeks at No. 1, and he later blamed the demand to play it for his quitting the music business.',
      'At 104 bars it is more than three times the usual 32; Irving Berlin reportedly called it “that long song”.',
      'The title refers to a West Indian dance in 2/4, which Porter described as like a faster rumba.',
      'Fred Astaire and Eleanor Powell danced it as the six-minute closing number of Broadway Melody of 1940.',
    ],
    sources: [jsx('beginthebeguine'), cjs('begin-the-beguine')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 248. All Blues ─────────────────────────────
  {
    id: 'all-blues',
    rank: 248,
    title: 'All Blues',
    year: 1959,
    music: ['Miles Davis'],
    lyrics: [],
    origin: 'Written for the album Kind of Blue (Columbia), recorded at the second session on April 22, 1959. Oscar Brown Jr. later added a lyric.',
    jazzStandardsUrl: `${JSU}/allblues.htm`,
    firstRecording: {
      performer: 'Miles Davis (Kind of Blue sextet)',
      recorded: '1959-04-22',
      certainty: 'earliest-known',
      note: 'Wikipedia and JazzStandards.com date the Kind of Blue recording to April 22, 1959, and no earlier recording is known; neither says in so many words that it was the first. Take 2 is the only complete take (Wikipedia). Personnel: Davis, Cannonball Adderley, John Coltrane, Bill Evans, Paul Chambers, Jimmy Cobb.',
    },
    facts: [
      'Davis brought only sketches of the pieces for Kind of Blue so as to keep the playing spontaneous.',
      'It takes a standard blues and gives it a 6/8 lilt; Bill Evans called that a stroke of Davis’s genius in making a simple figure into something larger.',
      'Davis said he was chasing the feel of African finger-piano and dancers he had seen, mainly on this piece and “So What”.',
      'Wynton Kelly played on only one Kind of Blue track, “Freddie Freeloader”, so Evans is the pianist here.',
      'Davis revisited it much faster in 1965 with Wayne Shorter, Herbie Hancock, Ron Carter and Tony Williams, and Oscar Brown Jr.’s lyric has been sung by Dee Dee Bridgewater and others.',
    ],
    sources: [jsx('allblues'), wiki('All_Blues')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 249. Moten Swing ─────────────────────────────
  {
    id: 'moten-swing',
    rank: 249,
    title: 'Moten Swing',
    year: 1932,
    music: ['Buster Moten', 'Bennie Moten'],
    lyrics: [],
    origin: 'Instrumental recorded by Bennie Moten’s Kansas City Orchestra for Victor; built on the chord changes of “You’re Driving Me Crazy”.',
    jazzStandardsUrl: `${JSU}/motenswing.htm`,
    firstRecording: {
      performer: 'Bennie Moten and His Kansas City Orchestra',
      recorded: '1932-12-13',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-74847 (DAHR, as “Moten’s swing”), Camden, New Jersey, with Count Basie and Hot Lips Page in the band. JazzStandards.com says the Motens recorded it in 1932; no source calls it the first recording, but no earlier one exists in our sources. Wikipedia notes that Count Basie disputed the writing credit.',
    },
    facts: [
      'Bennie Moten, the Kansas City pianist and bandleader, shaped the Kansas City style; after his sudden death in 1935 Count Basie took over the band that became the Basie orchestra.',
      'His nephew Ira “Buster” Moten, a pianist and accordionist in the band, co-wrote the tune.',
      'It follows the changes of “You’re Driving Me Crazy”, anticipating bebop’s habit of reusing standards’ chords.',
      'An earlier Bennie Moten and Thamon Hayes tune, “Moten Stomp” (1927), is often confused with it.',
      'Count Basie’s orchestra used it as a theme song; Robert Altman’s 1996 film Jazz ’34 includes it.',
    ],
    sources: [
      jsx('motenswing'),
      wiki('Moten_Swing'),
      { label: 'UCSB DAHR: Victor matrix BS-74847 (Bennie Moten)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800040141' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 250. I’m Old Fashioned ─────────────────────────────
  {
    id: 'im-old-fashioned',
    rank: 250,
    title: 'I’m Old Fashioned',
    year: 1942,
    music: ['Jerome Kern'],
    lyrics: ['Johnny Mercer'],
    origin: 'Film You Were Never Lovelier (1942), sung by Nan Wynn dubbing Rita Hayworth and danced by Hayworth and Fred Astaire.',
    jazzStandardsUrl: `${JSU}/imoldfashioned.htm`,
    firstRecording: {
      performer: 'Fred Astaire with John Scott Trotter and His Orchestra',
      recorded: '1942-07-26',
      certainty: 'documented',
      note: 'JazzStandards.com says Astaire was the first to record it; Wikipedia gives the same performer for the first recording. Session date from DAHR (Decca matrix L 3138, Los Angeles, issued Decca 18490).',
    },
    facts: [
      'Astaire, stranded in Argentina in the film, tells Hayworth he is a corn-fed small-town man, which only makes her declare that she too loves old-fashioned things.',
      'Mercer said Kern was so pleased by the title phrase that he hugged him and called his wife down to hear the lyric.',
      'Alec Wilder praised the form (A-B-C-A, with a twelve-bar last section), and the melody spans only a ninth.',
      'Jerome Robbins used the Astaire/Hayworth dance as the title and centrepiece of a 1983 ballet for the New York City Ballet.',
      'John Coltrane’s ballad on Blue Train (1957) may have done more than any earlier record to bring the tune attention.',
    ],
    sources: [
      jsx('imoldfashioned'),
      wiki('I%27m_Old_Fashioned'),
      { label: 'UCSB DAHR: Decca matrix L 3138 (Fred Astaire)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000269561' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
