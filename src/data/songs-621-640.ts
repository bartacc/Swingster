// Swingster catalog, tunes #621–#640 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for each of these tunes (credits and audio samples), so
//   "facts" are paraphrased from Wikipedia (and a few discography pages) and are kept short.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a chart/release
//   date was found, the date is shortened accordingly and the note says so. When no source gave a dated
//   first recording, firstRecording is null.
// - Spotify matching is pending (the account's API access is banned), so every song's recordings list is
//   empty. The candidate versions are listed under "Pending Spotify match" in
//   research/first-recordings-621-640.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 621. ’Tis Autumn ─────────────────────────────
  {
    id: 'tis-autumn',
    rank: 621,
    title: '’Tis Autumn',
    year: 1941,
    music: ['Henry Nemo'],
    lyrics: ['Henry Nemo'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/tisautumn.htm',
    firstRecording: {
      performer: 'Jan Savitt and His Top Hatters (Allan DeWitt, vocal)',
      recorded: '1941-09-25',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-067930, recorded in New York on September 25, 1941 and released on Victor 27643 on October 24, 1941 (DAHR, via search results). Later 1941 versions: Woody Herman (Decca, November 13), Tony Martin (Decca, November 18), Four King Sisters (Bluebird, November 24). Wikipedia says Nat King Cole recorded it first, but gives no date and none was found.',
    },
    facts: [
      'Wikipedia says Nat King Cole made the first recording, while Les Brown and His Orchestra had the first release; no session date for either turned up.',
      'Chet Baker recorded it for his 1959 album Chet, and Red Garland included it on All Kinds of Weather the same year.',
      'Joe Pass returned to it on several albums, including the 1976 Ella Fitzgerald and Joe Pass duet record Fitzgerald and Pass… Again.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/tisautumn.htm' },
      wiki('%27Tis_Autumn'),
      { label: 'UCSB DAHR: Victor matrix BS-067930 (Jan Savitt)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200052205' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 622. Nancy (with the Laughing Face) ─────────────────────────────
  {
    id: 'nancy-with-the-laughing-face',
    rank: 622,
    title: 'Nancy (with the Laughing Face)',
    year: 1944,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Phil Silvers'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/nancy.htm',
    firstRecording: {
      performer: 'Frank Sinatra',
      recorded: '1944',
      certainty: 'documented',
      note: 'Wikipedia says the song was originally recorded by Sinatra in 1944 (for Columbia). No session date found. The tune started life as “Bessie (with the Laughing Face)”, written for Johnny Burke’s wife.',
    },
    facts: [
      'It began as a birthday song called “Bessie (with the Laughing Face)”, for the wife of lyricist Johnny Burke, with words by the comedian Phil Silvers.',
      'The name was changed to Nancy at a birthday party for Frank Sinatra’s young daughter, and Sinatra, believing it had been written for her, was moved to tears.',
      'Van Heusen reportedly assigned his royalties to Nancy Sinatra after Sinatra recorded it.',
      'John Coltrane gave it a famous instrumental treatment on his 1962 album Ballads.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/nancy.htm' },
      wiki('Nancy_(with_the_Laughing_Face)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 623. Tin Tin Deo ─────────────────────────────
  {
    id: 'tin-tin-deo',
    rank: 623,
    title: 'Tin Tin Deo',
    year: 1947,
    music: ['Walter Gilbert Fuller', 'Chano Pozo'],
    lyrics: [],
    origin: 'Afro-Cuban jazz piece credited to Gil Fuller and Chano Pozo; Wikipedia also credits Dizzy Gillespie.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/tintindeo.htm',
    firstRecording: {
      performer: 'James Moody and His Modernists (with Chano Pozo)',
      recorded: '1948-10-25',
      certainty: 'earliest-known',
      note: 'Wikipedia gives October 25, 1948 as the first recording but does not name the artist; a discography page links that date to a James Moody and His Modernists session featuring Pozo. Attribution is not fully confirmed.',
    },
    facts: [
      'Wikipedia lists Dizzy Gillespie, Gil Fuller and conga player Chano Pozo as the composers; JazzStandards.com credits Fuller and Pozo.',
      'Along with “Manteca”, it is counted among Gillespie’s key contributions to Afro-Cuban jazz.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/tintindeo.htm' },
      wiki('Tin_Tin_Deo'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 624. Sing, Sing, Sing ─────────────────────────────
  {
    id: 'sing-sing-sing',
    rank: 624,
    title: 'Sing, Sing, Sing',
    year: 1936,
    music: ['Louis Prima'],
    lyrics: ['Louis Prima'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/singsingsing.htm',
    firstRecording: {
      performer: 'Louis Prima and His New Orleans Gang',
      recorded: '1936-02-28',
      certainty: 'documented',
      note: 'Sweep: Wikipedia says Prima “first recorded it with his New Orleans Gang”; DAHR gives the session as Brunswick matrix LA1106-A, Los Angeles, February 28, 1936, issued on Brunswick 7628 (via search results).',
    },
    facts: [
      'Louis Prima wrote both words and music and first recorded it with his New Orleans Gang in Los Angeles on February 28, 1936 (Brunswick 7628, backed with “It’s Been So Long”).',
      'Benny Goodman’s orchestra recorded its famous version in Hollywood on July 6, 1937; at over eight and a half minutes it filled both sides of a 12-inch disc.',
      'Gene Krupa’s tom-tom drumming drives the arrangement, and the recording entered the Grammy Hall of Fame in 1982.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/singsingsing.htm' },
      wiki('Sing,_Sing,_Sing_(With_a_Swing)'),
      { label: 'Wikipedia: Sing, Sing, Sing (with a Swing)', url: 'https://en.wikipedia.org/wiki/Sing,_Sing,_Sing_(with_a_Swing)' },
      { label: 'UCSB DAHR: Brunswick matrix LA1106 (Louis Prima)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000664674' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 625. I Mean You ─────────────────────────────
  {
    id: 'i-mean-you',
    rank: 625,
    title: 'I Mean You',
    year: 1947,
    music: ['Coleman Hawkins', 'Thelonious Monk'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/imeanyou.htm',
    firstRecording: {
      performer: 'Coleman Hawkins and His Orchestra',
      recorded: '1946-12',
      certainty: 'earliest-known',
      note: 'Dated December 1946 by MusicBrainz and a sheet-music listing seen in search results; the exact day was not found. Monk’s own first studio version came later, for Blue Note (a 1948 session; sources disagree on the year).',
    },
    facts: [
      'The tune is credited to both Thelonious Monk and the saxophonist Coleman Hawkins, who recorded it first.',
      'Monk later recorded it himself for Blue Note, and the Art Blakey’s Jazz Messengers with Thelonious Monk album includes a well-known version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/imeanyou.htm' },
      { label: 'MusicBrainz work page', url: 'https://musicbrainz.org/work/b5e13eb6-e03f-3d32-aec2-d4027d68a0fe' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 626. I May Be Wrong (But I Think You’re Wonderful) ─────────────────────────────
  {
    id: 'i-may-be-wrong',
    rank: 626,
    title: 'I May Be Wrong',
    year: 1929,
    music: ['Henry Sullivan'],
    lyrics: ['Harry Ruskin'],
    origin: 'Broadway revue Murray Anderson’s Almanac (1929); introduced by Jimmy Savo.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/imaybewrong.htm',
    firstRecording: {
      performer: 'The High Hatters (Frank Luther, vocal)',
      recorded: '1929-08-23',
      certainty: 'earliest-known',
      note: 'The earliest dated entry in Wikipedia’s list of 1929 recordings (Victor); Al Katz (Columbia, August 30) and Red Nichols (Brunswick, October 24) followed. No source calls it the first.',
    },
    facts: [
      'Director John Murray Anderson reportedly believed songs are best written under pressure and locked composer Henry Sullivan in a room with a piano.',
      'Doris Day’s recording with Harry James featured in the 1950 film Young Man with a Horn.',
      'Ray Charles recorded it in 1971 and Ella Fitzgerald with Joe Pass in 1983.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/imaybewrong.htm' },
      wiki('I_May_Be_Wrong_(But_I_Think_You%27re_Wonderful)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 627. Barbados ─────────────────────────────
  {
    id: 'barbados',
    rank: 627,
    title: 'Barbados',
    year: 1948,
    music: ['Charlie Parker'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/barbados.htm',
    firstRecording: {
      performer: 'Charlie Parker',
      recorded: '1948-09-18',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Parker’s own recording to September 18, 1948, with Miles Davis, John Lewis, Curly Russell and Max Roach. It does not say outright that this was the first.',
    },
    facts: [
      'It is a twelve-bar blues played over a mambo-style rhythm.',
      'The September 1948 session paired Parker with Miles Davis, John Lewis, Curly Russell and Max Roach.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/barbados.htm' },
      wiki('Barbados_(composition)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 628. Killer Joe ─────────────────────────────
  {
    id: 'killer-joe',
    rank: 628,
    title: 'Killer Joe',
    year: 1959,
    music: ['Benny Golson'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/killerjoe.htm',
    firstRecording: {
      performer: 'The Art Farmer–Benny Golson Jazztet',
      recorded: '1960-02',
      certainty: 'earliest-known',
      note: 'Closing track of Meet the Jazztet, recorded February 6, 9 and 10, 1960 (Wikipedia; the track’s own day is not assigned). No earlier recording was found.',
    },
    facts: [
      'It closes the Jazztet’s debut album Meet the Jazztet, recorded in New York in February 1960 for Argo.',
      'A single of “Killer Joe” coupled with “Mox Nix” reportedly sold more than 40,000 copies by August 1960.',
      'Golson felt the track did much to draw attention to the new band; Quincy Jones’s later version is among the best known covers.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/killerjoe.htm' },
      wiki('Meet_the_Jazztet', 'Wikipedia: Meet the Jazztet'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 629. Azure ─────────────────────────────
  {
    id: 'azure',
    rank: 629,
    title: 'Azure',
    year: 1937,
    music: ['Duke Ellington'],
    lyrics: ['Irving Mills'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/azure.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1937',
      certainty: 'earliest-known',
      note: 'Search results pointed to sessions on 1937-04-22 and 1937-05-14 (Master label); the sources were not read in full, so only the year is given.',
    },
    facts: [
      'Wikipedia points to Ellington’s early use of bitonality and polytonality in this piece, with some passages close to atonal.',
      'Ella Fitzgerald recorded it on her 1957 Duke Ellington Songbook and Cecil Taylor on Jazz Advance (1956).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/azure.htm' },
      wiki('Azure_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 630. On a Slow Boat to China ─────────────────────────────
  {
    id: 'on-a-slow-boat-to-china',
    rank: 630,
    title: 'On a Slow Boat to China',
    year: 1948,
    music: ['Frank Loesser'],
    lyrics: ['Frank Loesser'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/onaslowboattochina.htm',
    firstRecording: {
      performer: 'Kay Kyser and His Orchestra (Harry Babbitt and Gloria Wood, vocals)',
      recorded: '1948',
      certainty: 'earliest-known',
      note: 'Wikipedia names Kyser’s Columbia record as the first and gives October 15, 1948 as its chart debut; the session date was not found.',
    },
    facts: [
      'Loesser’s daughter said the title phrase was poker slang for a player who loses steadily; he turned it into a love song.',
      'Several versions charted within weeks in autumn 1948, including Freddy Martin, Art Lund and Benny Goodman.',
      'Rosemary Clooney and Bing Crosby recorded it in 1958, and Emile Ford and the Checkmates had a UK No. 3 hit with it in 1959.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/onaslowboattochina.htm' },
      wiki('On_a_Slow_Boat_to_China'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 631. Some Other Spring ─────────────────────────────
  {
    id: 'some-other-spring',
    rank: 631,
    title: 'Some Other Spring',
    year: 1939,
    music: ['Irene Kitchings'],
    lyrics: ['Arthur Herzog Jr.'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/someotherspring.htm',
    firstRecording: {
      performer: 'Billie Holiday and Her Orchestra',
      recorded: '1939-07-05',
      certainty: 'earliest-known',
      note: 'Sweep: Columbia matrix W24877-A, recorded in New York on July 5, 1939 and issued on Vocalion/OKeh 5021 (DAHR and billieholiday.be, via search results). Teddy Wilson’s version with Holiday followed on September 12, 1939. Irene Kitchings wrote the song for Holiday; no earlier version found.',
    },
    facts: [
      'Irene Kitchings wrote the music and Arthur Herzog Jr. the lyrics.',
      'Karin Krog and Dexter Gordon opened their 1970 album Some Other Spring with it, recorded in Oslo on May 10, 1970.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/someotherspring.htm' },
      wiki('Some_Other_Spring'),
      { label: 'UCSB DAHR: Columbia matrix W24877 (Billie Holiday)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000472265' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 632. Can’t We Be Friends ─────────────────────────────
  {
    id: 'cant-we-be-friends',
    rank: 632,
    title: 'Can’t We Be Friends',
    year: 1929,
    music: ['Kay Swift'],
    lyrics: ['Paul James'],
    origin: 'Broadway revue The Little Show (1929); introduced by Libby Holman.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/cantwebefriends.htm',
    firstRecording: {
      performer: 'Red Nichols and His Five Pennies',
      recorded: '1929-09-06',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Nichols (Brunswick 4510) as the first recording; Libby Holman’s own record is dated only September 1929, so it could be earlier. Not stated as documented.',
    },
    facts: [
      '“Paul James” was a pseudonym of James Warburg, a banker who wrote lyrics on the side; Kay Swift composed the music.',
      'Harry James dubbed the trumpet for Kirk Douglas in the 1950 film Young Man with a Horn, which uses the song.',
      'Frank Sinatra recorded it on February 8, 1955, for In the Wee Small Hours, and Ella Fitzgerald and Louis Armstrong cut it in 1956.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/cantwebefriends.htm' },
      wiki('Can%27t_We_Be_Friends%3F'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 633. Nardis ─────────────────────────────
  {
    id: 'nardis',
    rank: 633,
    title: 'Nardis',
    year: 1959,
    music: ['Miles Davis'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/nardis.htm',
    firstRecording: {
      performer: 'Cannonball Adderley (Bill Evans, piano)',
      recorded: '1958-07',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Bill Evans’s appearance on Adderley’s Portrait of Cannonball, July 1958, as the first recording; only the month was found. JazzStandards.com dates the tune 1959.',
    },
    facts: [
      'Miles Davis is credited as composer, but pianist Richie Beirach has argued that Bill Evans wrote it.',
      'It was written for Cannonball Adderley’s session during Davis’s modal period and uses unusual Phrygian and double-harmonic scales.',
      'Evans played it so often that it became tied to his trios, and some late-1960s performances ran about twenty minutes.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/nardis.htm' },
      wiki('Nardis_(composition)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 634. Please Don’t Talk About Me When I’m Gone ─────────────────────────────
  {
    id: 'please-dont-talk-about-me-when-im-gone',
    rank: 634,
    title: 'Please Don’t Talk About Me When I’m Gone',
    year: 1930,
    music: ['Sam H. Stept'],
    lyrics: ['Sidney Clare'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/pleasedonttalkaboutmewhenimgone.htm',
    firstRecording: {
      performer: 'Ethel Waters',
      recorded: '1931-02-10',
      certainty: 'earliest-known',
      note: 'The only exact date in Wikipedia’s article (Columbia). Gene Austin and Bert Lown also had early-1931 hits but their dates are not given, so one of them could be earlier.',
    },
    facts: [
      'The original publication also credited the singer Bee Palmer as a co-composer.',
      'In the 1939 film The Women, Norma Shearer’s character sings it as a joking farewell, and Michigan J. Frog sings it in the 1955 cartoon One Froggy Evening.',
      'Billie Holiday, Dean Martin and Frank Sinatra all recorded it in the 1950s and early 1960s.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/pleasedonttalkaboutmewhenimgone.htm' },
      wiki('Please_Don%27t_Talk_About_Me_When_I%27m_Gone'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 635. Wonder Why ─────────────────────────────
  {
    id: 'wonder-why',
    rank: 635,
    title: 'Wonder Why',
    year: 1951,
    music: ['Nikolaus Brodszky'],
    lyrics: ['Sammy Cahn'],
    origin: 'MGM film Rich, Young and Pretty (1951), sung by Vic Damone, Jane Powell and the Four Freshmen.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/wonderwhy.htm',
    firstRecording: {
      performer: 'Vic Damone',
      recorded: '1951',
      certainty: 'earliest-known',
      note: 'Earliest dated version in Wikipedia (Mercury, charting in September 1951); session date not found and no source says it was the first.',
    },
    facts: [
      'It was nominated for the Academy Award for Best Song at the 24th Oscars (1952).',
      'Tom Lord’s discography reportedly lists 85 cover versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/wonderwhy.htm' },
      wiki('Wonder_Why_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 636. I’m Thru with Love ─────────────────────────────
  {
    id: 'im-thru-with-love',
    rank: 636,
    title: 'I’m Thru with Love',
    year: 1931,
    music: ['Fud Livingston', 'Matt Malneck'],
    lyrics: ['Gus Kahn'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/imthruwithlove.htm',
    firstRecording: {
      performer: 'Lee Morse and Her Blue Grass Boys',
      recorded: '1931-06-03',
      certainty: 'earliest-known',
      note: 'Date from a SecondHandSongs snippet seen in search results (not opened). Wikipedia names Henry Busse and His Orchestra (Richard Barry, vocal) as the first, in 1931, without a day; the two sources conflict.',
    },
    facts: [
      'Marilyn Monroe sang it in the 1959 film Some Like It Hot.',
      'Sarah Vaughan recorded it in July 1947 and Ella Fitzgerald on March 25, 1959, for Hello, Love.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/imthruwithlove.htm' },
      wiki('I%27m_Thru_with_Love'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 637. Ruby ─────────────────────────────
  {
    id: 'ruby',
    rank: 637,
    title: 'Ruby',
    year: 1953,
    music: ['Heinz Roemheld'],
    lyrics: ['Mitchell Parish'],
    origin: 'Theme of the film Ruby Gentry (1952) starring Jennifer Jones.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/ruby.htm',
    firstRecording: {
      performer: 'Victor Young and His Orchestra',
      recorded: '1953-03-25',
      certainty: 'earliest-known',
      note: 'Sweep: Decca matrix L 7108, recorded in Los Angeles on March 25, 1953 and issued on Decca 28675 (DAHR, via search results). This is the earliest exact date found, but Richard Hayman’s Mercury hit and Les Baxter’s Capitol version, both 1953 and undated, may be earlier; Originals.be even dates a Hayman version to 1952.',
    },
    facts: [
      'It was written as the theme for the 1952 film Ruby Gentry; six versions charted in 1953, led by Richard Hayman (No. 3) and Les Baxter (No. 7).',
      'Ray Charles cut his hit version at Bell Sound Studios in New York on August 23, 1960.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/ruby.htm' },
      wiki('Ruby_(Ruby_Gentry_theme)'),
      { label: 'UCSB DAHR: Decca matrix L 7108 (Victor Young)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000273531' },
      { label: 'Originals.be: Ruby', url: 'https://www.originals.be/en/originals/8522' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 638. Night Train ─────────────────────────────
  {
    id: 'night-train',
    rank: 638,
    title: 'Night Train',
    year: 1952,
    music: ['Jimmy Forrest', 'Oscar Washington', 'Lewis C. Simpkins'],
    lyrics: ['Oscar Washington', 'Lewis C. Simpkins'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/nighttrain.htm',
    firstRecording: {
      performer: 'Jimmy Forrest',
      recorded: '1951-11-27',
      certainty: 'documented',
      note: 'Wikipedia: first recorded by Forrest on November 27, 1951 (United 110, released March 1, 1952). The riff itself traces to a 1940 Johnny Hodges record under another title, “That’s the Blues, Old Man”.',
    },
    facts: [
      'The riff goes back to Ellington-band material: Johnny Hodges recorded it in 1940 as “That’s the Blues, Old Man”, and Ellington reused it in “Happy-Go-Lucky Local”.',
      'Forrest’s 1952 record was the fifth best-selling R&B record of that year.',
      'James Brown’s 1961 version replaced the lyrics with a shouted list of tour cities.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/nighttrain.htm' },
      wiki('Night_Train_(Jimmy_Forrest_composition)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 639. Say It Isn’t So ─────────────────────────────
  {
    id: 'say-it-isnt-so',
    rank: 639,
    title: 'Say It Isn’t So',
    year: 1932,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/sayitisntso.htm',
    firstRecording: {
      performer: 'Rudy Vallée and His Connecticut Yankees',
      recorded: '1932-09-09',
      certainty: 'earliest-known',
      note: 'Columbia session date per a UCSB DAHR snippet seen in search results. George Olsen (Victor) and Ozzie Nelson also recorded it in 1932 without confirmed dates; one unverified mirror dates Nelson to August 30, 1932, which would be earlier.',
    },
    facts: [
      'Berlin wrote it after a run of setbacks and shelved it; his employee Max Winslow took it to Rudy Vallée, whose radio performance made it a hit.',
      'George Olsen’s 1932 recording reached No. 1 according to Wikipedia.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/sayitisntso.htm' },
      wiki('Say_It_Isn%27t_So_(Irving_Berlin_song)'),
      { label: 'UCSB DAHR: Columbia matrix W152295', url: 'https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000041791' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 640. You’re Blasé ─────────────────────────────
  {
    id: 'youre-blase',
    rank: 640,
    title: 'You’re Blase',
    year: 1932,
    music: ['Ord Hamilton'],
    lyrics: ['R. Bruce Sievier'],
    origin: 'London revue Bow Bells (1932); introduced by Binnie Hale.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-6/youreblase.htm',
    firstRecording: {
      performer: 'Eddy Duchin and His Central Park Casino Orchestra',
      recorded: '1932-07-01',
      certainty: 'earliest-known',
      note: 'Sweep: Columbia matrix W152231, take 2, recorded in New York on July 1, 1932 and issued on Columbia 2677-D (DAHR, via search results). This is only the earliest exact date: Binnie Hale (Columbia, London) and Jack Hylton recorded it in 1932, probably earlier, but no dates were found.',
    },
    facts: [
      'Binnie Hale introduced it in John Murray Anderson’s London revue Bow Bells in 1932.',
      'Early dance-band versions came from Jack Hylton (Pat O’Malley, vocal) and Gus Arnheim (Meri Bell, vocal); no exact dates were found.',
      'Stan Getz recorded it as a ballad on The Steamer (1956), and Louis Armstrong on Louis Under the Stars (1958).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-6/youreblase.htm' },
      wiki('You%27re_Blas%C3%A9'),
      { label: 'UCSB DAHR: Columbia matrix W152231 (Eddy Duchin)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000041727' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
