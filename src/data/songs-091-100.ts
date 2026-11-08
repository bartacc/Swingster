// Swingster catalog, tunes #91–#100 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia song/album articles
//   and the UCSB Discography of American Historical Recordings (DAHR).
// - Spotify search was rate-limited (a ~23-hour ban on the shared app) before any track of this batch could
//   be matched, so every song's recordings list is still empty. The researched candidate versions, with
//   session dates, sources, likely Spotify albums and expected track lengths, are listed under
//   "Pending Spotify match" in research/first-recordings-091-100.md.

import type { Song } from '../catalog.ts';
import { JS, cjs, js, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 91. My Romance ─────────────────────────────
  {
    id: 'my-romance',
    rank: 91,
    title: 'My Romance',
    year: 1935,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical Jumbo (opened November 16, 1935, at the Hippodrome); introduced by Donald Novis and Gloria Grafton.',
    jazzStandardsUrl: JS('myromance'),
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Donald Novis and Gloria Grafton, vocals)',
      recorded: '1936-03-10',
      certainty: 'earliest-known',
      note: 'Recorded for Victor with the show’s two stars, about four months after Jumbo opened. JazzStandards.com files it under 1935, but CJS and the Victor matrix (BS-99444) give March 10, 1936. No source calls it the first recording.',
    },
    facts: [
      'Jumbo was Rodgers and Hart’s return to Broadway after two years in Hollywood; Billy Rose staged it as a giant circus show starring Jimmy Durante.',
      'Despite warm reviews, the hugely expensive production earned back only about half of its cost.',
      'The original-cast record with Paul Whiteman’s orchestra charted for just one week, peaking at No. 18.',
      'Doris Day sang it in the 1962 film Billy Rose’s Jumbo, and Carly Simon used it as the title track of a 1990 album.',
      'Ben Webster first recorded it with Harry “Sweets” Edison in 1962 and returned to the ballad several times afterwards.',
    ],
    sources: [
      js('myromance'),
      cjs('my-romance'),
      { label: 'UCSB DAHR: Victor matrix BS-99444', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200023217' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 92. Things Ain't What They Used to Be ─────────────────────────────
  {
    id: 'things-aint-what-they-used-to-be',
    rank: 92,
    title: 'Things Ain’t What They Used to Be',
    year: 1942,
    music: ['Mercer Ellington'],
    lyrics: ['Ted Persons'],
    origin: 'Instrumental written for the Ellington circle during the 1941 ASCAP radio ban; first recorded by a Johnny Hodges small group.',
    jazzStandardsUrl: JS('thingsaintwhattheyusedtobe'),
    firstRecording: {
      performer: 'Johnny Hodges and His Orchestra',
      recorded: '1941-07-03',
      certainty: 'documented',
      note: 'JazzStandards.com calls the Hodges small-group session (RCA Victor) the premiere recording; Wikipedia dates it to July 3, 1941, in Hollywood. Issued on Bluebird with “Squaty Roo” on the other side.',
    },
    facts: [
      'In 1941 ASCAP songs were barred from radio, so Duke Ellington, broadcasting nightly from Los Angeles, leaned on new tunes by his son Mercer and Billy Strayhorn, who were not ASCAP members.',
      'It began life as a slow blues; one writer argues the melody may really have come from Johnny Hodges, with Duke arranging it for the band.',
      'The Ellington band kept it in the book for decades, sometimes playing it twice in one night with a Hodges solo.',
      'Although lyrics exist, it is almost always played as an instrumental.',
      'Ellington’s orchestra plays it in the 1943 film Cabin in the Sky, and the Hodges record turns up in Wonder Boys (2000).',
    ],
    sources: [js('thingsaintwhattheyusedtobe'), wiki('Things_Ain%27t_What_They_Used_to_Be')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 93. Do Nothin' Till You Hear from Me ─────────────────────────────
  {
    id: 'do-nothin-till-you-hear-from-me',
    rank: 93,
    title: 'Do Nothin’ Till You Hear from Me',
    year: 1943,
    music: ['Duke Ellington'],
    lyrics: ['Bob Russell'],
    origin: 'Bob Russell’s lyric set to the theme of Ellington’s 1940 instrumental “Concerto for Cootie”; introduced by the Ellington orchestra with Al Hibbler in 1943.',
    jazzStandardsUrl: JS('donothintillyouhearfromme'),
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (as “Concerto for Cootie”)',
      recorded: '1940-03-15',
      certainty: 'earliest-known',
      note: 'The melody was first recorded as the instrumental “Concerto for Cootie” (Victor 26598) in Chicago. The earliest recording under the vocal title that we found is Woody Herman’s (Decca, November 8, 1943); Ellington did not record the vocal version commercially until November 18, 1947.',
    },
    facts: [
      'The tune started as “Concerto for Cootie”, a 1940 showcase for trumpeter Cootie Williams; it is a different piece from the 1935 “Echoes of Harlem”, which was also nicknamed “Cootie’s Concerto”.',
      'Ellington’s band first performed the vocal version on the radio in August 1943, sung by Al Hibbler.',
      'Ellington’s record topped the rhythm-and-blues chart for eight weeks in early 1944, while Woody Herman and Stan Kenton both had pop hits with it the same year.',
      'One historian of Tin Pan Alley called its lyric perhaps the slangiest promise of faithfulness ever written.',
      'It is heard in The Fabulous Baker Boys (1989), played by the Ellington orchestra under Mercer Ellington.',
    ],
    sources: [
      js('donothintillyouhearfromme'),
      cjs('do-nothin-till-you-hear-from-me'),
      { label: 'UCSB DAHR: recordings of November 8, 1943 (Woody Herman)', url: 'https://adp.library.ucsb.edu/index.php/date/browse/1943-11-08' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 94. Blue Moon ─────────────────────────────
  {
    id: 'blue-moon',
    rank: 94,
    title: 'Blue Moon',
    year: 1934,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'A Tin Pan Alley song, not from a show: the melody was first written for MGM films under other titles before Hart wrote the “Blue Moon” lyric in 1934.',
    jazzStandardsUrl: JS('bluemoon'),
    firstRecording: {
      performer: 'Ted Fio Rito and His Orchestra (Muzzy Marcellino, vocal)',
      recorded: '1934-10-19',
      certainty: 'documented',
      note: 'Wikipedia states the song was first recorded in October 1934 by Ted Fio Rito (Brunswick 7315, October 19). Frankie Trumbauer’s orchestra, with Bunny Berigan, made what JazzStandards.com calls the first jazz recording on November 20, 1934.',
    },
    facts: [
      'The melody was first written as “Prayer” for Jean Harlow in an MGM revue that was reworked into a comedy, and the song was cut.',
      'It then became the title song of Manhattan Melodrama (1934) and was renamed “The Bad in Every Man” before the film came out.',
      'Publisher Jack Robbins asked Hart for a more commercial lyric; Hart, who disliked the result, wrote “Blue Moon”, and it became his best-selling song.',
      'It is the only Rodgers and Hart hit not tied to a stage show or film; Glen Gray’s Casa Loma Orchestra took it to No. 1 in 1935.',
      'Mel Tormé made it a signature song in 1949, and the Marcels’ doo-wop version topped the charts again in 1961.',
    ],
    sources: [js('bluemoon'), cjs('blue-moon'), wiki('Blue_Moon_(1934_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 95. I Surrender Dear ─────────────────────────────
  {
    id: 'i-surrender-dear',
    rank: 95,
    title: 'I Surrender Dear',
    year: 1931,
    music: ['Harry Barris'],
    lyrics: ['Gordon Clifford'],
    origin: 'Popular song introduced on record by Bing Crosby with Gus Arnheim and His Cocoanut Grove Orchestra.',
    jazzStandardsUrl: JS('isurrenderdear'),
    firstRecording: {
      performer: 'Gus Arnheim and His Cocoanut Grove Orchestra (Bing Crosby, vocal)',
      recorded: '1931-01-19',
      certainty: 'documented',
      note: 'Wikipedia says the song was first recorded on January 19, 1931, by Crosby with Arnheim’s orchestra at Victor’s Hollywood studio; CJS gives the same date.',
    },
    facts: [
      'It was Bing Crosby’s first hit as a solo singer, reaching No. 3 in early 1931.',
      'Crosby, Harry Barris and Al Rinker had sung together as the Rhythm Boys with Paul Whiteman until Crosby’s 1930 drunk-driving arrest ended that job; they then joined Gus Arnheim.',
      'The hit won Crosby his first CBS radio show and a Mack Sennett short film named after the song.',
      'Louis Armstrong’s 1931 record became the model for many later vocal versions.',
      'Thelonious Monk recorded it as a solo piano piece on Brilliant Corners (1956).',
    ],
    sources: [js('isurrenderdear'), cjs('i-surrender-dear'), wiki('I_Surrender,_Dear')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 96. You Stepped Out of a Dream ─────────────────────────────
  {
    id: 'you-stepped-out-of-a-dream',
    rank: 96,
    title: 'You Stepped Out of a Dream',
    year: 1940,
    music: ['Nacio Herb Brown'],
    lyrics: ['Gus Kahn'],
    origin: 'Written for the MGM film Ziegfeld Girl (released April 1941), where Tony Martin introduced it.',
    jazzStandardsUrl: JS('yousteppedoutofadream'),
    firstRecording: {
      performer: 'Kay Kyser and His Orchestra (Harry Babbitt, vocal)',
      recorded: '1940-12-03',
      certainty: 'earliest-known',
      note: 'The earliest dated recording we found (CJS), months before the film opened. Tony Martin recorded it for Decca on January 15, 1941, and Glenn Miller on January 17, 1941 (DAHR); Guy Lombardo’s version is undated in our sources.',
    },
    facts: [
      'Tony Martin introduced it in Ziegfeld Girl (1941), which starred Judy Garland, Hedy Lamarr, Lana Turner and James Stewart.',
      'Glenn Miller, Guy Lombardo and Kay Kyser all recorded it, but only Kyser’s version charted, and only briefly.',
      'Nat “King” Cole’s recording with Pete Rugolo’s orchestra revived the song after the war.',
      'From 1950 on, Stan Getz, Dave Brubeck and Al Haig turned it into a favourite of modern jazz players.',
      'It was later used in the 1985 Broadway Singin’ in the Rain and in the film Lost in Translation (2003).',
    ],
    sources: [
      js('yousteppedoutofadream'),
      cjs('you-stepped-out-of-a-dream'),
      { label: 'UCSB DAHR: Victor matrix BS-058887 (Glenn Miller)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200048089' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 97. My One and Only Love ─────────────────────────────
  {
    id: 'my-one-and-only-love',
    rank: 97,
    title: 'My One and Only Love',
    year: 1953,
    music: ['Guy Wood'],
    lyrics: ['Robert Mellin'],
    origin: 'Began in 1947 as “Music from Beyond the Moon” (lyrics by Jack Lawrence); relaunched with Robert Mellin’s new lyric by Frank Sinatra in 1953.',
    jazzStandardsUrl: JS('myoneandonlylove'),
    firstRecording: {
      performer: 'Vic Damone (as “Music from Beyond the Moon”)',
      recorded: '1947',
      certainty: 'documented',
      note: 'JazzStandards.com calls Damone’s the original version (it says 1948); Wikipedia puts the recording in 1947, on the B-side of Mercury 5072, released December 1947. No exact session date was found. Under its final title it was first recorded by Frank Sinatra on May 2, 1953.',
    },
    facts: [
      'The melody first appeared as “Music from Beyond the Moon”; recordings by Vic Damone and Tony Martin in the late 1940s went nowhere.',
      'Robert Mellin wrote a new lyric, and Capitol put Sinatra’s version on the B-side of “I’ve Got the World on a String” in 1953; it reached No. 28.',
      'Charlie Ventura made the first instrumental jazz version later in 1953.',
      'The 1963 John Coltrane and Johnny Hartman album made it a jazz ballad touchstone.',
      'It is heard in the films They All Laughed (1981), Let’s Get Lost (1988) and Leaving Las Vegas (1995).',
    ],
    sources: [js('myoneandonlylove'), cjs('my-one-and-only-love'), wiki('My_One_and_Only_Love')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 98. 'S Wonderful! ─────────────────────────────
  {
    id: 's-wonderful',
    rank: 98,
    title: '’S Wonderful!',
    year: 1927,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Funny Face (opened November 22, 1927, at the Alvin Theatre); introduced by Adele Astaire and Allen Kearns.',
    jazzStandardsUrl: JS('swonderful'),
    firstRecording: {
      performer: 'Frank Crumit',
      recorded: '1927-10-25',
      certainty: 'earliest-known',
      note: 'The earliest dated recording we found: Victor matrix BVE-40507, made in New York about a month before the show reached Broadway (CJS and DAHR). No source calls it the first; the Ipana Troubadors followed on November 30, 1927.',
    },
    facts: [
      'Funny Face was first called Smarty; after a weak tryout in Philadelphia it was rewritten and renamed after Fred Astaire’s nickname for his sister Adele.',
      'The song was a hit on opening night, and Frank Crumit’s record reached No. 5 in early 1928.',
      'Jazz musicians were slow to take it up: Benny Goodman’s quartet recorded it in 1938, and it became common only after Stan Getz’s 1950 version.',
      'Fred Astaire recorded it with Oscar Peterson’s group in 1952 and sang it with Audrey Hepburn in the 1957 film Funny Face.',
      'Gene Kelly sings it in An American in Paris (1951).',
    ],
    sources: [
      js('swonderful'),
      cjs('s-wonderful'),
      wiki('%27S_Wonderful'),
      { label: 'UCSB DAHR: Victor matrix BVE-40507 (Frank Crumit)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800014738' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 99. Smoke Gets in Your Eyes ─────────────────────────────
  {
    id: 'smoke-gets-in-your-eyes',
    rank: 99,
    title: 'Smoke Gets in Your Eyes',
    year: 1933,
    music: ['Jerome Kern'],
    lyrics: ['Otto Harbach'],
    origin: 'Broadway musical Roberta (opened November 18, 1933, at the New Amsterdam Theatre); introduced by Tamara.',
    jazzStandardsUrl: JS('smokegetsinyoureyes'),
    firstRecording: {
      performer: 'Gertrude Niesen (Ray Sinatra, orchestra director)',
      recorded: '1933-10-13',
      certainty: 'documented',
      note: 'Wikipedia states it was first recorded by Gertrude Niesen on October 13, 1933, a month before Roberta opened. Paul Whiteman’s recording (CJS: November 3, 1933) was the first hit.',
    },
    facts: [
      'Kern first wrote the melody as a brisk instrumental; it became a ballad when slowed down, and Harbach later claimed the idea was his.',
      'Harbach drew the lyric from an old proverb about love and smoke.',
      'Paul Whiteman’s record went to No. 1 for six weeks in 1934.',
      'Irene Dunne sang it in the 1935 film of Roberta, alongside Fred Astaire and Ginger Rogers.',
      'The Platters took it to No. 1 again in 1959, and their version sold over a million copies.',
    ],
    sources: [js('smokegetsinyoureyes'), cjs('smoke-gets-in-your-eyes'), wiki('Smoke_Gets_in_Your_Eyes')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 100. Here's That Rainy Day ─────────────────────────────
  {
    id: 'heres-that-rainy-day',
    rank: 100,
    title: 'Here’s That Rainy Day',
    year: 1953,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Burke'],
    origin: 'Broadway musical Carnival in Flanders (opened September 8, 1953); introduced by Dolores Gray.',
    jazzStandardsUrl: JS('heresthatrainyday'),
    firstRecording: {
      performer: 'Frank Sinatra (Gordon Jenkins, arranger and conductor)',
      recorded: '1959-03-25',
      certainty: 'earliest-known',
      note: 'The earliest dated recording we found, made for the Capitol album No One Cares (Wikipedia). The show closed after six performances and we found no cast album or 1950s single by Dolores Gray; an earlier recording may exist.',
    },
    facts: [
      'Carnival in Flanders, based on the French film La Kermesse héroïque, closed after only six performances despite last-minute rewrites by Preston Sturges.',
      'Dolores Gray still won the Tony for Best Actress in a Musical, the shortest-running role ever to win it.',
      'Frank Sinatra’s 1959 recording, arranged by Gordon Jenkins, is credited with rescuing the song from the flop.',
      'Alec Wilder singled it out as a very hard song, partly because of its demanding bass line.',
      'It became a favourite of jazz guitarists and pianists, from Joe Pass and Wes Montgomery to Bill Evans.',
    ],
    sources: [js('heresthatrainyday'), wiki('Here%27s_That_Rainy_Day'), wiki('No_One_Cares', 'Wikipedia: No One Cares')],
    // TODO pending Spotify match
    recordings: [],
  },
];
