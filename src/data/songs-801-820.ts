// Swingster catalog, tunes #801–#820 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - Credits come from the JazzStandards.com stub pages; facts and dates come from Wikipedia where an article
//   exists (ClassicJazzStandards.com has no page for any tune in this batch).
// - Recording dates are session dates as given by the cited source. Where no source read gave a dated
//   recording, firstRecording is null.
// - Spotify matching has not been done (account banned); every song's recordings list is empty. Candidate
//   versions are listed under "Pending Spotify match" in research/first-recordings-801-820.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────── 801. Jersey Bounce ─────────────
  {
    id: 'jersey-bounce',
    rank: 801,
    title: 'Jersey Bounce',
    year: 1941,
    music: ['Tiny Bradshaw', 'Edward Johnson', 'Bobby Plater', 'Robert B. Wright'],
    lyrics: ['Robert B. Wright', 'Buddy Feyne'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/jerseybounce.htm',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra',
      recorded: '1942-01',
      certainty: 'earliest-known',
      note: 'Columbia 38062 (OKeh). A discography listing found by web search shows 1942-01-15 and 1942-01-23 for Goodman’s “Jersey Bounce”, so only the month is given. Earlier versions (the song dates from 1941, and Bradshaw’s own band) were not checked; no source calls this the first recording.',
    },
    facts: [
      'The lyricist Buddy Feyne also wrote as “Robert B. Wright”; the lyrics mention Journal Square in Jersey City.',
      'Benny Goodman’s instrumental version spent four weeks at No. 1 in 1942, and Jimmy Dorsey’s and Shep Fields’s versions also charted that year.',
      'During World War II the title was a popular nickname for aircraft, including B-24 and P-51 aircraft.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/jerseybounce.htm' },
      wiki('Jersey_Bounce'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 802. Comes Love ─────────────
  {
    id: 'comes-love',
    rank: 802,
    title: 'Comes Love',
    year: 1939,
    music: ['Sam H. Stept'],
    lyrics: ['Lew Brown', 'Charles Tobias'],
    origin: 'Broadway musical Yokel Boy (1939), starring Phil Silvers and Buddy Ebsen; introduced on stage by Judy Canova.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/comeslove.htm',
    firstRecording: {
      performer: 'Artie Shaw and His Orchestra (Helen Forrest, vocal)',
      recorded: '1939-06-12',
      certainty: 'earliest-known',
      note: 'Victor matrix PBS-036265, Hollywood, issued on Bluebird B-10324 (UCSB DAHR via search result). This is the earliest dated version found, not a confirmed first: Judy Canova’s Yokel Boy cast version and 1939 covers by Larry Clinton and Eddy Duchin were not dated.',
    },
    facts: [
      'Wikipedia says Judy Canova introduced the song in the Broadway musical Yokel Boy.',
      'It was heard in a 1940s-set scene of the TV series Castle and in the season-six premiere of The Sopranos.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/comeslove.htm' },
      wiki('Comes_Love'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 803. Five O’clock Whistle ─────────────
  {
    id: 'five-oclock-whistle',
    rank: 803,
    title: 'Five O’clock Whistle',
    year: 1940,
    music: ['Kim Gannon', 'William C. K. Irwin', 'Josef Myrow'],
    lyrics: ['Kim Gannon', 'William C. K. Irwin', 'Josef Myrow'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/fiveoclockwhistle.htm',
    firstRecording: {
      performer: 'Erskine Hawkins and His Orchestra',
      recorded: '1940-06-10',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-051263, New York, June 10, 1940, issued on Bluebird B-10854 (UCSB DAHR, seen in search results). It is months ahead of the September 1940 versions by Ellington, Glenn Miller, Ella Fitzgerald and Woody Herman.',
    },
    facts: [
      'Erskine Hawkins’s band recorded it for Bluebird in June 1940, months before the better-known versions.',
      'In September 1940 alone, Duke Ellington (with Ivie Anderson), Glenn Miller (with Marion Hutton), Ina Ray Hutton, Ella Fitzgerald and Woody Herman all recorded it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/fiveoclockwhistle.htm' },
      { label: 'UCSB DAHR: Victor matrix BS-051263', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200044868' },
      { label: 'UCSB DAHR: Victor matrix BS-056106 (Glenn Miller)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200046706' },
      { label: 'UCSB DAHR: Victor matrix BS-053429 (Ellington)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200045419' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 804. A Nightingale Sang in Berkeley Square ─────────────
  {
    id: 'a-nightingale-sang-in-berkeley-square',
    rank: 804,
    title: 'A Nightingale Sang in Berkeley Square',
    year: 1940,
    music: ['Manning Sherwin'],
    lyrics: ['Eric Maschwitz'],
    origin: 'Written in 1939 in the French fishing village of Le Lavandou; sung by Judy Campbell in the London revue New Faces (1940).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/anightingalesanginberkeleysquare.htm',
    firstRecording: {
      performer: 'Glenn Miller and His Orchestra (Ray Eberle, vocal)',
      recorded: '1940-10-11',
      certainty: 'earliest-known',
      note: 'Bluebird 10931, New York. Wikipedia gives this as the earliest dated session on its list but does not call it the first recording; earlier versions were not searched for beyond that article. JazzStandards.com credits Jack Strachey as a third writer; Wikipedia credits Maschwitz and Sherwin.',
    },
    facts: [
      'Lyricist Eric Maschwitz said he took the title from Michael Arlen’s 1923 short story about a nightingale in Berkeley Square.',
      'The song was written in the summer of 1939, shortly before the war began, and first played in a local bar with Sherwin at the piano.',
      'A Manhattan Transfer version won the 1982 Grammy for best vocal arrangement for two or more voices (arranger Gene Puerling).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/anightingalesanginberkeleysquare.htm' },
      wiki('A_Nightingale_Sang_in_Berkeley_Square'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 805. Is You Is or Is You Ain’t My Baby? ─────────────
  {
    id: 'is-you-is-or-is-you-aint-my-baby',
    rank: 805,
    title: 'Is You Is or Is You Ain’t My Baby?',
    year: 1943,
    music: ['Louis Jordan'],
    lyrics: ['Billy Austin'],
    origin: 'Written for Louis Jordan and his Tympany Five; released in June 1944 as the B-side of “G.I. Jive” (Decca 8659).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/isyouisorisyouaintmybaby.htm',
    firstRecording: {
      performer: 'Louis Jordan and His Tympany Five',
      recorded: '1943-10-04',
      certainty: 'documented',
      note: 'Wikipedia states that the song’s first recording, by Jordan, was made on October 4, 1943.',
    },
    facts: [
      'Jordan’s record reached No. 2 on the pop chart and No. 3 on the R&B chart.',
      'Bing Crosby and the Andrews Sisters recorded it on June 30, 1944 and took it to No. 2 during a 12-week chart stay.',
      'More than 130 artists are said to have recorded it; B.B. King and Dr. John won a 2001 Grammy for their version.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/isyouisorisyouaintmybaby.htm' },
      wiki('Is_You_Is_or_Is_You_Ain%27t_My_Baby'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 806. People Will Say We’re in Love ─────────────
  {
    id: 'people-will-say-were-in-love',
    rank: 806,
    title: 'People Will Say We’re in Love',
    year: 1943,
    music: ['Richard Rodgers'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Broadway musical Oklahoma! (1943); introduced by Alfred Drake and Joan Roberts.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/peoplewillsaywereinlove.htm',
    firstRecording: {
      performer: 'Bing Crosby and Trudy Erwin',
      recorded: '1943-08-23',
      certainty: 'earliest-known',
      note: 'Date from Wikipedia’s recordings section; the article does not say explicitly that it was the first recording, and earlier versions (e.g. the original-cast album) were not checked.',
    },
    facts: [
      'In Oklahoma! Curly and Laurey sing it to warn each other not to give away their feelings; it is reprised after their engagement.',
      'Three versions reached the US Top 40: Crosby and Erwin (No. 2), Frank Sinatra (No. 3) and the Ink Spots (No. 11).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/peoplewillsaywereinlove.htm' },
      wiki('People_Will_Say_We%27re_in_Love'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 807. Harlem Nocturne ─────────────
  {
    id: 'harlem-nocturne',
    rank: 807,
    title: 'Harlem Nocturne',
    year: 1943,
    music: ['Earle H. Hagen'],
    lyrics: ['Dick Rogers'],
    origin: 'Written for the Ray Noble orchestra, whose members Earle Hagen and Dick Rogers composed it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/harlemnocturne.htm',
    firstRecording: {
      performer: 'Ray Noble and His Orchestra (Jack Dumont, alto sax)',
      recorded: '1940',
      certainty: 'earliest-known',
      note: 'Columbia, 1940 (a 78 listing says September 1940); the exact session date was not found. The 1940 session predates the 1943 year JazzStandards.com gives (Wikipedia dates the composition 1939). One web page claims an earlier 1939 Ray Anthony recording, uncorroborated by any discography I read. No source read calls Noble’s the first recording.',
    },
    facts: [
      'Bandleader Randy Brooks adopted it as his theme song in 1940.',
      'The Viscounts’ version charted in 1959 and again in 1966.',
      'Bud Shank’s alto sax version was the theme of the Mike Hammer TV series (1958).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/harlemnocturne.htm' },
      wiki('Harlem_Nocturne'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 808. Blood Count ─────────────
  {
    id: 'blood-count',
    rank: 808,
    title: 'Blood Count',
    year: 1967,
    music: ['Billy Strayhorn'],
    lyrics: [],
    origin: 'Written in 1967 as the first movement of a never-finished North by Northwest Suite for Duke Ellington; originally titled “Blue Cloud”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/bloodcount.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1967-03',
      certainty: 'earliest-known',
      note: 'Per Wikipedia, the Ellington orchestra debuted it at a Carnegie Hall concert in March 1967, later issued by Pablo in 1975. The article does not call this the first recording, and the exact concert date was not checked, so treat as doubtful. The studio version (August 1967) is on …And His Mother Called Him Bill.',
    },
    facts: [
      'Strayhorn finished it while hospitalized with esophageal cancer; it was his last completed composition and he died on May 31, 1967.',
      'The other two planned movements, “Pavane” and “Up There”, were never completed.',
      'Elvis Costello wrote lyrics for it in 2002 under the title “My Flame Burns Blue”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/bloodcount.htm' },
      wiki('Blood_Count'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 809. The Flat Foot Floogie ─────────────
  {
    id: 'the-flat-foot-floogie',
    rank: 809,
    title: 'The Flat Foot Floogie',
    year: 1938,
    music: ['Slim Gaillard', 'Slam Stewart'],
    lyrics: ['Bud Green'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/theflatfootfloogie.htm',
    firstRecording: {
      performer: 'Slim and Slam (Slim Gaillard and Slam Stewart)',
      recorded: '1938',
      certainty: 'earliest-known',
      note: 'Sources I read disagree on the session: a search summary of UCSB DAHR gives 1938-01-19 (Columbia/ARC matrix, titled “Flat fleet floogie”), while Wikipedia and others give 1938-02-17 for the issued Vocalion 4021. Only the year is stated. No source read calls it the first recording.',
    },
    facts: [
      'Slim and Slam’s record was issued on Vocalion 4021 and recorded in early 1938; the lyric was reportedly changed to “floogie” after an objection to “floozie”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/theflatfootfloogie.htm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 810. Bloomdido ─────────────
  {
    id: 'bloomdido',
    rank: 810,
    title: 'Bloomdido',
    year: 1953,
    music: ['Charlie Parker'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/bloomdido.htm',
    firstRecording: {
      performer: 'Charlie Parker',
      recorded: '1950-06-06',
      certainty: 'earliest-known',
      note: 'Wikipedia says it was originally recorded on 6 June 1950 and issued on Clef’s Bird and Diz. Other earlier versions not searched. Note the session (1950) predates the 1953 year JazzStandards.com gives for the tune, which is likely a publication or release year.',
    },
    facts: [
      'It was issued on the Clef album Bird and Diz.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/bloomdido.htm' },
      wiki('Bloomdido'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 811. Everything but You ─────────────
  {
    id: 'everything-but-you',
    rank: 811,
    title: 'Everything but You',
    year: 1945,
    music: ['Duke Ellington', 'Harry James'],
    lyrics: ['Don George'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/everythingbutyou.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (vocal Joya Sherrill)',
      recorded: '1945-05-01',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix D5VB-0233, New York, May 1, 1945, issued on Victor 20-1697 (UCSB DAHR and a MacEwan University collection record, seen in search results). No earlier recording was found.',
    },
    facts: [
      'Ellington’s band recorded it for Victor on May 1, 1945, with Joya Sherrill singing.',
      'The music is credited jointly to Duke Ellington and bandleader Harry James, with lyrics by Don George.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/everythingbutyou.htm' },
      { label: 'UCSB DAHR: Victor matrix D5VB-0233', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300002165' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 812. At Sundown ─────────────
  {
    id: 'at-sundown',
    rank: 812,
    title: 'At Sundown',
    year: 1927,
    music: ['Walter Donaldson'],
    lyrics: ['Walter Donaldson'],
    origin: 'Foxtrot published in 1927 by Leo Feist.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/atsundown.htm',
    firstRecording: {
      performer: 'George Olsen and His Orchestra (Fran Frey, Bob Borger, Bob Rice, vocals)',
      recorded: '1927-02-04',
      certainty: 'earliest-known',
      note: 'Victor 20476, per Wikipedia, which does not call it the first recording.',
    },
    facts: [
      'Versions of the song reportedly sold over two million records in the late 1920s.',
      'It appeared in several movie musicals, including Love Me or Leave Me (1955) and The Fabulous Dorseys.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/atsundown.htm' },
      wiki('At_Sundown'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 813. Sugar Foot Stomp ─────────────
  {
    id: 'sugar-foot-stomp',
    rank: 813,
    title: 'Sugar Foot Stomp',
    year: 1926,
    music: ['King Oliver'],
    lyrics: ['King Oliver'],
    origin: 'Fletcher Henderson’s arrangement of King Oliver’s “Dippermouth Blues”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/sugarfootstomp.htm',
    firstRecording: {
      performer: 'King Oliver’s Creole Jazz Band (as “Dippermouth Blues”)',
      recorded: '1923-04-06',
      certainty: 'earliest-known',
      note: 'Recorded for Gennett as “Dippermouth Blues” (Wikipedia, which says it was first recorded then). The title Sugarfoot Stomp is Fletcher Henderson’s 1925-05-29 arrangement by Don Redman; JazzStandards.com dates the composition 1926, later than both recordings; this entry is a much earlier recording of the same Oliver tune under its original title.',
    },
    facts: [
      'It is a twelve-bar blues built on King Oliver’s pre-composed plunger-mute cornet solo, one of the most imitated of its day.',
      'Credit is disputed: some argue Louis Armstrong composed it; “Dippermouth” was his nickname.',
      'Fletcher Henderson’s 1925 recording (Louis Armstrong in the band) was added to the US National Recording Registry in 2023.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/sugarfootstomp.htm' },
      wiki('Dippermouth_Blues'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 814. Roll ’Em ─────────────
  {
    id: 'roll-em',
    rank: 814,
    title: 'Roll ’Em',
    year: 1938,
    music: ['Mary Lou Williams'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/rollem.htm',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra',
      recorded: '1937-07-07',
      certainty: 'earliest-known',
      note: 'Victor matrix PBS-09576, issued on Victor 25627 (UCSB DAHR via search result). JazzStandards.com dates the tune 1938; the DAHR session is earlier. Earliest dated recording found, not confirmed as first; Mary Lou Williams’s own earlier recording with Andy Kirk was not checked.',
    },
    facts: [
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/rollem.htm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 815. Heart and Soul ─────────────
  {
    id: 'heart-and-soul',
    rank: 815,
    title: 'Heart and Soul',
    year: 1938,
    music: ['Hoagy Carmichael'],
    lyrics: ['Frank Loesser'],
    origin: 'Film Thanks for the Memory (1938); sung by Bob Hope and Shirley Ross.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/heartandsoul.htm',
    firstRecording: {
      performer: 'Larry Clinton and His Orchestra (vocal Bea Wain)',
      recorded: '1938-09-01',
      certainty: 'documented',
      note: 'Sweep: Wikipedia says Clinton’s band with Bea Wain first recorded the song on September 1, 1938 (released September 21 on Victor 26046); UCSB DAHR dates Victor matrix BS-026690 to the same day in New York.',
    },
    facts: [
      'Larry Clinton’s record with Bea Wain reached No. 1 in 1939, ahead of charting versions by Eddy Duchin and Al Donahue.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/heartandsoul.htm' },
      { label: 'Wikipedia: Heart and Soul (1938 song)', url: 'https://en.wikipedia.org/wiki/Heart_and_Soul_(Frank_Loesser_and_Hoagy_Carmichael_song)' },
      { label: 'UCSB DAHR: Victor matrix BS-026690', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200033444' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 816. Sent for You Yesterday ─────────────
  {
    id: 'sent-for-you-yesterday',
    rank: 816,
    title: 'Sent for You Yesterday',
    year: 1938,
    music: ['Count Basie', 'Eddie Durham'],
    lyrics: ['Jimmy Rushing'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/sentforyouyesterday.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra (Jimmy Rushing, vocal)',
      recorded: '1938-02-16',
      certainty: 'earliest-known',
      note: 'Decca 1880, matrix 63286, New York, per UCSB DAHR (via search result). No source read calls it the first recording; credits vary (JazzStandards.com lists Basie, Durham and Rushing).',
    },
    facts: [
      'Full title is often given as “Sent for You Yesterday and Here You Come Today”.',
      'A live Basie-Rushing version from April 2, 1939 also survives.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/sentforyouyesterday.htm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 817. Two Sleepy People ─────────────
  {
    id: 'two-sleepy-people',
    rank: 817,
    title: 'Two Sleepy People',
    year: 1938,
    music: ['Hoagy Carmichael'],
    lyrics: ['Frank Loesser'],
    origin: 'Film Thanks for the Memory (1938); sung by Bob Hope and Shirley Ross.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/twosleepypeople.htm',
    firstRecording: {
      performer: 'Sammy Kaye and His Orchestra (vocal Charles Wilson)',
      recorded: '1938-09-19',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-027201, New York, September 19, 1938, issued on Victor 26067 (UCSB DAHR, seen in search results), nine days after Carmichael wrote the song. Later 1938 versions: Kay Kyser (October 11, per 45worlds), Lou Bring with Jean Sablon (October 12), Fats Waller (October 13), Bob Crosby (October 20), and Bob Hope and Shirley Ross (November 23).',
    },
    facts: [
      'Hoagy Carmichael wrote it in 1938 as a follow-up to “Thanks for the Memory”.',
      '1938 hit versions included Fats Waller’s (the most popular), Sammy Kaye, Kay Kyser, Bob Crosby and Lawrence Welk.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/twosleepypeople.htm' },
      wiki('Two_Sleepy_People'),
      { label: 'UCSB DAHR: Victor matrix BS-027201', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200033714' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 818. The Best Things in Life Are Free ─────────────
  {
    id: 'the-best-things-in-life-are-free',
    rank: 818,
    title: 'The Best Things in Life Are Free',
    year: 1927,
    music: ['Ray Henderson'],
    lyrics: ['B.G. DeSylva', 'Lew Brown'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/thebestthingsinlifearefree.htm',
    firstRecording: {
      performer: 'George Olsen and His Music',
      recorded: '1927-08-18',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BVE-39473, Camden, August 18, 1927, issued on Victor 20872 in November 1927 (UCSB DAHR, seen in search results), before Good News opened on Broadway. Frank Black’s Brunswick followed on September 20, 1927.',
    },
    facts: [
      'It was written for the 1927 musical Good News, and its first chart success came that year with records by George Olsen and Frank Black.',
      'It became the title of the 1956 film about its songwriters, DeSylva, Brown and Henderson.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/thebestthingsinlifearefree.htm' },
      { label: 'Wikipedia: The Best Things in Life Are Free', url: 'https://en.wikipedia.org/wiki/The_Best_Things_in_Life_Are_Free_(Ray_Henderson_song)' },
      { label: 'UCSB DAHR: Victor matrix BVE-39473', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800013725' },
      { label: 'UCSB DAHR: Brunswick matrix E24484-E24487', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000224732' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 819. What Will I Tell My Heart ─────────────
  {
    id: 'what-will-i-tell-my-heart',
    rank: 819,
    title: 'What Will I Tell My Heart',
    year: 1937,
    music: ['Peter Tinturin', 'Jack Lawrence'],
    lyrics: ['Peter Tinturin', 'Jack Lawrence'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/whatwillitellmyheart.htm',
    firstRecording: {
      performer: 'Andy Kirk and His Twelve Clouds of Joy (vocal Pha Terrell)',
      recorded: '1936-12-09',
      certainty: 'earliest-known',
      note: 'Sweep: Decca matrix 61465, December 9, 1936, issued on Decca 1085 (UCSB DAHR, seen in search results); SecondHandSongs, also seen only in search results, lists it as the first recording. Dolly Dawn (1937-01-27) and Guy Lombardo (February 1937) followed.',
    },
    facts: [
      'Andy Kirk’s band recorded it for Decca in December 1936, with Pha Terrell singing.',
      'Dolly Dawn and Guy Lombardo’s Royal Canadians both recorded it for Victor early in 1937.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/whatwillitellmyheart.htm' },
      { label: 'UCSB DAHR: Decca matrix 61465', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000289578' },
      { label: 'UCSB DAHR: Jack Lawrence', url: 'https://adp.library.ucsb.edu/names/106198' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────── 820. Lament ─────────────
  {
    id: 'lament',
    rank: 820,
    title: 'Lament',
    year: 1954,
    music: ['J. J. Johnson'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-8/lament.htm',
    firstRecording: {
      performer: 'J. J. Johnson and Kai Winding',
      recorded: '1954-08-24',
      certainty: 'documented',
      note: 'Sweep: Kalamu says Johnson first recorded “Lament” in 1954 on a session with Kai Winding; jazzdisco.org dates that first Jay & Kai session to August 24, 1954 at Van Gelder Studio, Hackensack, with Billy Bauer, Charles Mingus and Kenny Clarke (Savoy). The Frémeaux booklet gives the same date in its discography but says August 23 in its text.',
    },
    facts: [
      'Johnson first recorded it in August 1954 at his first two-trombone session with Kai Winding, a pairing arranged by producer Ozzie Cadena.',
      'It is counted among Johnson’s best-known compositions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-8/lament.htm' },
      { label: 'Kalamu: Lament mixtape', url: 'https://www.kalamu.com/bol/?p=1288' },
      { label: 'jazzdisco.org: Van Gelder Studio 1954', url: 'https://www.jazzdisco.org/van-gelder-studio/discography-1954/' },
      { label: 'Frémeaux: J.J. Johnson Quintessence booklet', url: 'https://www.fremeaux.com/img/cms/Livret%20JJ%20Johnson%20Quintessence%20FA3072.pdf' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
