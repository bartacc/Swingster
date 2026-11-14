// Swingster catalog, tunes #361–#380 of https://www.jazzstandards.com/ (LIGHT tier: JazzStandards.com has only a stub page)
//
// How this data was put together:
// - Credits (music/lyrics) come from the JazzStandards.com stub pages. Facts are paraphrased from Wikipedia,
//   ClassicJazzStandards.com (only It Had to Be You has a page) and UCSB DAHR search results.
// - Recording dates are SESSION dates, never reissue dates. firstRecording is the earliest dated recording
//   found; only Someday Sweetheart is 'documented' (Wikipedia says Alberta Hunter was the first to record it).
// - Spotify matching: on 2026-11-14 the first 19 throttled tracks:search query lines (tunes #361 and #362) ran
//   before Spotify's daily quota stopped the search; recordings for those two tunes were matched by album,
//   credited artists and track length. The other tunes are still `// TODO pending Spotify match`; the unrun query
//   lines are listed in "Spotify matching" in research/first-recordings-361-380.md.

import type { Song } from '../catalog.ts';
import { cjs } from './helpers.ts';

const jsx = (slug: string) => ({ label: 'JazzStandards.com', url: `https://www.jazzstandards.com/compositions-3/${slug}.htm` });

export const songs: Song[] = [
  // ───────────── 361. It Had to Be You ─────────────
  {
    id: 'it-had-to-be-you',
    rank: 361,
    title: 'It Had to Be You',
    year: 1924,
    music: ['Isham Jones'],
    lyrics: ['Gus Kahn'],
    origin: 'Popular song of 1924; Isham Jones’s own recording topped the charts that year. Later used in several films.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/ithadtobeyou.htm',
    firstRecording: {
      performer: 'Marion Harris (with Phil Ohman, piano, and orchestra)',
      recorded: '1924-03-28',
      certainty: 'earliest-known',
      note: 'CJS says it is difficult to know which recording was first; its earliest dated entries are Marion Harris and Sam Lanin, both 1924-03-28. Isham Jones’s own version (1924-04-24) was the biggest hit.',
    },
    facts: [
      'Six versions of the song charted in 1924, and Isham Jones’s own recording reached number one and stayed there for five weeks.',
      'Classic Jazz Standards notes that it is hard to say which version was recorded first: two sessions on the same day, March 28, 1924, are the earliest it lists.',
      'Jazz players took it up in the swing era; Django Reinhardt and Stéphane Grappelli recorded it in 1938 and Artie Shaw’s orchestra in 1938 and 1941.',
    ],
    sources: [
      jsx('ithadtobeyou'),
      cjs('it-had-to-be-you'),
    ],
    recordings: [
      {
        id: 'it-had-to-be-you--marion-harris-1924',
        spotifyId: '6RyTi7fAUPTpYhKScFXyfu',
        performer: 'Marion Harris (with Phil Ohman and orchestra)',
        personnel: 'Phil Ohman, piano',
        recorded: '1924-03-28',
        genre: 'Early jazz',
        style: 'Early dance band vocal',
        isFirstRecording: true,
        note: 'One of the two earliest dated recordings of the song; this Spotify track is titled “Recorded March 1924” on a Brunswick vocals compilation.',
        sources: [cjs('it-had-to-be-you').url],
      },
      {
        id: 'it-had-to-be-you--isham-jones-1924',
        spotifyId: '4LowKgr7uheGLkLSCXeCgK',
        performer: 'Isham Jones and His Orchestra',
        personnel: 'Isham Jones, tenor saxophone; Roy Bargy, piano',
        recorded: '1924-04-24',
        genre: 'Early jazz',
        style: 'Dance band',
        note: 'The composer’s own version and the biggest hit of the song’s year.',
        sources: [cjs('it-had-to-be-you').url],
      },
      {
        id: 'it-had-to-be-you--artie-shaw-1938',
        spotifyId: '7fHZYrMfkuIx8SBrkZGMcX',
        performer: 'Artie Shaw and His Orchestra',
        personnel: 'Artie Shaw, clarinet',
        recorded: '1938-12-19',
        genre: 'Swing',
        style: 'Swing big band',
        sources: [cjs('it-had-to-be-you').url],
      },
      {
        id: 'it-had-to-be-you--earl-hines-1941',
        spotifyId: '35PlU8IG0HhAUn2HXyk6VI',
        performer: 'Earl Hines and His Orchestra (Madeline Greene, vocal)',
        personnel: 'Earl Hines, piano; Freddie Webster, trumpet; Budd Johnson, tenor saxophone; Truck Parham, bass; Rudy Traylor, drums; Madeline Greene, vocal',
        recorded: '1941-08-20',
        genre: 'Swing',
        style: 'Big band swing vocal',
        note: 'The Spotify track title carries the session date (08-20-41).',
        sources: [cjs('it-had-to-be-you').url],
      },
      {
        id: 'it-had-to-be-you--edmond-hall-1944',
        spotifyId: '6kuNSlfaxrKxf7cCkPn7pt',
        performer: 'Edmond Hall Quartet',
        personnel: 'Edmond Hall, clarinet; Teddy Wilson, piano; Billy Taylor, bass; Arthur Trappier, drums',
        recorded: '1944-07-11',
        genre: 'Swing',
        style: 'Small-group swing',
        note: 'The Spotify track title carries the session date (07-11-44).',
        sources: [cjs('it-had-to-be-you').url],
      },
      {
        id: 'it-had-to-be-you--tony-bennett-1956',
        spotifyId: '3gzfmyqE5IoiB7jTpObNAa',
        performer: 'Tony Bennett (Ray Conniff, director)',
        personnel: 'Billy Butterfield, trumpet; Urbie Green, trombone; Bernie Leighton, piano; Chuck Wayne, guitar',
        recorded: '1956-09-11',
        genre: 'Vocal jazz',
        style: 'Vocal pop-jazz',
        sources: [cjs('it-had-to-be-you').url],
      },
      {
        id: 'it-had-to-be-you--ray-charles-1959',
        spotifyId: '76MSB9fAR5jXVcBXdK5xMy',
        performer: 'Ray Charles (Quincy Jones, director)',
        personnel: 'Ray Charles, piano and vocal; Clark Terry, trumpet; Frank Wess, alto saxophone; David Newman, tenor saxophone; Freddie Green, guitar',
        recorded: '1959-06-23',
        originalRelease: 'Atlantic (The Genius of Ray Charles)',
        genre: 'Vocal jazz',
        style: 'Big band vocal',
        sources: [cjs('it-had-to-be-you').url],
      },
      {
        id: 'it-had-to-be-you--billie-holiday-1955',
        spotifyId: '1l3tnchl5noYMXhMjjTvhf',
        performer: 'Billie Holiday and Her Orchestra',
        personnel: 'Harry Edison, trumpet; Benny Carter, alto saxophone; Jimmy Rowles, piano; Barney Kessel, guitar',
        recorded: '1955-08-23',
        originalRelease: 'Clef/Verve (Music for Torching)',
        genre: 'Vocal jazz',
        style: 'Late Billie Holiday ballad',
        sources: [cjs('it-had-to-be-you').url],
      },
      {
        id: 'it-had-to-be-you--frank-sinatra-1979',
        spotifyId: '0Ab4lEHfPY98aqtQrKQbUu',
        performer: 'Frank Sinatra (Billy May Orchestra)',
        recorded: '1979-07-18',
        originalRelease: 'Reprise (Trilogy: Past, Present & Future, 1980)',
        genre: 'Vocal jazz',
        style: 'Vocal, big band',
        sources: [cjs('it-had-to-be-you').url],
      },
      {
        id: 'it-had-to-be-you--harry-connick-jr-1989',
        spotifyId: '5PT2xDqxBTieyH9IapLcsM',
        performer: 'Harry Connick, Jr. Trio',
        personnel: 'Harry Connick, Jr., piano; Benjamin Jonah Wolfe, bass; Jeff “Tain” Watts, drums',
        recorded: '1989-06',
        originalRelease: 'Columbia (When Harry Met Sally… soundtrack, 1989)',
        genre: 'Mainstream jazz',
        style: 'Modern piano trio',
        note: 'The trio instrumental from the film soundtrack, not the big-band vocal take.',
        sources: [cjs('it-had-to-be-you').url],
      },
    ],
  },

  // ───────────── 362. Remember ─────────────
  {
    id: 'remember',
    rank: 362,
    title: 'Remember',
    year: 1925,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Irving Berlin song of 1925; it was heard in the film Alexander’s Ragtime Band (1938).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/remember.htm',
    firstRecording: {
      performer: 'Jean Goldkette and His Orchestra (vocal: Seymour Simons)',
      recorded: '1924-11-24',
      certainty: 'earliest-known',
      note: 'Wikipedia gives the Victor session of November 24, 1924, released in 1925; it does not call it the first. Dated before the song’s 1925 publication year.',
    },
    facts: [
      'Berlin’s lyric plays on the word “forgot” and pairs it with its opposite, “remember”.',
      'Isham Jones’s orchestra and Cliff Edwards both had early hits with it between 1925 and 1926.',
      'Jazz versions include Red Norvo (1937), Thelonious Monk (1959) and Hank Mobley (1960).',
    ],
    sources: [
      jsx('remember'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Remember_(Irving_Berlin_song)' },
    ],
    recordings: [
      {
        id: 'remember--jean-goldkette-1924',
        spotifyId: '01nOEAZCWGRU9cLFFwpSKe',
        performer: 'Jean Goldkette and His Orchestra (Seymour Simons, vocal)',
        recorded: '1924-11-24',
        originalRelease: 'Victor (1925)',
        genre: 'Early jazz',
        style: 'Dance band vocal',
        isFirstRecording: true,
        sources: ['https://en.wikipedia.org/wiki/Remember_(Irving_Berlin_song)'],
      },
      {
        id: 'remember--benny-goodman-1936',
        spotifyId: '6SVPUMGuDslafHWGAehICp',
        performer: 'Benny Goodman and His Orchestra',
        recorded: '1936-04-23',
        originalRelease: 'Victor 25329 (78)',
        genre: 'Swing',
        style: 'Swing big band',
        note: 'Date from a UCSB DAHR search snippet (Victor matrix BS-100382); the DAHR page itself returned 403 when fetched.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/200023521'],
      },
      {
        id: 'remember--billie-holiday-1952',
        spotifyId: '7rvuYWWPi0m86nnxXYwWTT',
        performer: 'Billie Holiday',
        personnel: 'Charlie Shavers, trumpet; Flip Phillips, tenor saxophone; Oscar Peterson, piano; Barney Kessel, guitar; Ray Brown, bass; Alvin Stoller, drums',
        recorded: '1952-04',
        originalRelease: 'Clef (An Evening with Billie Holiday, 1953)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz',
        sources: ['https://en.wikipedia.org/wiki/An_Evening_with_Billie_Holiday'],
      },
      {
        id: 'remember--ella-fitzgerald-1958',
        spotifyId: '6FEPJe3ba6RYhdFeMhFpRW',
        performer: 'Ella Fitzgerald (Paul Weston, arranger and conductor)',
        recorded: '1958-03',
        originalRelease: 'Verve (Ella Fitzgerald Sings the Irving Berlin Song Book)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz with orchestra',
        note: 'Recorded at the March 1958 sessions for the Irving Berlin Song Book.',
        sources: ['https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Irving_Berlin_Song_Book', 'https://lib.ecu.edu/catalog-preview/catalog/605884'],
      },
      {
        id: 'remember--thelonious-monk-1959',
        spotifyId: '1WyPghu9EJrwlQMuF7nBXM',
        performer: 'Thelonious Monk',
        personnel: 'Thelonious Monk, piano',
        recorded: '1959-10',
        location: 'San Francisco',
        originalRelease: 'Riverside (Thelonious Alone in San Francisco)',
        genre: 'Mainstream jazz',
        style: 'Modern jazz piano solo',
        sources: ['https://en.wikipedia.org/wiki/Thelonious_Alone_in_San_Francisco'],
      },
    ],
  },

  // ───────────── 363. I’m Just a Lucky So and So ─────────────
  {
    id: 'im-just-a-lucky-so-and-so',
    rank: 363,
    title: 'I’m Just a Lucky So and So',
    year: 1945,
    music: ['Duke Ellington'],
    lyrics: ['Mack David'],
    origin: 'Ellington ballad of 1945, first recorded with vocalist Al Hibbler.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/imjustaluckysoandso.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra (vocal: Al Hibbler)',
      recorded: '1945-11-26',
      certainty: 'earliest-known',
      note: 'Wikipedia lists this RCA Victor session (20-1799) as the earliest recording; it does not say outright that it was the first.',
    },
    facts: [
      'Duke Ellington wrote the music and Mack David the lyrics; the first recording featured Al Hibbler.',
      'Ella Fitzgerald recorded it for Decca on February 21, 1946, and again at Carnegie Hall in 1949.',
      'Louis Armstrong and Ellington recorded it together on Together for the First Time (1961).',
    ],
    sources: [
      jsx('imjustaluckysoandso'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I%27m_Just_a_Lucky_So_and_So' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 364. Someday Sweetheart ─────────────
  {
    id: 'someday-sweetheart',
    rank: 364,
    title: 'Someday Sweetheart',
    year: 1919,
    music: ['Benjamin F. Spikes', 'John C. Spikes'],
    lyrics: ['Benjamin F. Spikes', 'John C. Spikes'],
    origin: 'Written in 1919 by the Los Angeles brothers John and Reb Spikes; their biggest hit.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/somedaysweetheart.htm',
    firstRecording: {
      performer: 'Alberta Hunter',
      recorded: '1921-05',
      certainty: 'documented',
      note: 'Wikipedia says Alberta Hunter was the first to record the tune, in May 1921; the Paramount single came out on February 24, 1923. Exact day not given.',
    },
    facts: [
      'The Spikes brothers were Los Angeles musicians, and this was their biggest hit.',
      'Blues singer Alberta Hunter recorded it first, in 1921, but her record was not released until 1923.',
      'Jelly Roll Morton recorded it in 1923 and 1926, and 1927 saw versions by Gene Austin, King Oliver and the Charleston Chasers.',
    ],
    sources: [
      jsx('somedaysweetheart'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Someday_Sweetheart' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 365. As Long as I Live ─────────────
  {
    id: 'as-long-as-i-live',
    rank: 365,
    title: 'As Long as I Live',
    year: 1934,
    music: ['Harold Arlen'],
    lyrics: ['Ted Koehler'],
    origin: 'Cotton Club Parade revue of 1934, introduced by Avon Long and Lena Horne.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/aslongasilive.htm',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra',
      recorded: '1934-05-14',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Goodman’s Columbia session of May 14, 1934 as the earliest dated; Lew Stone and His Band (vocal Al Bowlly) also recorded it in 1934 with no exact date, so it may be earlier.',
    },
    facts: [
      'Arlen and Koehler wrote it for the 1934 Cotton Club Parade, their last show for the club.',
      'Avon Long and Lena Horne introduced it on stage; Horne recorded it for RCA Victor in 1944.',
      'The Benny Goodman Sextet with Count Basie and Charlie Christian recorded it on November 7, 1940.',
    ],
    sources: [
      jsx('aslongasilive'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/As_Long_as_I_Live_(Harold_Arlen_and_Ted_Koehler_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 366. Broadway ─────────────
  {
    id: 'broadway',
    rank: 366,
    title: 'Broadway',
    year: 1940,
    music: ['Wilbur H. Bird', 'Teddy McRae', 'Henri Woode'],
    lyrics: [],
    origin: 'Instrumental associated with the Count Basie Orchestra and its 1940 Okeh recording.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/broadway.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1940',
      certainty: 'earliest-known',
      note: 'Basie’s Okeh recording (matrix 29090) is the earliest found; one discography dates it 1940-11-19, but other sources disagree, so only the year is given. Whether an earlier recording exists was not checked.',
    },
    facts: [
      'Wilbur Bird, Teddy McRae and Henri Woode are credited as writers.',
      'It became closely tied to the Count Basie Orchestra, whose 1940 recording featured a tenor solo by Lester Young.',
      'Gerry Mulligan, Stanley Turrentine, Art Pepper, Dexter Gordon and many others have recorded it.',
    ],
    sources: [
      jsx('broadway'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Broadway_(1940_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 367. What a Difference a Day Made ─────────────
  {
    id: 'what-a-difference-a-day-made',
    rank: 367,
    title: 'What a Difference a Day Made',
    year: 1934,
    music: ['Maria Grever'],
    lyrics: ['Stanley Adams'],
    origin: 'Written by Mexican songwriter María Grever as “Cuando vuelva a tu lado” (1934); Stanley Adams added English lyrics.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/whatadifferenceadaymade.htm',
    firstRecording: {
      performer: 'Orquesta Pedro Vía (as “Cuando vuelva a tu lado”)',
      recorded: '1934',
      certainty: 'earliest-known',
      note: 'Recorded under its Spanish title. Wikipedia says the English version was first recorded by Jimmy Ague, no date given; the Dorsey Brothers (vocal Bob Crosby) had the biggest early English hit, also 1934.',
    },
    facts: [
      'Grever wrote it in Spanish as “Cuando vuelva a tu lado”; Stanley Adams’s English lyrics were published late in 1934.',
      'The Dorsey Brothers with Bob Crosby had the best-selling early English version.',
      'Dinah Washington’s 1959 recording won a Grammy and reached No. 8 on the Billboard Hot 100.',
    ],
    sources: [
      jsx('whatadifferenceadaymade'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/What_a_Diff%27rence_a_Day_Made' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 368. Way Down Yonder in New Orleans ─────────────
  {
    id: 'way-down-yonder-in-new-orleans',
    rank: 368,
    title: 'Way Down Yonder in New Orleans',
    year: 1922,
    music: ['Turner Layton'],
    lyrics: ['Henry Creamer'],
    origin: 'Introduced in the Broadway revue Spice of 1922 at the Winter Garden Theatre.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/waydownyonderinneworleans.htm',
    firstRecording: {
      performer: 'The Georgians',
      recorded: '1922',
      certainty: 'earliest-known',
      note: 'Wikipedia names The Georgians (Columbia A-3804) as the earliest recording, 1922; the exact session date was not found.',
    },
    facts: [
      'It was advertised as a Southern song without a mammy, a mule or a moon, poking fun at Tin Pan Alley clichés.',
      'It debuted in Act 2 of Spice of 1922.',
      'Frankie Trumbauer’s 1927 recording had a cornet solo by Bix Beiderbecke, and Freddy Cannon’s 1959 version reached No. 3.',
    ],
    sources: [
      jsx('waydownyonderinneworleans'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Way_Down_Yonder_in_New_Orleans' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 369. Rockin’ in Rhythm ─────────────
  {
    id: 'rockin-in-rhythm',
    rank: 369,
    title: 'Rockin’ in Rhythm',
    year: 1930,
    music: ['Harry Carney', 'Duke Ellington', 'Irving Mills'],
    lyrics: [],
    origin: 'Ellington instrumental that grew from a Harry Carney riff during the Cotton Club years.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/rockininrhythm.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra (as the Jungle Band)',
      recorded: '1931-01-14',
      certainty: 'earliest-known',
      note: 'Wikipedia gives January 14, 1931 (Brunswick 6038); JazzStandards.com files the tune under 1930.',
    },
    facts: [
      'It started as a riff by baritone saxophonist Harry Carney that Ellington developed during the Cotton Club residency.',
      'The original recording features a clarinet solo by Barney Bigard.',
      'Ellington described it as an arrangement that sounds almost spontaneous.',
    ],
    sources: [
      jsx('rockininrhythm'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rockin%27_in_Rhythm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 370. Without a Song ─────────────
  {
    id: 'without-a-song',
    rank: 370,
    title: 'Without a Song',
    year: 1929,
    music: ['Vincent Youmans'],
    lyrics: ['Edward Eliscu', 'Billy Rose'],
    origin: 'Written for the Broadway musical Great Day (1929), which ran only 36 performances.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/withoutasong.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (vocal: Bing Crosby)',
      recorded: '1929-10-09',
      certainty: 'earliest-known',
      note: 'Wikipedia calls this one of the earliest recordings, not the first.',
    },
    facts: [
      'Canadian singer Gilbert Burgess Holland introduced it in Great Day, with Fletcher Henderson’s orchestra.',
      'Billy Eckstine recorded it in 1946, and Sonny Rollins played it on The Bridge (1962).',
      'Gospel singers such as Mahalia Jackson also took it up.',
    ],
    sources: [
      jsx('withoutasong'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Without_a_Song' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 371. St. Thomas ─────────────
  {
    id: 'st-thomas',
    rank: 371,
    title: 'St. Thomas',
    year: 1956,
    music: ['Sonny Rollins'],
    lyrics: [],
    origin: 'Calypso-flavoured tune on Sonny Rollins’s album Saxophone Colossus (1956), based on a folk melody from his Virgin Islands family heritage.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/stthomas.htm',
    firstRecording: {
      performer: 'Randy Weston (as “Fire Down There”)',
      recorded: '1955',
      certainty: 'earliest-known',
      note: 'Wikipedia says Randy Weston recorded the tune in 1955 as “Fire Down There” on Get Happy; the exact session date was not found. Rollins’s version, recorded on June 22, 1956, made it famous.',
    },
    facts: [
      'Wikipedia traces the melody to the Bahamian folk song “Sponger Money”, which Rollins’s mother sang to him as a nursery song.',
      'Rollins noticed a resemblance to a Danish folk song, “Det var en lørdag aften”.',
      'Pianist Randy Weston recorded it in 1955 as “Fire Down There”, before Rollins’s Saxophone Colossus (1956) made it a standard.',
    ],
    sources: [
      jsx('stthomas'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/St._Thomas_(song)' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Saxophone_Colossus' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 372. It’s You or No One ─────────────
  {
    id: 'its-you-or-no-one',
    rank: 372,
    title: 'It’s You or No One',
    year: 1948,
    music: ['Jule Styne'],
    lyrics: ['Sammy Cahn'],
    origin: 'Written for the film Romance on the High Seas (1948), sung by Doris Day.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/itsyouornoone.htm',
    firstRecording: {
      performer: 'Tony Martin (Earle Hagen Orchestra)',
      recorded: '1947-11-19',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix D7VB-2116, Hollywood, November 19, 1947 (DAHR), issued on Victor 20-2862 with “It’s Magic” from the same film. Dick Haymes followed on Decca (L 4714, December 21, 1947, DAHR). One site says Doris Day first recorded it in June 1948, but that is later than both. No source calls any of them the first recording.',
    },
    facts: [
      'It comes from the Warner Bros. film Romance on the High Seas (1948), which also launched Doris Day.',
      'Bobby Darin recorded it in 1960 for an album that sat unreleased until 1963.',
    ],
    sources: [
      jsx('itsyouornoone'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/It%27s_You_or_No_One' },
      { label: 'DAHR: Victor matrix D7VB-2116 (Tony Martin)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300009997' },
      { label: 'DAHR: Decca matrix L 4714 (Dick Haymes)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000271137' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 373. What Am I Here For ─────────────
  {
    id: 'what-am-i-here-for',
    rank: 373,
    title: 'What Am I Here For',
    year: 1942,
    music: ['Duke Ellington'],
    lyrics: ['Frankie Laine'],
    origin: 'Ellington composition of 1942 with words by singer Frankie Laine.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/whatamiherefor.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1942-02-26',
      certainty: 'earliest-known',
      note: 'UCSB DAHR lists Victor matrix BS-071890 (instrumental) from February 26, 1942, issued on Victor 20-1598. No source calls it the first.',
    },
    facts: [
      'Lyrics are credited to the singer Frankie Laine, per JazzStandards.com.',
      'The Victor recording was made in New York on February 26, 1942, and was issued only later, on Victor 20-1598.',
    ],
    sources: [
      jsx('whatamiherefor'),
      { label: 'UCSB DAHR: Victor matrix BS-071890', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200054135' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 374. You’re My Thrill ─────────────
  {
    id: 'youre-my-thrill',
    rank: 374,
    title: 'You’re My Thrill',
    year: 1934,
    music: ['Jay Gorney'],
    lyrics: ['Sidney Clare'],
    origin: 'Introduced in the film Jimmy and Sally (1933).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/youremythrill.htm',
    firstRecording: {
      performer: 'Mike Doty Orchestra (Ward Silloway)',
      recorded: '1933-11-09',
      certainty: 'earliest-known',
      note: 'DAHR lists Victor matrix BS-78527 on 1933-11-09 (via a search snippet); Wikipedia also lists Ward Silloway’s 1933 version as the earliest. JazzStandards.com files the song under 1934.',
    },
    facts: [
      'Gorney and Sidney Clare introduced it in the 1933 film Jimmy and Sally.',
      'Ward Silloway’s 1933 recording is the earliest listed, followed by Al Bowlly with Lew Stone in 1934.',
      'Billie Holiday recorded it in 1950 and Julie London in 1956.',
    ],
    sources: [
      jsx('youremythrill'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/You%27re_My_Thrill_(song)' },
      { label: 'UCSB DAHR: Victor matrix BS-78527', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800043256' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 375. You Can Depend on Me ─────────────
  {
    id: 'you-can-depend-on-me',
    rank: 375,
    title: 'You Can Depend on Me',
    year: 1932,
    music: ['Charles Carpenter', 'Louis Dunlap', 'Earl Hines'],
    lyrics: [],
    origin: 'Popular song associated with Louis Armstrong’s 1931 recording.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/youcandependonme.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Orchestra',
      recorded: '1931-11-05',
      certainty: 'earliest-known',
      note: 'DAHR (OKeh matrix W405062, Chicago) dates Armstrong’s recording 1931-11-05, the earliest found; JazzStandards.com files the song under 1932. Wikipedia calls it his original recording.',
    },
    facts: [
      'Earl Hines is credited as a co-writer, but a blog account says the song was written by two young Chicago songwriters, Charlie Carpenter and Louis Dunlap.',
      'Armstrong recorded it for OKeh in Chicago in November 1931 and again live in 1951.',
      'Brenda Lee’s 1961 version reached No. 6 on the Billboard pop chart.',
    ],
    sources: [
      jsx('youcandependonme'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/You_Can_Depend_on_Me_(Louis_Armstrong_song)' },
      { label: 'UCSB DAHR: OKeh matrix W405062', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000214162' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 376. Street of Dreams ─────────────
  {
    id: 'street-of-dreams',
    rank: 376,
    title: 'Street of Dreams',
    year: 1932,
    music: ['Victor Young'],
    lyrics: ['Sam M. Lewis'],
    origin: '1932 foxtrot ballad by Victor Young and Sam Lewis.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/streetofdreams.htm',
    firstRecording: {
      performer: 'Bing Crosby (with the Brunswick Studio Orchestra)',
      recorded: '1932-12-09',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Russ Columbo (1932, no date) and Crosby (1932-12-09); Columbo may be earlier. One blog calls Crosby the first singer to record it.',
    },
    facts: [
      'It was written in 1932 by Victor Young with lyrics by Sam M. Lewis.',
      'Guy Lombardo, Ben Selvin and Bing Crosby had the successful 1933 versions, and Tommy Dorsey’s 1942 version reached No. 17.',
      'Grant Green named an album after it in 1964.',
    ],
    sources: [
      jsx('streetofdreams'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Street_of_Dreams_(1932_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 377. Why Was I Born ─────────────
  {
    id: 'why-was-i-born',
    rank: 377,
    title: 'Why Was I Born',
    year: 1929,
    music: ['Jerome Kern'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical Sweet Adeline (1929), introduced by Helen Morgan.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/whywasiborn.htm',
    firstRecording: {
      performer: 'Helen Morgan',
      recorded: '1929-10-16',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Morgan’s recording on October 16, 1929 (take 2), released January 20, 1930; it does not call it the first.',
    },
    facts: [
      'Written for Sweet Adeline and introduced on stage by Helen Morgan.',
      'Billie Holiday recorded it with Teddy Wilson on January 25, 1937.',
      'Kenny Burrell and John Coltrane included it on their 1963 album.',
    ],
    sources: [
      jsx('whywasiborn'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Why_Was_I_Born%3F' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 378. Keepin’ Out of Mischief Now ─────────────
  {
    id: 'keepin-out-of-mischief-now',
    rank: 378,
    title: 'Keepin’ Out of Mischief Now',
    year: 1932,
    music: ['Fats Waller'],
    lyrics: ['Andy Razaf'],
    origin: 'Fats Waller and Andy Razaf song of 1932, first recorded by Louis Armstrong.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/keepinoutofmischiefnow.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Orchestra',
      recorded: '1932-03-11',
      certainty: 'earliest-known',
      note: 'Wikipedia says Armstrong’s March 1932 recording is the earliest; DAHR (OKeh W405166) gives 1932-03-11.',
    },
    facts: [
      'Fats Waller wrote the music and Andy Razaf the words.',
      'Louis Armstrong recorded it in March 1932, and Waller recorded it for Victor on June 11, 1937.',
      'Dinah Washington (1957) and Barbra Streisand (1963) are among later singers.',
    ],
    sources: [
      jsx('keepinoutofmischiefnow'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Keepin%27_Out_of_Mischief_Now' },
      { label: 'UCSB DAHR: OKeh matrix W405166', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000214271' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 379. My Ideal ─────────────
  {
    id: 'my-ideal',
    rank: 379,
    title: 'My Ideal',
    year: 1930,
    music: ['Newell Chase', 'Richard A. Whiting'],
    lyrics: ['Leo Robin'],
    origin: 'Introduced in the Paramount film Playboy of Paris (1930) by Maurice Chevalier.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/myideal.htm',
    firstRecording: {
      performer: 'Maurice Chevalier',
      recorded: '1930-08-15',
      certainty: 'earliest-known',
      note: 'UCSB DAHR dates Victor matrix BVE-62387 to 1930-08-15 in New York (Victor 22542), with a French version, “Mon idéal”, made the same day. Not called the first; Lanin’s Famous Players (OKeh W404509) was also found with no date seen.',
    },
    facts: [
      'Richard Whiting and Newell Chase wrote the music and Leo Robin the lyrics.',
      'Maurice Chevalier sang it in Playboy of Paris (1930) and recorded it for Victor that August, with a French version the same day.',
      'Chet Baker and Sarah Vaughan are among the jazz singers who later took it up.',
    ],
    sources: [
      jsx('myideal'),
      { label: 'UCSB DAHR: Victor matrix BVE-62387', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800031956' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 380. Jazz Me Blues ─────────────
  {
    id: 'jazz-me-blues',
    rank: 380,
    title: 'Jazz Me Blues',
    year: 1921,
    music: ['Tom Delaney'],
    lyrics: ['Tom Delaney'],
    origin: 'Blues-flavoured 1921 jazz tune by Tom Delaney, a staple of early jazz bands.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/jazzmeblues.htm',
    firstRecording: {
      performer: 'Original Dixieland Jass Band',
      recorded: '1921-05-03',
      certainty: 'earliest-known',
      note: 'DAHR dates Victor B-25072 take 5 to 1921-05-03. Lucille Hegamin’s Arto recording may be earlier (1920-11 per The Syncopated Times; another listing says 1921), unresolved.',
    },
    facts: [
      'Tom Delaney wrote both words and music.',
      'Both the Original Dixieland Jass Band (1921) and Lucille Hegamin made early records of it.',
      'Bix Beiderbecke and many Dixieland bands later recorded it.',
    ],
    sources: [
      jsx('jazzmeblues'),
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tom_Delaney_(songwriter)' },
      { label: 'UCSB DAHR: Victor matrix B-25072', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700010310' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
