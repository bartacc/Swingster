// Swingster catalog, tunes #231–#240 of https://www.jazzstandards.com/compositions-2/
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come from Wikipedia song/album
//   articles and the UCSB Discography of American Historical Recordings (DAHR), cross-checked against the
//   JazzStandards.com text. ClassicJazzStandards.com has no page for any tune in this batch.
// - Spotify matching is not done yet (the account's API access is banned), so every song's recordings list
//   is empty. The researched candidate versions, with session dates, sources and expected track lengths,
//   are listed under "Pending Spotify match" in research/first-recordings-231-240.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 231. Just Squeeze Me (But Don't Tease Me) ─────────────────────────────
  {
    id: 'just-squeeze-me-but-dont-tease-me',
    rank: 231,
    title: 'Just Squeeze Me (But Don’t Tease Me)',
    year: 1941,
    music: ['Duke Ellington'],
    lyrics: ['Lee Gaines'],
    origin: 'Grew out of the instrumental “Subtle Slough”, which Ellington played in the 1941 Los Angeles revue Jump for Joy; Lee Gaines added the lyric later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/justsqueezeme.htm',
    firstRecording: {
      performer: 'Duke Ellington small group, credited to Rex Stewart and His Orchestra (as the instrumental “Subtle Slough”)',
      recorded: '1941-07-03',
      certainty: 'earliest-known',
      note: 'The tune was first recorded without words as “Subtle Slough” (Victor matrix PBS-061343, Hollywood; DAHR calls it an Ellington unit credited to Rex Stewart). The earliest recording under the song’s own title that we found is the Ellington band’s of July 9, 1946, per JazzStandards.com and DAHR (Victor D6VB-2096). The Paul Weston/Matt Dennis hit was recorded around July 1946 (exact day not found). The 1941 date comes from a DAHR search snippet and is worth re-checking. No source calls any of these the first recording.',
    },
    facts: [
      'The tune comes from Jump for Joy, a 1941 Los Angeles revue Ellington helped create with about fifteen Hollywood writers, meant to sweep away Jim Crow and Uncle Tom stereotypes.',
      'The show opened July 10, 1941, with Dorothy Dandridge, Ivie Anderson, Herb Jeffries and Joe Turner, but closed after 12 weeks and 101 performances.',
      'It began as the Ellington band’s instrumental “Subtle Slough”; Lee Gaines, bass singer of the Delta Rhythm Boys, supplied the words that turned it into “Just Squeeze Me”.',
      'The Ellington band recorded it on July 9, 1946, but the hit was Paul Weston’s record with Matt Dennis, which reached No. 21 on the charts in 1946–47; the Four Aces took it to No. 20 in 1952.',
      'It was heard again in the Broadway revue Sophisticated Ladies (1981), which ran 767 performances.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/justsqueezeme.htm' },
      wiki('Just_Squeeze_Me_(But_Please_Don%27t_Tease_Me)'),
      { label: 'UCSB DAHR: Subtle Slough (Victor PBS-061343)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200049156' },
      { label: 'UCSB DAHR: Victor matrix D6VB-2096 (1946)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300007206' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 232. What Is There to Say ─────────────────────────────
  {
    id: 'what-is-there-to-say',
    rank: 232,
    title: 'What Is There to Say',
    year: 1933,
    music: ['Vernon Duke'],
    lyrics: ['Yip Harburg'],
    origin: 'Broadway revue Ziegfeld Follies of 1934 (opened January 4, 1934, at the Winter Garden); introduced by Jane Froman and Everett Marshall as bride and groom.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/whatistheretosay.htm',
    firstRecording: {
      performer: 'The Connecticut Yankees (Rudy Vallée)',
      recorded: '1933-11-24',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-78590, per a DAHR search snippet; it predates the show’s January 1934 opening. We found no source that calls it the first recording, and an Emil Coleman record (Columbia) is also dated 1933 in one discography without a day. The 1934 cast recording mentioned by JazzStandards.com is undated.',
    },
    facts: [
      'The 1934 Ziegfeld Follies was the first Follies after Florenz Ziegfeld’s death; the Shuberts bought the name and the show ran 182 performances.',
      'Shubert cut songs, added others and had five composers on the bill, a mess that helped end the partnership of Duke and Harburg, though it still produced this song and “I Like the Likes of You”.',
      'Alec Wilder praised it as a model of theater songwriting in which every note counts; its second phrase has four sets of triplets.',
      'Harburg’s lyric is remembered for rhyming “deadlock” with “wedlock”.',
      'Gerry Mulligan’s 1958–59 album What Is There to Say? made it a jazz favorite, and Ella Fitzgerald, Chris Connor, Mel Tormé and Nat King Cole all sang it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/whatistheretosay.htm' },
      wiki('What_Is_There_to_Say%3F_(album)', 'Wikipedia: Gerry Mulligan album'),
      { label: 'UCSB DAHR: Vernon Duke', url: 'https://adp.library.ucsb.edu/names/102913' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 233. Cottontail ─────────────────────────────
  {
    id: 'cottontail',
    rank: 233,
    title: 'Cottontail',
    year: 1940,
    music: ['Duke Ellington'],
    lyrics: ['Jon Hendricks'],
    origin: 'Instrumental written for the 1940 Ellington orchestra, a feature for tenor saxophonist Ben Webster; Jon Hendricks later wrote a full lyric.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/cottontail.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1940-05-04',
      certainty: 'earliest-known',
      note: 'Victor session in Chicago with Ben Webster and Jimmy Blanton. JazzStandards.com, Wikipedia’s text and DAHR give May 4, 1940; the Wikipedia recordings list shows May 2, so we use May 4. The sources say it was the band’s first recording of the piece but none states that no earlier recording exists.',
    },
    facts: [
      'Ellington wrote it after the band’s 1939–40 European tour, and it was recorded in May 1940 by the band with Jimmy Blanton on bass and Ben Webster on tenor.',
      'Webster’s solo and the saxophone-section chorus he arranged became so famous that audiences wanted the solo repeated note for note.',
      'It is built on the chord changes of Gershwin’s “I Got Rhythm”, which led Gunther Schuller to say it foretold where jazz was heading and John Edward Hasse to call it a window on the future.',
      'Jon Hendricks wrote a lyric retelling the Beatrix Potter rabbit story, recorded by Lambert, Hendricks & Ross in 1960.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/cottontail.htm' },
      wiki('Cotton_Tail'),
      { label: 'UCSB DAHR: recordings made May 4, 1940', url: 'https://adp.library.ucsb.edu/index.php/date/browse/1940-05-04' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 234. Ill Wind ─────────────────────────────
  {
    id: 'ill-wind',
    rank: 234,
    title: 'Ill Wind',
    year: 1934,
    music: ['Harold Arlen'],
    lyrics: ['Ted Koehler'],
    origin: 'Written for the 1934 Cotton Club Parade, the last Cotton Club show by Arlen and Koehler; sung there by Adelaide Hall.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/illwind.htm',
    firstRecording: {
      performer: 'Eddy Duchin and His Orchestra (Harold Arlen, vocal)',
      recorded: '1934-02-28',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-81755, per DAHR (search snippet). SecondHandSongs reportedly lists a version as early as February 6, 1934, but its performer is unclear. No source calls Duchin’s the first recording.',
    },
    facts: [
      'Arlen and Koehler wrote for Harlem’s Cotton Club for years, producing “Get Happy” and “Stormy Weather” there; this was written for their final show, Cotton Club Parade of 1934.',
      'Two records charted in 1934: Arlen himself singing with Eddy Duchin reached No. 3, and Leo Reisman’s reached No. 17.',
      'Theorist Allen Forte called its phrase structure remarkable for 1934 and noted that the odd chords of its opening bars appeal to jazz musicians; Alec Wilder called it unique and inspired.',
      'Lee Morgan’s 1965 version on Cornbread is among its best-known jazz readings.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/illwind.htm' },
      wiki('Ill_Wind_(1934_song)'),
      { label: 'UCSB DAHR: Victor matrix BS-81755', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200016140' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 235. You and the Night and the Music ─────────────────────────────
  {
    id: 'you-and-the-night-and-the-music',
    rank: 235,
    title: 'You and the Night and the Music',
    year: 1934,
    music: ['Arthur Schwartz'],
    lyrics: ['Howard Dietz'],
    origin: 'Broadway musical Revenge with Music (opened November 28, 1934); sung by Libby Holman as the miller’s wife. Reportedly heard first on radio, sung by Conrad Thibault.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/youandthenightandthemusic.htm',
    firstRecording: {
      performer: 'Richard Himber and His Ritz-Carlton Orchestra (Libby Holman, vocal)',
      recorded: '1934-12-19',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-86484, per DAHR (search snippet); issued on Victor 24839. George Hall’s orchestra with Loretta Lee recorded it the same day (BS-86481). The cast album and Leo Reisman’s version are undated in our sources, so an earlier recording cannot be ruled out.',
    },
    facts: [
      'Schwartz and Dietz wrote the whole show, loosely based on a Spanish tale, which flopped at first, closed, then reopened on December 24, 1934, and ran 135 more performances.',
      'The song reportedly reached listeners on the radio, sung by Conrad Thibault, before the stage performance.',
      'Libby Holman’s record with Richard Himber hit No. 11 in 1935; Leo Reisman’s reached No. 18.',
      'William Zinsser praised its rich minor-key melody, which soars exactly when it needs to and then returns to earth.',
      'Bill Evans, Chet Baker and Keith Jarrett are among the jazz players who recorded it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/youandthenightandthemusic.htm' },
      wiki('You_and_the_Night_and_the_Music'),
      { label: 'UCSB DAHR: Victor matrix BS-86484', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200018470' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 236. Ol' Man River ─────────────────────────────
  {
    id: 'ol-man-river',
    rank: 236,
    title: 'Ol’ Man River',
    year: 1927,
    music: ['Jerome Kern'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical Show Boat (opened December 27, 1927); written for Paul Robeson but introduced on stage by Jules Bledsoe.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/olmanriver.htm',
    firstRecording: {
      performer: '“Kenn” Sisson and His Orchestra (Irving Kaufman, vocal)',
      recorded: '1927-12-27',
      certainty: 'earliest-known',
      note: 'Wikipedia calls it the first known recording and dates it December 27, 1927, the day Show Boat opened; the date is worth a second look. We could not find the record in DAHR. Paul Whiteman’s record (with Bing Crosby, Bix Beiderbecke) followed on January 11, 1928.',
    },
    facts: [
      'Show Boat was a milestone of American musical theater, weaving songs, dance and underscoring into the story; “Ol’ Man River” was sung by a Black dockworker and was unlike anything heard on Broadway before.',
      'Hammerstein wanted the Mississippi to run through the whole show like a character, and the song grew from a banjo strain in the show’s opening music.',
      'Although written for Robeson, delays meant Jules Bledsoe introduced it; Robeson later made it his own in the London production and the 1936 film.',
      'Paul Whiteman recorded it twice in 1928, first as an uptempo fox trot with Bing Crosby, then as semi-serious concert music with Robeson.',
      'Horace Henderson’s 1933 record, made with players from brother Fletcher’s band, revived interest and made the tune a favorite jam number among jazzmen.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/olmanriver.htm' },
      wiki('Ol%27_Man_River'),
      { label: 'UCSB DAHR: Columbia matrix W265152 (Horace Henderson)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000358784' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 237. Day Dream ─────────────────────────────
  {
    id: 'day-dream',
    rank: 237,
    title: 'Day Dream',
    year: 1941,
    music: ['Duke Ellington', 'Billy Strayhorn'],
    lyrics: ['John Latouche'],
    origin: 'Instrumental written by Billy Strayhorn around 1939–40 as a feature for alto saxophonist Johnny Hodges; Ellington shared the credit.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/daydream.htm',
    firstRecording: {
      performer: 'Johnny Hodges and His Orchestra',
      recorded: '1940-11-02',
      certainty: 'documented',
      note: 'Wikipedia states: “It was first recorded by saxophonist Johnny Hodges and his ensemble on November 2, 1940.” DAHR lists Victor BS-053603 on that date (issued on Bluebird B-11021). JazzStandards.com says 1941, which Wikipedia’s talk page reportedly calls wrong.',
    },
    facts: [
      'Strayhorn wrote it while the Ellington band toured Europe in 1939–40, and Ellington’s son Mercer premiered it in rehearsals with a student band.',
      'Composer credit was shared with Ellington, one of the unresolved mysteries of the Ellington–Strayhorn partnership.',
      'It was written specially for Johnny Hodges, who is forever linked with it; Hodges recorded it again in 1961 with Strayhorn leading the band.',
      'Poet-lyricist John Latouche, who later worked with Ellington on Beggar’s Holiday, wrote the words.',
      'Ellington’s 1967 tribute album …And His Mother Called Him Bill, made after Strayhorn died, features Hodges on the tune.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/daydream.htm' },
      wiki('Day_Dream'),
      { label: 'UCSB DAHR: Victor matrix BS-053603', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200045461' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 238. Stars Fell on Alabama ─────────────────────────────
  {
    id: 'stars-fell-on-alabama',
    rank: 238,
    title: 'Stars Fell on Alabama',
    year: 1934,
    music: ['Frank S. Perkins'],
    lyrics: ['Mitchell Parish'],
    origin: 'Tin Pan Alley song of 1934, not from a show; titled after the 1833 meteor shower over Alabama and Carl Carmer’s 1934 book of the same name.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/starsfellonalabama.htm',
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal)',
      recorded: '1934-08-27',
      certainty: 'earliest-known',
      note: 'Decca 104, recorded August 27, 1934 per Wikipedia. No source says it was the first recording; JazzStandards.com calls Benny Goodman’s of September 11, 1934 the first by a jazz artist.',
    },
    facts: [
      'It was the best-known song of composer Frank Perkins, who also conducted for movies including the 1962 film of Gypsy.',
      'Parish named it after the November 1833 meteor storm near Muscle Shoals, so bright that roosters crowed at 3 a.m.; Alabama put the phrase on its license plates in 2002.',
      'Guy Lombardo’s record held No. 1 for four of nine chart weeks in 1934, and Richard Himber’s reached No. 2.',
      'Jack Teagarden recorded it with Benny Goodman a week after Goodman’s own record and kept it in his repertoire for life.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/starsfellonalabama.htm' },
      wiki('Stars_Fell_on_Alabama'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 239. St. James Infirmary ─────────────────────────────
  {
    id: 'st-james-infirmary',
    rank: 239,
    title: 'St. James Infirmary',
    year: 1928,
    music: ['Traditional'],
    lyrics: ['Joe Primrose'],
    origin: 'Folk blues descended from the English ballad “The Unfortunate Rake”; copyrighted in 1929 under the pseudonym Joe Primrose, i.e. publisher Irving Mills.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/stjamesinfirmary.htm',
    firstRecording: {
      performer: 'Fess Williams and His Royal Flush Orchestra (as “Gamblers’ Blues”)',
      recorded: '1927-02-25',
      certainty: 'earliest-known',
      note: 'JazzStandards.com (citing researcher Rob Walker) gives this New York session of February 25, 1927, under the title “Gamblers’ Blues”; Wikipedia agrees this band was first. JazzStandards.com also says Louis Armstrong was “first” to record it as “St. James Infirmary” on December 12, 1928 in Chicago, which fits only the title. Wikipedia mentions a still earlier, undated 1924 fragment (“Charleston Cabin”), so neither is certain.',
    },
    facts: [
      'The tune traces to the 19th-century English folk song “The Unfortunate Rake”, about a man viewing his dead sweetheart at the infirmary.',
      'The lyric moves to the narrator’s wishes for his own funeral (straight-laced shoes, a Stetson hat, a gold piece on his watch chain).',
      'Louis Armstrong’s December 12, 1928 version made the song a jazz fixture; Gary Giddins called it the first time we hear what Armstrong could do with a good song.',
      'Early versions charted but were banned from network radio; hits include Armstrong (1929), King Oliver (1930), Cab Calloway (1931) and Artie Shaw (1942).',
      'Jack Teagarden is the performer most associated with it; his 1930 recording for Irving Mills used a water glass over the slide section.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/stjamesinfirmary.htm' },
      wiki('St._James_Infirmary_Blues'),
      { label: 'UCSB DAHR: OKeh matrix W402225 (Armstrong, 1928)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000211047' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 240. Someday My Prince Will Come ─────────────────────────────
  {
    id: 'someday-my-prince-will-come',
    rank: 240,
    title: 'Someday My Prince Will Come',
    year: 1937,
    music: ['Frank E. Churchill'],
    lyrics: ['Larry Morey'],
    origin: 'Walt Disney’s animated film Snow White and the Seven Dwarfs (1937); sung by Adriana Caselotti as Snow White.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/somedaymyprincewillcome.htm',
    firstRecording: {
      performer: 'Adriana Caselotti (Snow White soundtrack)',
      recorded: '1937',
      certainty: 'earliest-known',
      note: 'The film soundtrack recording, dated 1937 on Wikipedia; it was first issued as a Victor 78 set in January 1938. One catalog lists a December 10, 1937 date for the Victor disc but we could not confirm it, so only the year is given.',
    },
    facts: [
      'Snow White was Disney’s first feature-length animated film, and its soundtrack was the first ever issued, since earlier film music was re-recorded for release.',
      'The score was nominated for an Oscar; Churchill and Morey wrote eight songs, among them “Whistle While You Work” and “Heigh-Ho”.',
      'Eighteen-year-old Adriana Caselotti sang Snow White, but Disney held her voice exclusive and kept her out of other roles.',
      'Donald Byrd recorded it in 1957 and Dave Brubeck’s quartet cut it that year on Dave Digs Disney; Bill Evans’s 1959 trio version is a jazz classic.',
      'Miles Davis titled a 1961 album after it, featuring a memorable John Coltrane solo, though Davis did not record it until then.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/somedaymyprincewillcome.htm' },
      wiki('Someday_My_Prince_Will_Come'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
