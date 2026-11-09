// Swingster catalog, tunes #401–#420 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for each of these tunes (credits and audio samples), so the
//   short "facts" are paraphrased from Wikipedia (and DAHR where noted). ClassicJazzStandards.com has no
//   page for any tune in this batch.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where no source gave a session date,
//   the first recording is null or only the year is given; see research/first-recordings-401-420.md.
// - Spotify matching has not been done (account banned), so every song's recordings list is empty. The
//   candidate versions are listed under "Pending Spotify match" in the research notes.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────── 401. There’ll Be Some Changes Made ─────────────
  {
    id: 'there-ll-be-some-changes-made',
    rank: 401,
    title: 'There’ll Be Some Changes Made',
    year: 1921,
    music: ['W. Benton Overstreet'],
    lyrics: ['Billy Higgins'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/therellbesomechangesmade.htm',
    firstRecording: {
      performer: 'Ethel Waters with Her Jazz Masters',
      recorded: '1921',
      certainty: 'earliest-known',
      note: 'Recorded for Black Swan (catalog 2021) in New York, around August 1921 per Wikipedia; the exact day was not found. No source calls it the first recording explicitly, so it is the earliest dated one found.',
    },
    facts: [
      'The first recording, the songwriters, the publisher and the performers were all African American; Wikipedia ties the song to the Harlem Renaissance.',
      'The lyricist is listed in copyright records as “Billy Wiggins”, apparently a pseudonym of Billy Higgins; Fletcher Henderson is credited with an arrangement.',
      'Billie Holiday recorded it in March 1959, in the last studio session of her life.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/therellbesomechangesmade.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/There%27ll_Be_Some_Changes_Made' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 402. Solar ─────────────
  {
    id: 'solar',
    rank: 402,
    title: 'Solar',
    year: 1954,
    music: ['Miles Davis'],
    lyrics: [],
    origin: 'Jazz composition, first issued on Miles Davis’s 1954 Prestige sessions; authorship is disputed (see facts).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/solar.htm',
    firstRecording: {
      performer: 'Miles Davis Quintet',
      recorded: '1954-04-03',
      certainty: 'earliest-known',
      note: 'Prestige session at Rudy Van Gelder’s studio, Hackensack, April 3, 1954 (Wikipedia’s Walkin’ and Miles Davis Quintet album articles). An unreleased 1946 jam-session performance, titled “Sonny” and featuring guitarist Chuck Wayne, is reported to carry the same melody, but no session date was found for it.',
    },
    facts: [
      'Many musicians have long credited the melody to guitarist Chuck Wayne; Prestige copyrighted it in Davis’s name in 1963.',
      'In 2012 a Library of Congress archivist revealed a 1946 recording of the same melody under the title “Sonny”, lending weight to that view.',
      'Davis’s version turns the opening chord of the earlier tune minor; the piece is usually treated as a blues and is a staple for students.',
      'Bill Evans’s trio recording on Sunday at the Village Vanguard (released 1961) is probably the best-known version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/solar.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Solar_(composition)' },
      { label: 'Wikipedia: Walkin’', url: 'https://en.wikipedia.org/wiki/Walkin%27' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 403. Greensleeves ─────────────
  {
    id: 'greensleeves',
    rank: 403,
    title: 'Greensleeves',
    year: null,
    music: ['Traditional'],
    lyrics: [],
    origin: 'English folk tune; a ballad called “A Newe Northen Dittye of ye Ladye Greene Sleves” was registered in London in 1580.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/greensleeves.htm',
    firstRecording: {
      performer: 'Arnold, Carl and Nathalie Dolmetsch',
      recorded: '1932',
      certainty: 'earliest-known',
      note: 'Sweep: “Green sleeves to a ground”, recorders and virginal, Columbia (UK) matrix WA13355, issued on DB-1062. DAHR dates it only to between November 1932 and February 1933; the year shown is the earlier bound. It is the earliest dated recording found in DAHR (Decca, Victor and other versions are later); older cylinders may exist but none was found. No source calls it the first.',
    },
    facts: [
      'A broadside ballad titled “A Newe Northen Dittye of ye Ladye Greene Sleves” was registered at the London Stationers’ Company in September 1580.',
      'The popular story that Henry VIII wrote it is a myth: the style is Italianate and reached England only after his death.',
      'John Coltrane recorded it on Africa/Brass (1961), in an arrangement by McCoy Tyner that echoes the major/minor contrast of “My Favorite Things”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/greensleeves.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Greensleeves' },
      { label: 'DAHR: Columbia (UK) matrix WA13355 (Dolmetsch)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000392011' },
      { label: 'DAHR: Nathalie Dolmetsch', url: 'https://adp.library.ucsb.edu/names/359014' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 404. White Christmas ─────────────
  {
    id: 'white-christmas',
    rank: 404,
    title: 'White Christmas',
    year: 1940,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Written for the 1942 film Holiday Inn; Bing Crosby first sang it on his radio show on Christmas Day 1941.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/whitechristmas.htm',
    firstRecording: {
      performer: 'Bing Crosby with John Scott Trotter and His Orchestra',
      recorded: '1942-05-29',
      certainty: 'earliest-known',
      note: 'Decca session at Radio Recorders, Los Angeles, May 29, 1942 (Wikipedia). Crosby’s December 25, 1941 radio performance was a broadcast, not a recording. No source calls this the first recording explicitly.',
    },
    facts: [
      'It won the Academy Award for Best Original Song at the 15th Academy Awards.',
      'The 1942 master wore out from heavy use, so Crosby re-recorded it on March 19, 1947; that is the version usually heard today.',
      'Crosby later joked that a jackdaw with a cleft palate could have sung it successfully.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/whitechristmas.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/White_Christmas_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 405. Some of These Days ─────────────
  {
    id: 'some-of-these-days',
    rank: 405,
    title: 'Some of These Days',
    year: 1910,
    music: ['Shelton Brooks'],
    lyrics: [],
    origin: 'Vaudeville-era song published by Will Rossiter in 1910; became Sophie Tucker’s signature number.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/someofthesedays.htm',
    firstRecording: {
      performer: 'Sophie Tucker',
      recorded: '1911',
      certainty: 'earliest-known',
      note: 'Wikipedia says she recorded it on wax cylinder in 1910–11 and a photo caption dates a recording to 1911; no exact session date found, so only the year is given and even that is approximate. No source calls it the first recording explicitly.',
    },
    facts: [
      'Tucker’s maid brought the song to her attention in 1910; she quickly recognised its hit potential and made it her signature.',
      'Her 1926 recording with Ted Lewis’s band sold a million copies and was number one for five weeks from November 23, 1926.',
      'It appeared in early talkies such as Lights of New York (1928) and Honky Tonk (1929).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/someofthesedays.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Some_of_These_Days' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 406. My Blue Heaven ─────────────
  {
    id: 'my-blue-heaven',
    rank: 406,
    title: 'My Blue Heaven',
    year: 1927,
    music: ['Walter Donaldson'],
    lyrics: ['George Whiting'],
    origin: 'Pop song used in the 1927 Ziegfeld Follies.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/myblueheaven.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (vocal group including Bing Crosby)',
      recorded: '1927-07-06',
      certainty: 'earliest-known',
      note: 'Per Wikipedia, this predates Gene Austin’s Victor session of September 14, 1927. No source calls it the first recording explicitly.',
    },
    facts: [
      'The song was used in the 1927 Ziegfeld Follies.',
      'Gene Austin’s Victor record (made September 14, 1927) became a huge 1928 hit, has sold over five million copies and entered the Grammy Hall of Fame in 1978.',
      'Fats Domino’s 1956 version reached No. 19 on the Billboard Top 100.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/myblueheaven.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/My_Blue_Heaven_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 407. Coquette ─────────────
  {
    id: 'coquette',
    rank: 407,
    title: 'Coquette',
    year: 1928,
    music: ['Johnny Green', 'Carmen Lombardo'],
    lyrics: ['Gus Kahn'],
    origin: '1928 fox-trot hit; later heard in the film Cockeyed Cavaliers (1934).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/coquette.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra',
      recorded: '1928-03-02',
      certainty: 'earliest-known',
      note: 'Victor 21301, March 2, 1928 (Wikipedia). It is the earliest date the article lists; it does not say it was the first session.',
    },
    facts: [
      'Guy Lombardo’s 1928 record was a great success, and the Dorsey Brothers and Whiteman recorded it the same month.',
      'Louis Armstrong recorded it for Decca on April 17, 1942.',
      'Billy Eckstine’s 1953 MGM version briefly charted, reaching No. 26.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/coquette.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Coquette_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 408. Louise ─────────────
  {
    id: 'louise',
    rank: 408,
    title: 'Louise',
    year: 1929,
    music: ['Richard A. Whiting'],
    lyrics: ['Leo Robin'],
    origin: 'Written for the film Innocents of Paris (1929), where Maurice Chevalier sang it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/louise.htm',
    firstRecording: {
      performer: 'Ben Pollack and His Central Park Orchestra (vocal by Charles Roberts)',
      recorded: '1929-03-01',
      certainty: 'earliest-known',
      note: 'Victor 21941A, March 1, 1929 (Wikipedia). Chevalier’s own Victor record was made March 14, 1929 per DAHR, so Pollack is the earliest dated recording found; no source calls it the first explicitly.',
    },
    facts: [
      'Leo Robin and Richard Whiting wrote it for the film Innocents of Paris, in which Chevalier performed it.',
      'It was Chevalier’s first US hit and sold strongly for about ten weeks in summer 1929.',
      'Bing Crosby recorded it with Paul Whiteman on March 15, 1929, and Benny Goodman on December 12, 1938.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/louise.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Louise_(Maurice_Chevalier_song)' },
      { label: 'UCSB DAHR: Victor matrix BVE-50942', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800024098' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 409. Trouble in Mind ─────────────
  {
    id: 'trouble-in-mind',
    rank: 409,
    title: 'Trouble in Mind',
    year: 1926,
    music: ['Richard M. Jones'],
    lyrics: [],
    origin: 'Vaudeville-blues song by pianist Richard M. Jones, built on older spiritual phrases.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/troubleinmind.htm',
    firstRecording: {
      performer: 'Thelma La Vizzo (Richard M. Jones, piano)',
      recorded: '1924-05-15',
      certainty: 'earliest-known',
      note: 'Per Wikipedia. JazzStandards.com dates the tune 1926 (Chippie Hill’s record with Jones and Louis Armstrong), but the earlier La Vizzo recording is the earliest dated one found; no source calls it the first explicitly.',
    },
    facts: [
      'Jones wrote it as an eight-bar vaudeville blues drawing on nineteenth-century spirituals such as “I’m a-Trouble in De Mind”.',
      'Chippie Hill’s 1926 record with Jones and Louis Armstrong popularised it; the Blues Foundation inducted it into its Hall of Fame in 2020.',
      'Dinah Washington’s 1952 version was the first to chart (No. 4 R&B); Nina Simone’s 1961 version reached No. 11 R&B.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/troubleinmind.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Trouble_in_Mind_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 410. Get Out of Town ─────────────
  {
    id: 'get-out-of-town',
    rank: 410,
    title: 'Get Out of Town',
    year: 1938,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Leave It to Me! (1938); introduced by Tamara Drasin.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/getoutoftown.htm',
    firstRecording: {
      performer: 'Ginny Simms',
      recorded: '1938-12-07',
      certainty: 'earliest-known',
      note: 'Vocalion 4549, December 7, 1938 (Wikipedia). Frances Langford followed on Decca on December 14. Stage premiere is not a recording; no source calls this the first explicitly.',
    },
    facts: [
      'Porter wrote it for Leave It to Me!, where Tamara Drasin introduced it.',
      'Eddy Duchin’s orchestra had a popular record in 1939.',
      'Artie Shaw’s orchestra with Mel Tormé recorded it on June 25, 1946.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/getoutoftown.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Get_Out_of_Town' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 411. Passion Flower ─────────────
  {
    id: 'passion-flower',
    rank: 411,
    title: 'Passion Flower',
    year: 1944,
    music: ['Billy Strayhorn'],
    lyrics: [],
    origin: 'Strayhorn ballad first recorded by a Johnny Hodges small group drawn from the Ellington band.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/passionflower.htm',
    firstRecording: {
      performer: 'Johnny Hodges and His Orchestra',
      recorded: '1941-07-03',
      certainty: 'earliest-known',
      note: 'Victor matrix PBS-061347, Hollywood, July 3, 1941 (UCSB DAHR search snippet). A jazz.com page reportedly calls it the first recording, but I read only the snippet, so it is recorded as earliest-known. JazzStandards.com dates the tune 1944.',
    },
    facts: [
      'Hodges’s small group recorded it for Victor in Hollywood in July 1941, with Ellington band members.',
      'Ellington’s full orchestra recorded Strayhorn’s arrangement later, with a take dated August 1945.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/passionflower.htm' },
      { label: 'UCSB DAHR: Victor matrix PBS-061347', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200049160' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 412. Raincheck ─────────────
  {
    id: 'raincheck',
    rank: 412,
    title: 'Raincheck',
    year: 1942,
    music: ['Billy Strayhorn'],
    lyrics: [],
    origin: 'Instrumental written by Strayhorn for the Ellington orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/raincheck.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1941-12-02',
      certainty: 'earliest-known',
      note: 'Victor matrix PBS-061941, Hollywood, December 2, 1941 (UCSB DAHR and MacEwan FITT collection, via search results). The Ellington band cut it again on January 21, 1942 in Chicago. JazzStandards.com dates the tune 1942.',
    },
    facts: [
      'Strayhorn wrote it in 1941 among the pieces for the Ellington orchestra; it was first recorded on December 2, 1941 and issued in 1942.',
      'Ellington’s band recorded a second version in Chicago on January 21, 1942.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/raincheck.htm' },
      { label: 'UCSB DAHR: Billy Strayhorn', url: 'https://adp.library.ucsb.edu/names/103202' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 413. Farewell Blues ─────────────
  {
    id: 'farewell-blues',
    rank: 413,
    title: 'Farewell Blues',
    year: 1922,
    music: ['Paul Mares', 'Elmer Schoebel', 'Leon Roppolo'],
    lyrics: [],
    origin: 'Instrumental from the New Orleans Rhythm Kings circle, recorded in Richmond, Indiana.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/farewellblues.htm',
    firstRecording: {
      performer: 'Friars Society Orchestra (New Orleans Rhythm Kings)',
      recorded: '1922-08-29',
      certainty: 'earliest-known',
      note: 'Gennett 4966A, Richmond, Indiana, August 29, 1922 (Wikipedia). No source calls it explicitly the first recording.',
    },
    facts: [
      'The earliest recording was issued on Gennett under the name Friars Society Orchestra, though it was the New Orleans Rhythm Kings.',
      'The Georgians’ 1923 version copied Roppolo’s clarinet solo note for note.',
      'Flatt and Scruggs recorded it as a bluegrass number in the 1950s.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/farewellblues.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Farewell_Blues' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 414. I Hear Music ─────────────
  {
    id: 'i-hear-music',
    rank: 414,
    title: 'I Hear Music',
    year: 1940,
    music: ['Burton Lane'],
    lyrics: ['Frank Loesser'],
    origin: 'Film Dancing on a Dime (Paramount, 1940).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/ihearmusic.htm',
    firstRecording: {
      performer: 'Billie Holiday',
      recorded: '1940-09-12',
      certainty: 'earliest-known',
      note: 'Okeh 5831 (Wikipedia). Irene Daye with Gene Krupa recorded it September 17, 1940, with a lower catalog number but a later date. No source calls it the first explicitly.',
    },
    facts: [
      'Lane and Loesser wrote it for the film Dancing on a Dime (1940).',
      'Nat King Cole recorded an instrumental version on The Piano Style of Nat King Cole (1956).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/ihearmusic.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I_Hear_Music' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 415. I Ain’t Got Nobody (and Nobody Cares for Me) ─────────────
  {
    id: 'i-aint-got-nobody',
    rank: 415,
    title: 'I Ain’t Got Nobody (and Nobody Cares for Me)',
    year: 1915,
    music: ['Spencer Williams'],
    lyrics: ['Roger Graham'],
    origin: 'Pre-jazz popular song; authorship has competing claims.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/iaintgotnobody.htm',
    firstRecording: {
      performer: 'Marion Harris',
      recorded: '1921',
      certainty: 'earliest-known',
      note: 'Wikipedia names Harris’s 1921 recording as the earliest; only the year was found. Not stated as the first recording explicitly.',
    },
    facts: [
      'Copyright claims conflict: other 1911–1916 registrations name Clarence Brandon, Billy Smythe, Charles Warfield, David Young and Davy Peyton.',
      'It is a ii–V–I in F major with a chromatic walkdown in the A section and a bluesy bridge.',
      'Louis Prima’s medley with “Just a Gigolo” opened his 1956 album The Wildest! and became his signature.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/iaintgotnobody.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I_Ain%27t_Got_Nobody' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 416. This Time the Dream’s on Me ─────────────
  {
    id: 'this-time-the-dreams-on-me',
    rank: 416,
    title: 'This Time the Dream’s on Me',
    year: 1941,
    music: ['Harold Arlen'],
    lyrics: ['Johnny Mercer'],
    origin: 'Film Blues in the Night (1941), sung by Priscilla Lane.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/thistimethedreamsonme.htm',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra (vocal by Ray Eberle)',
      recorded: '1941-09-03',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-067746, New York, September 3, 1941 (UCSB DAHR via search snippet), issued on Bluebird B-11315. Woody Herman also recorded it in 1941; his session date was not found, so Miller is only the earliest found.',
    },
    facts: [
      'Arlen and Mercer wrote it for the film Blues in the Night (1941).',
      'Glenn Miller’s record reached No. 11 and Woody Herman’s No. 8 in 1941.',
      'Charlie Parker recorded it several times between 1948 and 1952 (live recordings).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/thistimethedreamsonme.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/This_Time_the_Dream%27s_on_Me' },
      { label: 'UCSB DAHR: Victor matrix BS-067746', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200052050' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 417. Santa Claus Is Coming to Town ─────────────
  {
    id: 'santa-claus-is-coming-to-town',
    rank: 417,
    title: 'Santa Claus Is Coming to Town',
    year: 1934,
    music: ['J. Fred Coots'],
    lyrics: ['Haven Gillespie'],
    origin: 'Christmas song popularised by Eddie Cantor’s November 1934 radio performance.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/santaclausiscomingtotown.htm',
    firstRecording: {
      performer: 'Harry Reser and His Orchestra (vocal by Tom Stacks)',
      recorded: '1934-10-24',
      certainty: 'earliest-known',
      note: 'Decca 264A, October 24, 1934 (Wikipedia). No source calls it explicitly the first recording.',
    },
    facts: [
      'Eddie Cantor’s radio performance in November 1934 made it a hit: reportedly 500,000 copies of sheet music and over 30,000 records sold within a day.',
      'Tommy Dorsey’s orchestra recorded it for Victor on September 26, 1935.',
      'A 1970 Rankin-Bass TV special narrated by Fred Astaire was based on the song.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/santaclausiscomingtotown.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Santa_Claus_Is_Comin%27_to_Town' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 418. Nica’s Dream ─────────────
  {
    id: 'nicas-dream',
    rank: 418,
    title: 'Nica’s Dream',
    year: 1956,
    music: ['Horace Silver'],
    lyrics: [],
    origin: 'Hard-bop composition by Horace Silver, a tribute to the patron Pannonica de Koenigswarter.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/nicasdream.htm',
    firstRecording: {
      performer: 'Art Blakey’s Jazz Messengers',
      recorded: '1956-04-06',
      certainty: 'earliest-known',
      note: 'Columbia album The Jazz Messengers. A retailer listing gives April 6, 1956 (May 4 for two other tracks) while a blog review gives May 4 for the whole album, so the day is uncertain (spring 1956). JazzTimes calls it the premiere recording; not treated as documented.',
    },
    facts: [
      'Silver wrote it in 1954 as a tribute to jazz patron Pannonica de Koenigswarter.',
      'It is a 64-bar AABA tune with Latin-style A sections and minor-major seventh harmony.',
      'Silver first recorded it himself on Horace-Scope (1960).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/nicasdream.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Nica%27s_Dream' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 419. Who Cares? (So Long As You Care for Me) ─────────────
  {
    id: 'who-cares',
    rank: 419,
    title: 'Who Cares? (So Long As You Care for Me)',
    year: 1931,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Of Thee I Sing (1931); introduced by William Gaxton and Lois Moran.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/whocares.htm',
    firstRecording: {
      performer: 'Fred Astaire with Benny Goodman and His Orchestra',
      recorded: '1940-05-09',
      certainty: 'earliest-known',
      note: 'Columbia 35517, May 9, 1940 (Wikipedia). It is only the earliest dated recording the article lists; earlier cast or dance-band records may exist but none was found.',
    },
    facts: [
      'It was written for the Gershwins’ political satire Of Thee I Sing (1931).',
      'Bill Evans recorded it on Time Remembered (1963) and Cannonball Adderley on Know What I Mean? (1961).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/whocares.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Who_Cares%3F_(Gershwin_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 420. It Ain’t Necessarily So ─────────────
  {
    id: 'it-aint-necessarily-so',
    rank: 420,
    title: 'It Ain’t Necessarily So',
    year: 1935,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Opera Porgy and Bess (1935); sung by the drug dealer Sportin’ Life, created by John W. Bubbles.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/itaintnecessarilyso.htm',
    firstRecording: {
      performer: 'Lawrence Tibbett (Alexander Smallens, conductor)',
      recorded: '1935-10-23',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix CS-95466, New York, October 23, 1935 (DAHR), issued on Victor 11878 in the album Highlights from Porgy and Bess, recorded under Gershwin’s supervision. Leo Reisman’s charting Brunswick 7562 was on sale by December 1935 (45worlds) but its session date was not found. No source calls either the first recording.',
    },
    facts: [
      'Sportin’ Life, the drug dealer in Porgy and Bess, sings it; tap dancer John W. Bubbles created the role.',
      'Scholars have linked the opening melody to the blessing sung before the Torah reading.',
      'Early charted versions were by Leo Reisman (1935) and Bing Crosby (1936).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/itaintnecessarilyso.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/It_Ain%27t_Necessarily_So' },
      { label: 'DAHR: Victor matrix CS-95466 (Lawrence Tibbett)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200021951' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
