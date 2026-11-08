// Swingster catalog, tunes #31–#40 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page, with a few details
//   from ClassicJazzStandards.com (CJS) and Wikipedia.
// - firstRecording dates are ORIGINAL session dates, never reissue dates. They come from CJS, the UCSB
//   Discography of American Historical Recordings (DAHR), Wikipedia and originals.be. Where sources disagree,
//   the date is given only to the precision they agree on, and the note explains the disagreement.
// - The shared Spotify app was rate-limited (search banned for ~23 hours) before any track for this batch
//   could be matched, so every song's recordings list is still empty. The researched candidate versions,
//   with session dates, sources, likely Spotify albums and expected track lengths, are listed under
//   "Pending Spotify match" in research/first-recordings-031-040.md.
// - research/first-recordings-031-040.md records the evidence and conflicts behind every firstRecording.

import type { Song } from '../catalog.ts';
import { cjs, js, JS, wiki } from './helpers.ts';

const DAHR = (label: string, url: string) => ({ label: `UCSB Discography of American Historical Recordings (${label})`, url });
const ORIGINALS = (id: number) => ({ label: 'originals.be (first recordings)', url: `https://www.originals.be/en/originals/${id}` });

export const songs: Song[] = [
  // ───────────────────────────── 31. Sophisticated Lady ─────────────────────────────
  {
    id: 'sophisticated-lady',
    rank: 31,
    title: 'Sophisticated Lady',
    year: 1933,
    music: ['Duke Ellington'],
    lyrics: ['Irving Mills', 'Mitchell Parish'],
    origin: 'Written by Ellington as an instrumental and introduced on record by his orchestra in 1933; the lyrics were added afterwards.',
    jazzStandardsUrl: JS('sophisticatedlady'),
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1933-02-15',
      certainty: 'earliest-known',
      note: 'JazzStandards.com and Wikipedia both say Ellington’s orchestra introduced the tune on record in 1933. He recorded it twice that year: for Columbia on February 15 and again on May 16 (Brunswick 6600), and the May version was the chart hit.',
    },
    facts: [
      'Ellington’s 1933 record reached No. 3 on the pop charts and stayed there for 16 weeks.',
      'Trombonist Lawrence Brown said he wrote part of the opening strain and that Otto “Toby” Hardwick supplied the bridge, but neither man was credited when the song was published.',
      'It turned into one of Ellington’s biggest earners, helping fill his royalty statements for decades.',
      'Otto Preminger first wanted it as the theme for his film Laura; David Raksin objected and wrote “Laura” instead.',
      'Ellington wrote that George Gershwin once said he wished he had written its bridge.',
    ],
    sources: [js('sophisticatedlady'), cjs('sophisticated-lady'), wiki('Sophisticated_Lady')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 32. Ain't Misbehavin' ─────────────────────────────
  {
    id: 'aint-misbehavin',
    rank: 32,
    title: 'Ain’t Misbehavin’',
    year: 1929,
    music: ['Fats Waller', 'Harry Brooks'],
    lyrics: ['Andy Razaf'],
    origin: 'The revue Connie’s Hot Chocolates at Connie’s Inn in Harlem (1929), which moved to Broadway’s Hudson Theatre on June 20, 1929 as Hot Chocolates.',
    jazzStandardsUrl: JS('aintmisbehavin'),
    firstRecording: {
      performer: 'The Charleston Chasers (Eva Taylor, vocal)',
      recorded: '1929-06-28',
      certainty: 'documented',
      note: 'originals.be calls it the oldest recording, made about a week after the show opened, and SongsWithEarlierHistories calls it the first release. DAHR dates the Columbia session June 28, 1929; one blog list gives July 28. Leo Reisman’s Victor record (July 9) was the first to chart.',
    },
    facts: [
      'Waller and Razaf later told different stories about where they wrote it, but both said it took them only about 45 minutes.',
      'Louis Armstrong made his Broadway debut in Hot Chocolates, playing the song as a trumpet solo during the intermission.',
      'Six different recordings of it were hits in 1929; Leo Reisman’s orchestra had the biggest, reaching No. 2.',
      'Waller’s 1929 piano solo record entered the Grammy Hall of Fame in 1984.',
      'It gave its name to the 1978 Broadway revue of Waller’s music, which won the Tony Award for Best Musical.',
    ],
    sources: [
      js('aintmisbehavin'),
      cjs('ain-t-misbehavin'),
      wiki('Ain%27t_Misbehavin%27_(song)'),
      DAHR('Columbia matrix W148762', 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000038320'),
      ORIGINALS(51),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 33. Night and Day ─────────────────────────────
  {
    id: 'night-and-day',
    rank: 33,
    title: 'Night and Day',
    year: 1932,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Gay Divorce (opened November 29, 1932, at the Ethel Barrymore Theatre), introduced by Fred Astaire and Claire Luce.',
    jazzStandardsUrl: JS('nightandday'),
    firstRecording: {
      performer: 'Leo Reisman and His Orchestra (Fred Astaire, vocal)',
      recorded: '1932-11-22',
      certainty: 'earliest-known',
      note: 'Recorded for Victor a week before Gay Divorce opened. No source calls it the first recording outright, but it is the earliest dated one found (CJS, Wikipedia).',
    },
    facts: [
      'Fred Astaire introduced it on stage, and his record with Leo Reisman’s orchestra held No. 1 for ten weeks.',
      'Its 48-bar chorus is much longer than the usual 32-bar popular song, and the verse repeats a single note over and over.',
      'Porter’s inspiration is disputed: one story credits a sound heard in Morocco, another a dripping drainpipe at a party in Newport.',
      'When the show was filmed in 1934 as The Gay Divorcee, this was the only song from the stage score that was kept.',
      'It was Frank Sinatra’s first hit under his own name; many jazz players, Bill Evans among them, open it with a Latin feel before swinging.',
    ],
    sources: [js('nightandday'), cjs('night-and-day'), wiki('Night_and_Day_(song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 34. After You've Gone ─────────────────────────────
  {
    id: 'after-youve-gone',
    rank: 34,
    title: 'After You’ve Gone',
    year: 1918,
    music: ['Turner Layton'],
    lyrics: ['Henry Creamer'],
    origin: 'Introduced by Al Jolson in 1918 at New York’s Winter Garden Theatre.',
    jazzStandardsUrl: JS('afteryouvegone'),
    firstRecording: {
      performer: 'Henry Burr and Albert Campbell',
      recorded: '1918-04',
      certainty: 'earliest-known',
      note: 'Columbia A2582. DAHR dates the session April 29, 1918, while another source gives April 18, so only the month is stored. Marion Harris recorded it for Victor on July 22, 1918, and hers became the No. 1 hit.',
    },
    facts: [
      'It was first conceived as a ballad, but jazz musicians usually play it fast.',
      'It is one of the very few songs from before 1920 that carried over into the swing era and beyond.',
      'Marion Harris’s 1918 record was the big hit, spending three weeks at No. 1 in early 1919.',
      'Benny Goodman’s trio, Lionel Hampton and Django Reinhardt’s Quintette du Hot Club de France all had hit versions in the 1930s.',
      'Art Pepper based his signature tune “Straight Life”, which became the title of his autobiography, loosely on its chords.',
    ],
    sources: [
      js('afteryouvegone'),
      cjs('after-you-ve-gone'),
      wiki('After_You%27ve_Gone_(song)'),
      DAHR('Columbia matrix 77800', 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000025581'),
      ORIGINALS(9290),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 35. Laura ─────────────────────────────
  {
    id: 'laura',
    rank: 35,
    title: 'Laura',
    year: 1945,
    music: ['David Raksin'],
    lyrics: ['Johnny Mercer'],
    origin: 'Title theme of Otto Preminger’s film Laura (released October 11, 1944); Mercer’s lyrics were added after the film came out.',
    jazzStandardsUrl: JS('laura'),
    firstRecording: {
      performer: 'Woody Herman and His Orchestra (Woody Herman, vocal)',
      recorded: '1945-02-19',
      certainty: 'earliest-known',
      note: 'Columbia 36785; the earliest dated commercial record found (CJS, 45worlds). The film soundtrack (1944) is not counted. JazzStandards.com credits Don Byas with the first recording, for the American label, but CJS dates Byas’s session September 6, 1945, months after Herman’s.',
    },
    facts: [
      'Preminger originally wanted Ellington’s “Sophisticated Lady” for the film; Raksin was given one weekend to come up with something better.',
      'Raksin said the melody came to him after he read a farewell letter from his wife.',
      'The theme runs through almost the whole film, and the characters even talk about it.',
      'Five recordings charted in 1945; Woody Herman’s sold a million copies.',
      'Charlie Parker’s 1950 version with strings became one of its most famous jazz readings.',
    ],
    sources: [js('laura'), cjs('laura'), wiki('Laura_(1945_song)'), ORIGINALS(3598)],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 36. Lush Life ─────────────────────────────
  {
    id: 'lush-life',
    rank: 36,
    title: 'Lush Life',
    year: 1949,
    music: ['Billy Strayhorn'],
    lyrics: ['Billy Strayhorn'],
    origin: 'Written by Strayhorn as a teenager in Pittsburgh in the 1930s; first performed in public at Carnegie Hall on November 13, 1948, and published in 1949.',
    jazzStandardsUrl: JS('lushlife'),
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra (Kay Davis, vocal; Billy Strayhorn, piano)',
      recorded: '1948-11-13',
      certainty: 'documented',
      note: 'Recorded live at Carnegie Hall and not issued until 1991 (Vintage Jazz Classics). JazzStandards.com calls it the first documented performance and originals.be lists it as the original. The first studio record was Nat King Cole’s, made March 29, 1949 for Capitol.',
    },
    facts: [
      'Strayhorn started it at about 18, while working at a drugstore in Pittsburgh, and kept refining it for years without planning to publish it.',
      'It, along with “Something to Live For”, helped persuade Duke Ellington to hire Strayhorn in 1939.',
      'Strayhorn disliked Nat King Cole’s 1949 record, partly because Cole got some of the words wrong.',
      'Ellington himself never performed it.',
      'John Coltrane’s 1963 album with singer Johnny Hartman made it one of the best-known jazz ballad recordings.',
    ],
    sources: [js('lushlife'), wiki('Lush_Life_(jazz_song)'), ORIGINALS(3945)],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 37. Sweet Lorraine ─────────────────────────────
  {
    id: 'sweet-lorraine',
    rank: 37,
    title: 'Sweet Lorraine',
    year: 1928,
    music: ['Cliff Burwell'],
    lyrics: ['Mitchell Parish'],
    origin: 'Published in 1928 by Mills Music as a popular song.',
    jazzStandardsUrl: JS('sweetlorraine'),
    firstRecording: {
      performer: 'The Radiolites',
      recorded: '1928-05-18',
      certainty: 'earliest-known',
      note: 'Columbia 1432-D, a dance-band record; DAHR dates the session May 18, 1928. Lou Gold’s orchestra followed on May 28 and Rudy Vallée made a Victor test on June 4. Jimmie Noone’s Apex Club Orchestra recorded the best-known early jazz version that August.',
    },
    facts: [
      'It was composer Cliff Burwell’s only hit and lyricist Mitchell Parish’s first.',
      'Nat King Cole heard Jimmie Noone play it in Chicago as a teenager; in 1938 a club patron’s request that he sing it helped turn the pianist into a singer.',
      'Teddy Wilson’s 1935 record was its only chart entry of the era, reaching No. 17.',
      'Sidney Bechet and Muggsy Spanier recorded a celebrated version in 1940 for the Hot Record Society.',
    ],
    sources: [
      js('sweetlorraine'),
      cjs('sweet-lorraine'),
      wiki('Sweet_Lorraine'),
      DAHR('Columbia matrix W146307', 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000036020'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 38. Don't Blame Me ─────────────────────────────
  {
    id: 'dont-blame-me',
    rank: 38,
    title: 'Don’t Blame Me',
    year: 1932,
    music: ['Jimmy McHugh'],
    lyrics: ['Dorothy Fields'],
    origin: 'Introduced by Walter Woolf King in the Chicago production of the revue Clowns in Clover (1932); reused in the 1933 MGM film Dinner at Eight.',
    jazzStandardsUrl: JS('dontblameme'),
    firstRecording: {
      performer: 'Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal)',
      recorded: '1933-06-07',
      certainty: 'earliest-known',
      note: 'Brunswick. CJS gives the date and originals.be calls it the oldest Brunswick recording. Rudy Vallée (July 7, 1933) and Leo Reisman (July 11, 1933) followed on Victor; no 1932 recording was found.',
    },
    facts: [
      'Fields and McHugh added it to the Chicago run of a London revue, then reused it in the film Dinner at Eight, which is why it is often wrongly said to come from the film.',
      'Ethel Waters had a 1933 hit with it, backed by Bunny Berigan and the Dorsey brothers.',
      'Teddy Wilson’s 1937 piano solo revived it as a jazz tune.',
      'Charlie Parker’s 1947 ballad recording for Dial is often called the definitive jazz version.',
      'The Everly Brothers took it back onto the pop charts in 1961.',
    ],
    sources: [
      js('dontblameme'),
      cjs('don-t-blame-me'),
      DAHR('Victor matrix BS-76619', 'https://adp.library.ucsb.edu/index.php/matrix/refer/800041823'),
      ORIGINALS(1405),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 39. Cherokee ─────────────────────────────
  {
    id: 'cherokee',
    rank: 39,
    title: 'Cherokee (Indian Love Song)',
    year: 1938,
    music: ['Ray Noble'],
    lyrics: ['Ray Noble'],
    origin: 'First of the five movements of Ray Noble’s Indian Suite (1938).',
    jazzStandardsUrl: JS('cherokee'),
    firstRecording: {
      performer: 'Ray Noble and His Orchestra',
      recorded: '1938-10-08',
      certainty: 'earliest-known',
      note: 'Recorded by the composer’s own band for Brunswick (CJS); originals.be also lists Noble’s 1938 record as the original. No source states outright that nothing earlier exists.',
    },
    facts: [
      'Billy May’s arrangement for Charlie Barnet made it a hit in 1939, and Barnet later turned it into his theme, “Redskin Rhumba”.',
      'Its fast-moving bridge, which passes through several distant keys, made it a test piece for improvisers.',
      'Charlie Parker practised it in every key and built his 1945 “Ko-Ko” on its chords.',
      'Sarah Vaughan’s 1955 recording was the first by a woman singer, with the lyric partly rewritten.',
      'Gerry Mulligan wrote “Noblesse” in tribute to Ray Noble.',
    ],
    sources: [js('cherokee'), cjs('cherokee-indian-love-song'), wiki('Cherokee_(Ray_Noble_song)'), ORIGINALS(14459)],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 40. Night in Tunisia ─────────────────────────────
  {
    id: 'night-in-tunisia',
    rank: 40,
    title: 'Night in Tunisia',
    year: 1942,
    music: ['Dizzy Gillespie', 'Frank Paparelli'],
    lyrics: ['Jon Hendricks'],
    origin: 'Written by Gillespie in 1942 at the piano; first recorded under the title “Interlude”.',
    jazzStandardsUrl: JS('nightintunisia'),
    firstRecording: {
      performer: 'Sarah Vaughan (as “Interlude”, with Dizzy Gillespie)',
      recorded: '1944-12-31',
      certainty: 'documented',
      note: 'Continental label, issued 1946. JazzStandards.com calls it the first recording. Wikipedia also mentions a live recording by the Gillespie–Pettiford quintet at the Onyx Club in January 1944, but we found no issue or discography entry to confirm it.',
    },
    facts: [
      'Gillespie called the tune “Interlude” and said someone else came up with the exotic title.',
      'Frank Paparelli shares the composer credit, but Gillespie said Paparelli only transcribed it for publication.',
      'Its bass line avoids the usual walking quarter notes, and each chorus ends with a written interlude and a four-bar break for the next soloist.',
      'Charlie Parker’s famous alto break on the 1946 Dial recording became part of the tune’s lore.',
      'Gillespie’s 1946 Victor recording was inducted into the Grammy Hall of Fame in 2004.',
    ],
    sources: [js('nightintunisia'), wiki('A_Night_in_Tunisia')],
    // TODO pending Spotify match
    recordings: [],
  },
];
