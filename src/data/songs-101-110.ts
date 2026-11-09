// Swingster catalog, tunes #101–#110 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia song/album articles
//   and the UCSB Discography of American Historical Recordings (DAHR). CJS has no page for Avalon or
//   Mack the Knife; those dates come from Wikipedia and DAHR.
// - Spotify access is unavailable for this account, so every song's recordings list is still empty. The
//   researched candidate versions, with session dates and sources, are listed under "Pending Spotify
//   match" in research/first-recordings-101-110.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 101. My Old Flame ─────────────────────────────
  {
    id: 'my-old-flame',
    rank: 101,
    title: 'My Old Flame',
    year: 1934,
    music: ['Arthur Johnston'],
    lyrics: ['Sam Coslow'],
    origin: 'Paramount film Belle of the Nineties (1934), where Mae West sang it with Duke Ellington’s orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/myoldflame.htm',
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal)',
      recorded: '1934-04-05',
      certainty: 'earliest-known',
      note: 'The earliest dated recording in the CJS lists, about a month before Duke Ellington’s Victor recording with Ivie Anderson (May 9, 1934), which JazzStandards.com treats as the landmark early version. No source calls either one the first recording, and the Lombardo date was not found in DAHR.',
    },
    facts: [
      'Mae West wrote the story of Belle of the Nineties and pushed for Duke Ellington’s band to appear in it, over Paramount’s complaint that he cost too much.',
      'The film was first called It Ain’t a Sin; the Hays office found that version morally unacceptable, so it was rewritten and retitled.',
      'Ellington’s film soundtrack is much shorter than the full version he recorded for Victor with Ivie Anderson in May 1934.',
      'The song never really became a hit, although Spike Jones and His City Slickers had a popular comic version in 1947.',
      'Charlie Parker’s 1947 Dial recording, with Miles Davis, is one of his landmark ballad performances.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/myoldflame.htm' },
      cjs('my-old-flame'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 102. Everything Happens to Me ─────────────────────────────
  {
    id: 'everything-happens-to-me',
    rank: 102,
    title: 'Everything Happens to Me',
    year: 1941,
    music: ['Matt Dennis'],
    lyrics: ['Thomas Adair'],
    origin: 'Written for Tommy Dorsey’s orchestra; introduced on record by Frank Sinatra with Dorsey in 1941.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/everythinghappenstome.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Frank Sinatra, vocal)',
      recorded: '1941-02-07',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says Sinatra and Dorsey introduced the song and that Dorsey recorded the Dennis–Adair songs in February 1941; CJS dates the session February 7, 1941. No source states outright that it was the first recording. Woody Herman followed on March 11, 1941.',
    },
    facts: [
      'Matt Dennis met Tommy Dorsey through Jo Stafford at the Hollywood Palladium in December 1940, and Dorsey asked him to write for the band.',
      'Tom Adair was answering phones for the Los Angeles power company and writing verse in his spare time when he offered to write lyrics for Dennis.',
      'Sinatra’s record with Dorsey reached No. 9, the first of several Matt Dennis songs Sinatra would record.',
      'The lyric is a catalogue of bad luck: rained-out golf, complaining neighbours, measles, mumps and missed trains.',
      'Charlie Parker’s 1949 recording with strings did much to fix the tune in the jazz repertoire.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/everythinghappenstome.htm' },
      cjs('everything-happens-to-me'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 103. My Foolish Heart ─────────────────────────────
  {
    id: 'my-foolish-heart',
    rank: 103,
    title: 'My Foolish Heart',
    year: 1949,
    music: ['Victor Young'],
    lyrics: ['Ned Washington'],
    origin: 'Title song of the film My Foolish Heart (premiered December 25, 1949), sung by Martha Mears dubbing for Susan Hayward.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/myfoolishheart.htm',
    firstRecording: {
      performer: 'Gordon Jenkins and His Orchestra',
      recorded: '1949-11-28',
      certainty: 'earliest-known',
      note: 'The earliest dated recording in the CJS lists, about a month before the film opened. JazzStandards.com and Wikipedia name Sandy Evans as the vocalist; CJS names Eileen Wilson. Billy Eckstine recorded it on December 14, 1949. No source calls Jenkins’s the first recording.',
    },
    facts: [
      'Victor Young wrote the song as the title piece of the film’s score, and it was nominated for the Academy Award for Best Song.',
      'Gordon Jenkins’s Capitol record reached No. 3, ahead of Billy Eckstine’s version at No. 6.',
      'Jenkins credited Young with teaching him more about practical arranging in one long walk in Chicago’s Lincoln Park than college could have.',
      'Young and Ned Washington had already written “Stella by Starlight” together.',
      'After Young died in 1956, Nat “King” Cole sang it in a television tribute to him.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/myfoolishheart.htm' },
      cjs('my-foolish-heart'),
      wiki('My_Foolish_Heart_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 104. Don't Get Around Much Anymore ─────────────────────────────
  {
    id: 'dont-get-around-much-anymore',
    rank: 104,
    title: 'Don’t Get Around Much Anymore',
    year: 1942,
    music: ['Duke Ellington'],
    lyrics: ['Bob Russell'],
    origin: 'Bob Russell’s lyric (1942) set to Ellington’s 1940 instrumental “Never No Lament”, a Johnny Hodges feature.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/dontgetaroundmuchanymore.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (as “Never No Lament”)',
      recorded: '1940-05-04',
      certainty: 'documented',
      note: 'Wikipedia says the song was first recorded by Ellington on May 4, 1940, as the instrumental “Never No Lament”; CJS gives the same date (RCA studio, Hollywood). The first vocal recordings were Glen Gray’s Casa Loma Orchestra (July 27, 1942) and the Ink Spots (July 28, 1942, per CJS; JazzStandards.com places the Ink Spots in 1943).',
    },
    facts: [
      '“Never No Lament” comes from the celebrated 1940 “Blanton–Webster” edition of the Ellington band and was a showcase for Johnny Hodges.',
      'The recording bans of the early 1940s kept Ellington from cutting a vocal version, so Glen Gray and the Ink Spots got there first.',
      'As the song caught on, RCA Victor reissued Ellington’s 1940 instrumental under the new title, and it charted too.',
      'By the time Ellington recorded a vocal version with Al Hibbler in 1947, the song’s moment had passed and it did not chart.',
      'The opening line about the Saturday dance is often misheard, and musicians get requests for “Mister Saturday Night”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/dontgetaroundmuchanymore.htm' },
      cjs('don-t-get-around-much-anymore'),
      wiki('Don%27t_Get_Around_Much_Anymore'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 105. Undecided ─────────────────────────────
  {
    id: 'undecided',
    rank: 105,
    title: 'Undecided',
    year: 1939,
    music: ['Charles Shavers'],
    lyrics: ['Sid Robin'],
    origin: 'Instrumental written by trumpeter Charlie Shavers for John Kirby’s sextet at New York’s Onyx Club; Sid Robin’s lyric came later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/undecided.htm',
    firstRecording: {
      performer: 'John Kirby and His Onyx Club Boys',
      recorded: '1938-10-28',
      certainty: 'documented',
      note: 'JazzStandards.com calls the Kirby sextet’s 1938 recording, with Shavers on trumpet, the first recording of the tune; CJS dates it October 28, 1938. Ella Fitzgerald’s vocal with Chick Webb followed on February 17, 1939.',
    },
    facts: [
      'The title was an accident: when the publisher wired Shavers asking what the untitled piece was called, his one-word reply “UNDECIDED” was taken as the name.',
      'Sid Robin wrote his lyric at half the tempo Shavers had in mind, and it suited the young Ella Fitzgerald perfectly.',
      'Kirby’s record was the only one of his to make the charts (No. 19), while Chick Webb’s with Ella reached No. 8.',
      'Webb’s record is also notable for one of his rare drum solos.',
      'In 1951 the Ames Brothers took the song to No. 2, more than a decade after it was written.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/undecided.htm' },
      cjs('undecided-1'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 106. Stormy Weather ─────────────────────────────
  {
    id: 'stormy-weather-keeps-rainin-all-the-time',
    rank: 106,
    title: 'Stormy Weather (Keeps Rainin’ All the Time)',
    year: 1933,
    music: ['Harold Arlen'],
    lyrics: ['Ted Koehler'],
    origin: 'Cotton Club Parade (opened April 6, 1933), sung by Ethel Waters; originally written for Cab Calloway.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/stormyweather.htm',
    firstRecording: {
      performer: 'Leo Reisman and His Orchestra (Harold Arlen, vocal)',
      recorded: '1933-02-28',
      certainty: 'earliest-known',
      note: 'Recorded for Victor in late February 1933, before the Cotton Club show opened (CJS gives February 28). JazzStandards.com calls it the song’s introductory performance, but no source explicitly calls it the first recording. Ethel Waters recorded it with the Dorsey Brothers on May 3, 1933 (CJS).',
    },
    facts: [
      'Arlen and Koehler wrote it for Cab Calloway, but Calloway left the Cotton Club before the 1933 revue, and Duke Ellington, who did not sing, returned.',
      'Ethel Waters, just out of a broken marriage, felt the song told her own story; her opening-night performance drew twelve encores.',
      'Arlen sang it himself on Leo Reisman’s record, which reached No. 1; Waters’s version with the Dorsey Brothers also hit No. 1.',
      'George Gershwin pointed out to Arlen the two extra bars before the bridge, which Arlen said he had not noticed.',
      'Lena Horne recorded it in 1941 and sang it in the 1943 film Stormy Weather, and it became her signature song.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/stormyweather.htm' },
      cjs('stormy-weather'),
      wiki('Stormy_Weather_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 107. The Very Thought of You ─────────────────────────────
  {
    id: 'the-very-thought-of-you',
    rank: 107,
    title: 'The Very Thought of You',
    year: 1934,
    music: ['Ray Noble'],
    lyrics: ['Ray Noble'],
    origin: 'English popular song, introduced on record in 1934 by Al Bowlly.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/theverythoughtofyou.htm',
    firstRecording: {
      performer: 'Al Bowlly (Monia Liter, piano)',
      recorded: '1934-04-09',
      certainty: 'documented',
      note: 'JazzStandards.com says Bowlly’s first recording of the song was with Monia Liter at the piano, before his version with Ray Noble’s orchestra; CJS dates them April 9, 1934 (Decca) and April 21, 1934 (London, Abbey Road per Wikipedia; issued in the US as Victor 24657). Wikipedia instead calls the Noble–Bowlly record the first.',
    },
    facts: [
      'Ray Noble wrote both words and music, and his record with Al Bowlly topped the US charts.',
      'Noble’s English band was assembled from players of other leading bands, such as Lew Stone’s and Roy Fox’s.',
      'Bowlly was also the first to sing it on film, in a short with pianist Monia Liter.',
      'Noble and Bowlly went to the US in late 1934, where Glenn Miller assembled a band of top American players for them at the Rainbow Room.',
      'Billie Holiday’s 1938 recording, with Lester Young on clarinet, is one of the best-known jazz versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/theverythoughtofyou.htm' },
      cjs('very-thought-of-you-1'),
      wiki('The_Very_Thought_of_You'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 108. I Thought About You ─────────────────────────────
  {
    id: 'i-thought-about-you',
    rank: 108,
    title: 'I Thought About You',
    year: 1939,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Mercer'],
    origin: 'Tin Pan Alley song, not from a show; one of Mercer’s first collaborations with Van Heusen.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/ithoughtaboutyou.htm',
    firstRecording: {
      performer: 'Bob Chester and His Orchestra (Dolores O’Neill, vocal)',
      recorded: '1939-10-13',
      certainty: 'earliest-known',
      note: 'The earliest of four October 1939 big-band recordings we could date via DAHR: Bob Chester (Victor matrix BS-040962, Bluebird B-10489) on October 13, Will Bradley (Carlotta Dale, vocal) on October 16, Benny Goodman with Mildred Bailey on October 20 (CJS), and Bob Crosby on October 23. JazzStandards.com notes that Goodman’s just missed being the first.',
    },
    facts: [
      'Johnny Mercer wrote the lyric on an overnight train to Chicago, where he was due on a radio show with Benny Goodman, inspired by the towns and moonlit landscape outside.',
      'The original sheet music pictures the Burlington Route’s Denver Zephyr streamliner.',
      'Benny Goodman’s record with Mildred Bailey was the only version to chart, reaching No. 17.',
      'Mercer owed an early break to Bailey: her hit record of his “Lazybones” helped get him a job with Paul Whiteman.',
      'Miles Davis recorded it in the studio in March 1961 for Someday My Prince Will Come and live at the Blackhawk a month later.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/ithoughtaboutyou.htm' },
      cjs('i-thought-about-you'),
      { label: 'UCSB DAHR: Victor matrix BS-040962 (Bob Chester)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200038997' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 109. Avalon ─────────────────────────────
  {
    id: 'avalon',
    rank: 109,
    title: 'Avalon',
    year: 1920,
    music: ['Al Jolson', 'B. G. De Sylva', 'Vincent Rose'],
    lyrics: ['Al Jolson', 'B. G. De Sylva', 'Vincent Rose'],
    origin: 'Popular song introduced by Al Jolson in 1920; named after the resort town on Catalina Island, California.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/avalon.htm',
    firstRecording: {
      performer: 'Al Jolson',
      recorded: '1920-08-16',
      certainty: 'earliest-known',
      note: 'Columbia matrix 79371 (Columbia A2995), recorded in New York on August 16, 1920, per DAHR. Paul Whiteman’s orchestra followed on August 23, 1920 (Wikipedia). No source explicitly calls Jolson’s the first recording.',
    },
    facts: [
      'Al Jolson’s name heads the credits largely because he routinely took a share of songwriting credit and royalties on songs he made famous; Vincent Rose most likely wrote the music.',
      'The opening melody borrows from Puccini’s Tosca aria “E lucevan le stelle”, and Puccini’s publisher Ricordi won $25,000 and all future royalties in a 1921 lawsuit.',
      'The original sheet music named only Jolson and Rose; B. G. De Sylva’s name was added later.',
      'Jolson’s record reached No. 2 in 1921.',
      'The Benny Goodman Quartet’s “Avalon” was a highlight of the 1938 Carnegie Hall concert.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/avalon.htm' },
      wiki('Avalon_(Al_Jolson_song)'),
      { label: 'UCSB DAHR: Columbia matrix 79371 (Al Jolson)', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/2000027146/79371-Avalon' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 110. Mack the Knife ─────────────────────────────
  {
    id: 'mack-the-knife',
    rank: 110,
    title: 'Mack the Knife',
    year: 1928,
    music: ['Kurt Weill'],
    lyrics: ['Bertolt Brecht', 'Marc Blitzstein'],
    origin: '“Die Moritat von Mackie Messer” from Brecht and Weill’s Die Dreigroschenoper (The Threepenny Opera), Berlin, 1928; English lyric by Marc Blitzstein (1952–54).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/macktheknife.htm',
    firstRecording: {
      performer: 'Harald Paulsen (as “Moritat”)',
      recorded: '1928',
      certainty: 'documented',
      note: 'German Wikipedia calls Paulsen’s Homocord record (4-3747) the first recording of the song. Paulsen played Macheath in the original production. Sources disagree on the month (German Wikipedia says September 1928; a Basel library discography says December 1928), so only the year is given. JazzStandards.com says Sidney Bechet recorded the first jazz version in France in 1954, a year before Louis Armstrong.',
    },
    facts: [
      '“Moritat” means a murder ballad; in the show a street singer opens the evening with it, pointing to pictures of Mackie’s crimes.',
      'The Threepenny Opera updates John Gay’s 1728 The Beggar’s Opera, turning Captain MacHeath into a Berlin gangster.',
      'It flopped on Broadway in 1933, but Marc Blitzstein’s English version ran for years off-Broadway from 1954, with Weill’s widow Lotte Lenya in the cast.',
      'Columbia’s George Avakian had Turk Murphy arrange it for Louis Armstrong in 1955; Murphy took a flat fee instead of royalties and later called that the biggest mistake of his life.',
      'Bobby Darin won a Grammy with it in 1959, and Ella Fitzgerald won another in 1960 for a Berlin concert version on which she forgot the words and made up new ones.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/macktheknife.htm' },
      wiki('Mack_the_Knife'),
      { label: 'Wikipedia (German): Die Moritat von Mackie Messer', url: 'https://de.wikipedia.org/wiki/Die_Moritat_von_Mackie_Messer' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
