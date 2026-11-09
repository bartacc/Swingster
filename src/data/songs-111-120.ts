// Swingster catalog, tunes #111–#120 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia song/album articles
//   and the UCSB Discography of American Historical Recordings (DAHR).
// - Spotify access is banned for this account, so no track has been matched and every song's recordings
//   list is still empty. The researched candidate versions, with session dates, sources, likely Spotify
//   albums and expected track lengths, are listed under "Pending Spotify match" in
//   research/first-recordings-111-120.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 111. For All We Know ─────────────────────────────
  {
    id: 'for-all-we-know',
    rank: 111,
    title: 'For All We Know',
    year: 1934,
    music: ['J. Fred Coots'],
    lyrics: ['Sam M. Lewis'],
    origin: 'Tin Pan Alley song, introduced on the radio by singer Morton Downey in 1934.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/forallweknow.htm',
    firstRecording: {
      performer: 'Hal Kemp and His Orchestra',
      recorded: '1934-07-10',
      certainty: 'earliest-known',
      note: 'Recorded in Chicago (Columbia matrix W152619, issued on Brunswick 6947), six days before Isham Jones’s version. No source calls it the first recording. JazzStandards.com and CJS credit the vocal to Skinnay Ennis; DAHR lists Bob Allen.',
    },
    facts: [
      'Radio crooner Morton Downey, voted the top male singer on the air in 1932, introduced the song on his own show.',
      'Two versions charted in 1934: Hal Kemp’s sweet band, arranged by John Scott Trotter, reached No. 3, and Isham Jones’s, arranged by Gordon Jenkins, reached No. 16.',
      'After fading from view it came back through the King Cole Trio’s 1949 record, which became one of Cole’s classics.',
      'Paul Desmond made it a personal favourite, first on Dave Brubeck’s 1953 College of the Pacific concert and again with Jim Hall in 1959.',
      'It is a different song from the Oscar-winning “For All We Know” of 1970, which the Carpenters took into the charts.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/forallweknow.htm' },
      cjs('for-all-we-know'),
      { label: 'UCSB DAHR: Columbia matrix W152619 (Hal Kemp)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000250127' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 112. Billie's Bounce ─────────────────────────────
  {
    id: 'billies-bounce',
    rank: 112,
    title: 'Billie’s Bounce',
    year: 1945,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Bebop blues in F written by Charlie Parker for his first session as a leader, for Savoy Records in November 1945.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/billiesbounce.htm',
    firstRecording: {
      performer: 'Charlie Parker’s Re-Boppers (Miles Davis, Dizzy Gillespie, Curley Russell, Max Roach)',
      recorded: '1945-11-26',
      certainty: 'documented',
      note: 'JazzStandards.com calls this Savoy session (WOR Studios, New York) Parker’s premiere of the tune and his original recording; Wikipedia gives the session date. Five takes survive; take 5 was the master, issued on Savoy 573. The piano chair is disputed: Gillespie is usually credited, and Sadik Hakim (then Argonne Thornton) said he did not play on this tune.',
    },
    facts: [
      'The title is not about Billie Holiday: according to Parker biographer Brian Priestley it honours Billie, secretary to Dizzy Gillespie’s agent Billy Shaw.',
      'It comes from Parker’s first record date as a leader, with a teenage Miles Davis on trumpet and Gillespie doubling on piano.',
      'Long-playing records and CDs brought the session’s unused takes to light, and the five surviving versions show Parker inventing a new solo every time.',
      'Both Eddie Jefferson and Jon Hendricks wrote vocalese lyrics for it; Jefferson set words to Parker’s solo as well as the theme.',
      'Priestley notes that the line works over a Latin or funk rhythm section without changing a note of the melody.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/billiesbounce.htm' },
      wiki('Billie%27s_Bounce'),
      wiki('The_Charlie_Parker_Story', 'Wikipedia: The Charlie Parker Story'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 113. Exactly Like You ─────────────────────────────
  {
    id: 'exactly-like-you',
    rank: 113,
    title: 'Exactly Like You',
    year: 1930,
    music: ['Jimmy McHugh'],
    lyrics: ['Dorothy Fields'],
    origin: 'Lew Leslie’s International Revue (opened February 25, 1930, at the Majestic Theatre, New York); introduced by Harry Richman and Gertrude Lawrence.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/exactlylikeyou.htm',
    firstRecording: {
      performer: 'Ruth Etting',
      recorded: '1930-04-30',
      certainty: 'earliest-known',
      note: 'Columbia matrix W150513, New York, issued on Columbia 2199-D. CJS says Harry Richman (Brunswick 4747) recorded it the same day, so the two are tied as the earliest known; neither is called the first. JazzStandards.com and CJS credit Louis Armstrong (May 4, 1930) with the first jazz version.',
    },
    facts: [
      'The International Revue had a starry cast and Busby Berkeley dances, but a weak, overlong script; it closed after 95 performances, leaving this song and “On the Sunny Side of the Street” as its legacy.',
      'Benny Goodman’s August 1936 small-group record was the first time vibraphonist Lionel Hampton sang on a record, and its success set the tune on the way to becoming a standard.',
      'Alec Wilder pointed out its unusually wide range for a pop song, an octave and a fifth, and the lack of a natural place to breathe around the bridge.',
      'Armstrong, Jimmy Rushing with Count Basie, and Hampton all sang the opening phrase on a single note instead of the written falling fourths.',
      'In 1937 Count Basie’s band recorded it on its second Decca session, and the Quintette du Hot Club de France cut a classic version in Paris.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/exactlylikeyou.htm' },
      cjs('exactly-like-you'),
      { label: 'UCSB DAHR: Columbia matrix W150513 (Ruth Etting)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000040059' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 114. It Might As Well Be Spring ─────────────────────────────
  {
    id: 'it-might-as-well-be-spring',
    rank: 114,
    title: 'It Might As Well Be Spring',
    year: 1945,
    music: ['Richard Rodgers'],
    lyrics: ['Oscar Hammerstein II'],
    origin: '20th Century Fox film State Fair (US premiere August 29, 1945); sung on screen by Jeanne Crain, dubbed by Louanne Hogan. Won the Academy Award for Best Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/itmightaswellbespring.htm',
    firstRecording: {
      performer: 'Dick Haymes',
      recorded: '1945-07-02',
      certainty: 'earliest-known',
      note: 'Decca matrix L 3879, Los Angeles, issued on Decca 18706 (flip side “That’s for Me”), about two months before the film opened. Wikipedia calls it the first hit recording, not the first recording. JazzStandards.com’s chart line pairs Haymes with Paul Whiteman’s orchestra; CJS names Victor Young’s, and DAHR names no orchestra for this side.',
    },
    facts: [
      'State Fair was the only film score Rodgers and Hammerstein wrote directly for the screen; their other films were adaptations of stage shows.',
      'Rodgers wrote it at a bright tempo, but the studio’s musical director wanted a slow ballad, and the slow version won out.',
      'Hammerstein wrote the words first; Rodgers set the restless opening lines to a jumpy melody and ended a phrase on an unsettled F natural to mirror the girl’s confusion.',
      'Its title came from Hammerstein’s worry that state fairs happen in late summer, not spring; his grumble that it might as well be spring became the hook.',
      'It spent 14 weeks on radio’s Your Hit Parade, three of them at No. 1.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/itmightaswellbespring.htm' },
      cjs('it-might-as-well-be-spring'),
      wiki('It_Might_as_Well_Be_Spring'),
      { label: 'UCSB DAHR: Decca matrix L 3879 (Dick Haymes)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270302' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 115. Nature Boy ─────────────────────────────
  {
    id: 'nature-boy',
    rank: 115,
    title: 'Nature Boy',
    year: 1948,
    music: ['Eden Ahbez'],
    lyrics: ['Eden Ahbez'],
    origin: 'Independent song by the Los Angeles drifter eden ahbez, who left the manuscript backstage for Nat “King” Cole in 1947.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/natureboy.htm',
    firstRecording: {
      performer: 'Nat “King” Cole with Frank De Vol’s orchestra',
      recorded: '1947-08-22',
      certainty: 'documented',
      note: 'Wikipedia says the song was first recorded by Cole, at Capitol Studios in Hollywood; CJS gives the same date. Capitol held it back and released it on March 29, 1948 (Capitol 15054), when it went to No. 1.',
    },
    facts: [
      'Its writer, born Alexander Aberle in Brooklyn in 1908, wore a robe and sandals, ate no meat and asked that his name be spelled in lower case, a hippie two decades early.',
      'Capitol’s executives did not know what to make of Cole’s record and sat on it until his live performances proved the song’s appeal.',
      'The melody was claimed by Yiddish composer Herman Yablokoff as his “Shvayg mayn harts”; the case was settled out of court.',
      'Frank Sinatra, Sarah Vaughan and Dick Haymes all had hits with it in 1948.',
      'Danish violinist Svend Asmussen recorded it in 1948, and Stéphane Grappelli’s 1949 Rome version with Django Reinhardt came from their last session together.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/natureboy.htm' },
      cjs('nature-boy'),
      wiki('Nature_Boy'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 116. I Remember You ─────────────────────────────
  {
    id: 'i-remember-you',
    rank: 116,
    title: 'I Remember You',
    year: 1942,
    music: ['Victor Schertzinger'],
    lyrics: ['Johnny Mercer'],
    origin: 'Paramount film The Fleet’s In (released January 1942), featuring Dorothy Lamour, William Holden and Jimmy Dorsey’s orchestra with Bob Eberly and Helen O’Connell.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/irememberyou.htm',
    firstRecording: {
      performer: 'Jimmy Dorsey and His Orchestra (Bob Eberly, vocal)',
      recorded: '1941-12-10',
      certainty: 'documented',
      note: 'Wikipedia says the song was “originally recorded by Jimmy Dorsey in 1941”; CJS, DAHR (Decca matrix 70024, issued on Decca 4132) and the NYPL catalogue give December 10, 1941, New York, before the film opened.',
    },
    facts: [
      'The Fleet’s In was the last film directed by Victor Schertzinger, who also composed its songs; he and Mercer also wrote “Tangerine” for it.',
      'Mercer said he wrote the lyric in under half an hour, but later admitted to a friend that his infatuation with Judy Garland inspired it.',
      'His widow Ginger, knowing the song’s origin, was furious when someone proposed its words as his epitaph; ironically her own memorial programme later carried the title as a caption.',
      'Charlie Parker’s July 1953 Verve quartet date produced a celebrated instrumental version, and many alto saxophonists followed his lead.',
      'Frank Ifield’s 1962 yodelling version went to No. 5 in the US and was a big British hit.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/irememberyou.htm' },
      cjs('i-remember-you'),
      wiki('I_Remember_You_(1941_song)'),
      { label: 'UCSB DAHR: Decca 4132 (Jimmy Dorsey)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/313082' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 117. Goodbye ─────────────────────────────
  {
    id: 'goodbye',
    rank: 117,
    title: 'Goodbye',
    year: 1935,
    music: ['Gordon Jenkins'],
    lyrics: ['Gordon Jenkins'],
    origin: 'Written by Gordon Jenkins in 1934 and given to Benny Goodman, who used it as the closing theme of the NBC radio show Let’s Dance from December 1934.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/goodbye.htm',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra',
      recorded: '1935-09-27',
      certainty: 'earliest-known',
      note: 'Victor matrix PBS-97016, recorded in Hollywood and issued on Victor 25215 in January 1936 (DAHR). JazzStandards.com dates Goodman’s Victor record to September 1935 but does not call it the first. The first vocal recording, per JazzStandards.com, was Andy Kirk’s (Decca matrix 64782, December 6, 1938).',
    },
    facts: [
      'Goodman asked Jenkins for a closing theme for Let’s Dance; Jenkins played a few bars of this unpublished piece and Goodman took it on the spot.',
      'Goodman ended his performances with it for the rest of his career, always as an instrumental, and did not record a vocal version until 1955, with Rosemary Clooney.',
      'Accounts tie the song to a personal tragedy in Jenkins’s life, a woman who died in childbirth along with the baby, though sources disagree on whether she was his first wife.',
      'Jenkins, who later arranged and conducted for Frank Sinatra, called himself so sentimental that he cried at weather reports.',
      'Gene Ammons’s 1974 version was the last track he ever recorded.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/goodbye.htm' },
      { label: 'UCSB DAHR: Victor matrix PBS-97016 (Benny Goodman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200022349' },
      { label: 'UCSB DAHR: Decca matrix 64782 (Andy Kirk)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000292895' },
      wiki('Goodbye_(Gene_Ammons_album)', 'Wikipedia: Goodbye (Gene Ammons album)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 118. Lover ─────────────────────────────
  {
    id: 'lover',
    rank: 118,
    title: 'Lover',
    year: 1932,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Paramount film Love Me Tonight (US premiere August 13, 1932), sung by Jeanette MacDonald.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/lover.htm',
    firstRecording: {
      performer: 'Greta Keller',
      recorded: '1933-03-22',
      certainty: 'earliest-known',
      note: 'The earliest dated recording in CJS’s list; Guy Lombardo (March 24, 1933) and Paul Whiteman with Jack Fulton (April 4, 1933) followed. No source names a first recording, and no 1932 recording was found.',
    },
    facts: [
      'In the film Jeanette MacDonald, as a lonely princess, sings it while driving a horse-drawn cart, and some of the lines are aimed at her frisky horse; Rodgers said it was treated as a joke and never reprised.',
      'Despite that, Paul Whiteman’s 1933 record reached No. 3, and Peggy Lee’s driving, Latin-flavoured 1952 version with eight percussionists reached No. 3 again.',
      'Rodgers is said to have bemoaned what Lee did to his little waltz, yet he later cited it as proof that new interpretations keep a song alive.',
      'Alec Wilder found it little more than a chain of chromatic steps held together by a clever chord progression.',
      'Gene Krupa’s 1945 big-band record turned the waltz into a flag-waver, and it has been a fast showcase for beboppers ever since.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/lover.htm' },
      cjs('lover'),
      wiki('Lover_(Rodgers_and_Hart_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 119. I Love You ─────────────────────────────
  {
    id: 'i-love-you',
    rank: 119,
    title: 'I Love You',
    year: 1944,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Mexican Hayride (1944); introduced by Wilbur Evans.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/iloveyou.htm',
    firstRecording: {
      performer: 'Bing Crosby with John Scott Trotter’s orchestra',
      recorded: '1944-02-11',
      certainty: 'earliest-known',
      note: 'Decca matrix L 3314, issued on Decca 18595; Wikipedia and DAHR give the date. The original-cast recording with Wilbur Evans was made later in 1944. No source calls Crosby’s the first recording.',
    },
    facts: [
      'Porter wrote it on a bet: actor Monty Woolley wagered that not even Porter could make a hit of a song repeating the banal phrase “I love you” over and over.',
      'It was the only song from Mexican Hayride to become popular; the show itself, though panned by some critics, ran for 481 performances.',
      'Bing Crosby’s record spent five weeks at No. 1, and the song topped Your Hit Parade three times.',
      'It became a jazz vehicle in the 1950s; JazzStandards.com credits John Coltrane’s 1957 piano-less trio version above all with making it a standard.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/iloveyou.htm' },
      wiki('I_Love_You_(Cole_Porter_song)'),
      { label: 'UCSB DAHR: Decca 18595 (Bing Crosby)', url: 'https://adpprod2.library.ucsb.edu/index.php/objects/refer/317752' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 120. Speak Low ─────────────────────────────
  {
    id: 'speak-low',
    rank: 120,
    title: 'Speak Low',
    year: 1943,
    music: ['Kurt Weill'],
    lyrics: ['Ogden Nash'],
    origin: 'Broadway musical One Touch of Venus (opened October 7, 1943); introduced by Mary Martin and Kenny Baker.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/speaklow.htm',
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians (Billy Leach, vocal)',
      recorded: '1943-10-15',
      certainty: 'earliest-known',
      note: 'Decca matrix 71449, New York, issued on Decca 18573 (DAHR); it became the 1944 hit. The Decca original-cast session with Mary Martin and Kenny Baker followed on November 7, 1943 (matrix 71493). No source calls Lombardo’s the first recording.',
    },
    facts: [
      'In One Touch of Venus Mary Martin played a statue of Venus that comes to life when a barber slips an engagement ring on her finger; she sings this song to seduce him.',
      'The book by S. J. Perelman and Ogden Nash was based on F. Anstey’s 1885 novella The Tinted Venus, and the show ran for 567 performances.',
      'In the 1948 film version Ava Gardner’s singing was dubbed by Eileen Wilson, and Dick Haymes also sang it.',
      'JazzStandards.com credits Laurindo Almeida and Bud Shank’s quartet, which recorded it in 1953–54, with bringing a Brazilian rhythm to American jazz years before Stan Getz’s bossa nova records.',
      'Of Weill’s standards, only “September Song” has been recorded more often.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/speaklow.htm' },
      wiki('Speak_Low'),
      { label: 'UCSB DAHR: Decca matrix 71449 (Guy Lombardo)', url: 'https://adpprod2.library.ucsb.edu/index.php/matrix/refer/2000299666' },
      { label: 'UCSB DAHR: Decca matrix 71493 (Mary Martin, Kenny Baker)', url: 'https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000299710' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
