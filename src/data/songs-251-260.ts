// Swingster catalog, tunes #251–#260 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come from the dated recording
//   lists on ClassicJazzStandards.com (CJS, only "Dancing in the Dark" has a page in this batch),
//   Wikipedia song/album articles, the UCSB Discography of American Historical Recordings (DAHR) and
//   the JazzStandards.com pages.
// - Spotify matching is not done yet (the account is banned), so every song's recordings list is empty.
//   The researched candidate versions, with session dates, sources and likely albums, are listed under
//   "Pending Spotify match" in research/first-recordings-251-260.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 251. Lullaby of the Leaves ─────────────────────────────
  {
    id: 'lullaby-of-the-leaves',
    rank: 251,
    title: 'Lullaby of the Leaves',
    year: 1932,
    music: ['Bernice Petkere'],
    lyrics: ['Joe Young'],
    origin: 'Featured in the 1932 Broadway revue Chamberlain Brown’s Scrap Book (sung by Ina Hayward); introduced on radio by Freddie Berrens and his orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/lullabyoftheleaves.htm',
    firstRecording: {
      performer: 'Carl Snyder Orchestra',
      recorded: '1932-06-14',
      certainty: 'earliest-known',
      note: 'Earliest session dated in DAHR (Victor matrix BSHQ-73001, June 14, 1932). A collector site lists a Roy Fox band session in London on June 10, 1932, which would be a few days earlier, but it is not a DAHR-verified date. The song was introduced on radio and recorded early by Ben Selvin and Connee Boswell, and George Olsen had the big hit; no source gives dates for those. No source calls any version the first recording.',
    },
    facts: [
      'The Broadway revue it came from lasted only ten performances, yet the song outlived it easily.',
      'Freddie Berrens and his orchestra gave it its first radio airing, and dance-band records by Ben Selvin and Connee Boswell followed quickly.',
      'George Olsen’s 1932 record spent ten weeks on the charts, two of them at number one.',
      'Theorist Allen Forte noted that the song is not complex in form or harmony; its appeal comes from the contours of the melody and its small motives.',
      'Jazz musicians took to it: Mary Lou Williams recorded it in 1944, and the Gerry Mulligan Quartet with Chet Baker made a famous version in 1952.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/lullabyoftheleaves.htm' },
      wiki('Lullaby_of_the_Leaves'),
      { label: 'UCSB DAHR: Victor matrix BSHQ-73001', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000249870' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 252. Invitation ─────────────────────────────
  {
    id: 'invitation',
    rank: 252,
    title: 'Invitation',
    year: 1952,
    music: ['Bronislau Kaper'],
    lyrics: ['Paul Francis Webster'],
    origin: 'Kaper wrote the theme for the 1950 film A Life of Her Own; it was reused as the main theme of the 1952 film Invitation, for which Webster wrote the lyric.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/invitation.htm',
    firstRecording: {
      performer: 'Les Brown and His Orchestra (Jo Ann Greer, vocal)',
      recorded: '1953',
      certainty: 'earliest-known',
      note: 'The earliest dated recording in Wikipedia’s list (Coral 61047, recorded in Hollywood); only the year is given, session date not found. The film score itself dates from 1950. No source calls this the first recording.',
    },
    facts: [
      'Kaper’s melody was written for the 1950 film A Life of Her Own, which flopped; the score was so well liked that it was reused for a 1952 picture called Invitation, and Paul Francis Webster then added words.',
      'That is why the song is dated 1952 even though the music is from 1950.',
      'Webster also wrote lyrics for Duke Ellington (“I Got It Bad”) and won Oscars for songs such as “Secret Love.”',
      'Kaper also composed “On Green Dolphin Street” and “All God’s Chillun Got Rhythm.”',
      'The song never charted, but John Coltrane’s 1958 recording is largely responsible for its place in the jazz repertoire.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/invitation.htm' },
      wiki('Invitation_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 253. Don't Explain ─────────────────────────────
  {
    id: 'dont-explain',
    rank: 253,
    title: 'Don’t Explain',
    year: 1944,
    music: ['Billie Holiday'],
    lyrics: ['Arthur Herzog Jr.'],
    origin: 'Written by Billie Holiday with Arthur Herzog Jr. and first recorded by Holiday for Decca with a string arrangement by Toots Camarata.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/dontexplain.htm',
    firstRecording: {
      performer: 'Billie Holiday (with Toots Camarata and his orchestra)',
      recorded: '1944-11-08',
      certainty: 'earliest-known',
      note: 'Decca session in New York on November 8, 1944 (JazzStandards.com and Wikipedia agree); two takes were made. Holiday was the co-writer and no earlier recording was found, but no source says in so many words that this was the first. She recorded it again on August 14, 1945, with the Bob Haggart orchestra. The song was issued in 1946.',
    },
    facts: [
      'The lyric is said to come from a night when Holiday’s husband Jimmy Monroe came home with lipstick on his collar and she refused to let him explain.',
      'She is reported to have kept hearing the phrase “don’t explain” in her head, and finished the song with Arthur Herzog Jr., her partner on “God Bless the Child.”',
      'Contrary to some accounts, she did not record it for Decca in 1939: she only signed with Decca in August 1944.',
      'The first Decca string sessions made Holiday nervous, since few jazz singers had recorded with strings; the Decca musical director Toots Camarata arranged this one.',
      'She revisited it at her 1956 Carnegie Hall concert, and it became one of her signature songs.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/dontexplain.htm' },
      wiki('Don%27t_Explain_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 254. Giant Steps ─────────────────────────────
  {
    id: 'giant-steps',
    rank: 254,
    title: 'Giant Steps',
    year: 1959,
    music: ['John Coltrane'],
    lyrics: [],
    origin: 'Coltrane composition and title track of his first album as leader for Atlantic Records (recorded 1959, released early 1960).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/giantsteps.htm',
    firstRecording: {
      performer: 'John Coltrane (with Cedar Walton, Paul Chambers, Lex Humphries)',
      recorded: '1959-03-26',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the shelved first attempt (Cedar Walton on piano, Lex Humphries on drums) to March 26, 1959; JazzStandards.com says only “April 1959.” Coltrane was unhappy with it and it stayed unreleased for years. The version everyone knows, with Tommy Flanagan and Art Taylor, was recorded at Atlantic Studios on May 5, 1959 (Wikipedia). Coltrane wrote the tune, and these are the earliest sessions found.',
    },
    facts: [
      'It was Coltrane’s first album as a leader for Atlantic, though not his first as a leader overall; that was a Prestige release years earlier.',
      'Its sixteen bars start with root movements in thirds and then run through ii–V–I progressions, which made it a test piece for generations of improvisers.',
      'It came only weeks after Coltrane played on Miles Davis’s Kind of Blue; Davis simplified harmony while Coltrane packed it more densely.',
      'Pianist McCoy Tyner has said Coltrane worked out the piece while living in Philadelphia between his two stints with Davis.',
      'Woody Herman’s 1973 album of the same name was the first big-band treatment and won a Grammy.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/giantsteps.htm' },
      wiki('Giant_Steps_(composition)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 255. It's the Talk of the Town ─────────────────────────────
  {
    id: 'its-the-talk-of-the-town',
    rank: 255,
    title: 'It’s the Talk of the Town',
    year: 1933,
    music: ['Jerry Livingston'],
    lyrics: ['Marty Symes', 'Al J. Neiburg'],
    origin: 'Tin Pan Alley song of 1933 by Livingston, Symes and Neiburg; popularized that year by Glen Gray and the Casa Loma Orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/itsthetalkofthetown.htm',
    firstRecording: {
      performer: 'Glen Gray and the Casa Loma Orchestra (Kenny Sargent, vocal)',
      recorded: '1933',
      certainty: 'earliest-known',
      note: 'Casa Loma’s Brunswick record (released September 1933 per a 78rpm listing) was the biggest 1933 hit and is described as the first to record and popularize the song, but its session date was not found and no source we read says outright that it was first. Fletcher Henderson’s Columbia version (matrix W265136, with Coleman Hawkins) and records by Connee Boswell and Annette Hanshaw are also from 1933; their session dates were not found either (DAHR page returned 403).',
    },
    facts: [
      'Livingston, Symes and Neiburg wrote two hits in 1933: this one and “Under a Blanket of Blue,” both popularized by Glen Gray’s band.',
      'Neiburg had written the lyric of “I’m Confessin’ That I Love You” three years earlier.',
      'The lyric describes the heartbreak and gossip after a couple’s wedding invitations have gone out and the romance has fallen apart, ending with a plea to make up.',
      'Songwriter Alec Wilder was not very fond of the melody, but admired the effective augmented chord where the tune falls onto the minor third.',
      'Casa Loma’s record reached number six in 1933, Fletcher Henderson’s with Coleman Hawkins reached number 20, and Casa Loma charted again with a 1942 remake.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/itsthetalkofthetown.htm' },
      wiki('It%27s_the_Talk_of_the_Town'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 256. Flying Home ─────────────────────────────
  {
    id: 'flying-home',
    rank: 256,
    title: 'Flying Home',
    year: 1940,
    music: ['Benny Goodman', 'Lionel Hampton'],
    lyrics: ['Sid Robin'],
    origin: 'Instrumental that grew out of Lionel Hampton’s time with the Benny Goodman Sextet; first recorded by that sextet in 1939, then made a hit by Hampton’s own band in 1942.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/flyinghome.htm',
    firstRecording: {
      performer: 'Benny Goodman Sextet (Charlie Christian, Lionel Hampton)',
      recorded: '1939-10',
      certainty: 'documented',
      note: 'JazzStandards.com states that the first recording was made in October 1939 by the Benny Goodman Sextet (Rose Room was the other side, per Hampton’s memoir). Discography listings point to October 2, 1939, but Wikipedia gives November 6, 1939, so only the month is kept here and the sources disagree.',
    },
    facts: [
      'Hampton said he began humming the tune on his first airplane trip, flying with Goodman’s band from Los Angeles to a date in Atlantic City.',
      'The 1939 Goodman Sextet record is an early use of electric instruments in jazz: Charlie Christian on electric guitar, Hampton on a motorized vibraphone.',
      'Hampton’s own band had a hit with a new arrangement, credited to pianist Milt Buckner, in 1942; Illinois Jacquet’s tenor solo became a model for later honking R&B and rock-and-roll saxophonists.',
      'Hampton remembered a fifteen-minute “Flying Home” showdown with Count Basie’s band in 1942, and in 1964 he cashed his thousandth royalty check for the tune.',
      'Ella Fitzgerald’s all-scat version of 1945 helped confirm her standing among the modernists.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/flyinghome.htm' },
      wiki('Flying_Home'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 257. Dancing in the Dark ─────────────────────────────
  {
    id: 'dancing-in-the-dark',
    rank: 257,
    title: 'Dancing in the Dark',
    year: 1931,
    music: ['Arthur Schwartz'],
    lyrics: ['Howard Dietz'],
    origin: 'Broadway revue The Band Wagon (1931), where John Barker sang it while Tilly Losch danced; also sung by Fred Astaire in the 1953 film version.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/dancinginthedark.htm',
    firstRecording: {
      performer: 'Fred Waring’s Pennsylvanians (Three Waring Girls, vocal)',
      recorded: '1931-05-18',
      certainty: 'earliest-known',
      note: 'The earliest session in the CJS dated list (1931.05.18); the other 1931 hit versions (Ben Selvin, June 1; Jacques Renard, June 3; Bing Crosby, August 19) follow. CJS does not call it the first recording and it does not give label details.',
    },
    facts: [
      'The song was added to The Band Wagon when the show was already in rehearsal: Schwartz felt a slow, somewhat mystical number was needed, and wrote it in a single day.',
      'Dietz’s lyric uses repeated, “revolving” phrases to match the show’s revolving stage, with hardly any rhymes and a twist at the end where he slips into a colloquial “face the music.”',
      'Alec Wilder called it a very strong song and noted that it feels rangy while spanning little more than an octave.',
      'Four dance-band versions charted in 1931, and Artie Shaw’s 1941 recording with Billy Butterfield on trumpet was a hit again.',
      'Bruce Springsteen’s “Dancing in the Dark” is a different song.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/dancinginthedark.htm' },
      cjs('dancing-in-the-dark'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 258. I'm Confessin' That I Love You ─────────────────────────────
  {
    id: 'im-confessin-that-i-love-you',
    rank: 258,
    title: 'I’m Confessin’ That I Love You',
    year: 1930,
    music: ['Ellis Reynolds', 'Doc Daugherty'],
    lyrics: ['Al J. Neiburg'],
    origin: 'Tin Pan Alley song of 1930 (also known as “Confessin’”); popularized by Louis Armstrong, Guy Lombardo and Rudy Vallée.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/imconfessinthatiloveyou.htm',
    firstRecording: {
      performer: 'Rudy Vallée and His Connecticut Yankees',
      recorded: '1930-07',
      certainty: 'earliest-known',
      note: 'The earliest dated version found: a discography snippet seen in a web search gave July 14, 1930 (Vallée) and July 22, 1930 (Guy Lombardo); only the month is kept because the discography page itself was not read. Louis Armstrong’s session was on August 19, 1930 (Dippermouth blog; OKeh 41448). Chester Gaylord and Seger Ellis also recorded it in 1930, undated. No source calls any version the first recording.',
    },
    facts: [
      'The song is also known as “Confessin’,” “I’m Confessin’” and “Confessin’ (That I Love You).”',
      'Doc Daugherty led a band and owned the Club Hangover in San Francisco; Ellis Reynolds was a pianist in a Philadelphia and New York band.',
      'Al Neiburg, the lyricist, also wrote “It’s the Talk of the Town” and “Under a Blanket of Blue.”',
      'Guy Lombardo’s 1930 version reached number two and Rudy Vallée’s number four, while Louis Armstrong’s popularized it in jazz circles without making the top twenty.',
      'Lester Young recorded it several times, starting with a 1940s Aladdin version, and Les Paul and Mary Ford had a multi-tracked hit in 1952.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/imconfessinthatiloveyou.htm' },
      wiki('Confessin%27'),
      { label: 'Dippermouth blog: 80 Years of “Confessin’”', url: 'https://dippermouth.blogspot.com/2010/08/80-years-of-confessin-part-1-original.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 259. Tiger Rag ─────────────────────────────
  {
    id: 'tiger-rag',
    rank: 259,
    title: 'Tiger Rag',
    year: 1917,
    music: ['Original Dixieland Jass Band'],
    lyrics: ['Harry DaCosta'],
    origin: 'New Orleans dance tune credited to the members of the Original Dixieland Jass Band, who recorded and copyrighted it in 1917.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/tigerrag.htm',
    firstRecording: {
      performer: 'Original Dixieland Jass Band',
      recorded: '1917-08-17',
      certainty: 'documented',
      note: 'JazzStandards.com says the ODJB first recorded and copyrighted it in 1917, with a second, hit version recorded on March 25, 1918 (Victor). Wikipedia dates the first session to August 17, 1917 (Aeolian-Vocalion, a vertical-cut format few machines could play).',
    },
    facts: [
      'Credit is disputed: the ODJB members are the usual composers, but other New Orleans musicians said the tune had circulated for years under other names, and Jelly Roll Morton claimed he built it from a French quadrille.',
      'The band’s first record sold poorly; the second, made in March 1918, was a huge hit and spent two weeks at number one.',
      'It was recorded hundreds of times in the following 10–15 years, by Bix Beiderbecke with the Wolverines, the Mills Brothers (a 1931 number-one hit and their first), Louis Armstrong, Art Tatum and the big bands.',
      'Louis Armstrong used one of its strains as the basis of his “Hotter Than That.”',
      'The 1918 recording was added to the Library of Congress’s National Recording Registry, and the “Hold that tiger” refrain made it a college sports fight song, notably at Clemson.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/tigerrag.htm' },
      wiki('Tiger_Rag'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 260. Crazy Rhythm ─────────────────────────────
  {
    id: 'crazy-rhythm',
    rank: 260,
    title: 'Crazy Rhythm',
    year: 1928,
    music: ['Roger Wolfe Kahn', 'Joseph Meyer'],
    lyrics: ['Irving Caesar'],
    origin: 'Broadway musical Here’s Howe (opened May 1, 1928, 71 performances); recorded just before the opening by Roger Wolfe Kahn’s orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/crazyrhythm.htm',
    firstRecording: {
      performer: 'Roger Wolfe Kahn and His Orchestra (Franklyn Baur, vocal)',
      recorded: '1928-04-12',
      certainty: 'earliest-known',
      note: 'JazzStandards.com dates the Kahn orchestra record to April 12, 1928, before the show opened on May 1; Wikipedia gives April 1928 (Victor, New York). It charted for four weeks, peaking at number ten. No source calls it the first recording.',
    },
    facts: [
      'Co-composer Roger Wolfe Kahn was a prodigy said to play 18 instruments, and at 17 he was leading an orchestra his wealthy father had bought for him.',
      'Kahn’s orchestra recorded the song on April 12, 1928, before the show Here’s Howe opened; Ben Bernie’s vocal version also helped popularize it.',
      'The Broadway verse hints at the coming crash (“I play while your city burns down”), but records leave it out because of 78 rpm time limits.',
      'It gave its name to bands, clubs and the 1997 autobiography of Leonard Garment.',
      'A landmark jazz version was recorded in Paris by Coleman Hawkins, Benny Carter and Django Reinhardt, and Hawkins and Carter revisited it in 1961 on Further Definitions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/crazyrhythm.htm' },
      wiki('Crazy_Rhythm'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
