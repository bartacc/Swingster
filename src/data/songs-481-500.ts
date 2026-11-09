// Swingster catalog, tunes #481–#500 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub for these tunes (credits and audio samples), so the "facts" are
//   paraphrased from Wikipedia (and ClassicJazzStandards.com for #487).
// - Recording dates are ORIGINAL session dates, never reissue dates; sources are Wikipedia and UCSB DAHR.
//   Where sources disagree or no session date was found, the date is shortened and explained in the note.
// - Spotify matching has not been done: every song's recordings list is empty. The researched candidate
//   versions are listed under "Pending Spotify match" in research/first-recordings-481-500.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 481. My Man’s Gone Now ─────────────────────────────
  {
    id: 'my-mans-gone-now',
    rank: 481,
    title: 'My Man’s Gone Now',
    year: 1935,
    music: ['George Gershwin'],
    lyrics: ['DuBose Heyward'],
    origin: 'Aria from the opera Porgy and Bess (1935); sung by Serena in the original production by Ruby Elzy.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/mymansgonenow.htm',
    firstRecording: {
      performer: 'Helen Jepson (Nathaniel Shilkret, conductor)',
      recorded: '1935-10-31',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix CS-95683-2, October 31, 1935 (DAHR), issued on Victor 11881 in the album Highlights from Porgy and Bess. Ruby Elzy, who sang it on stage, did not record it then; Anne Brown’s Decca version dates from 1940. No source calls Jepson’s the first recording.',
    },
    facts: [
      'Serena sings it in Porgy and Bess after her husband Robbins is killed, making it a lament rather than a love song.',
      'Ruby Elzy sang it in the original 1935 production; Ella Fitzgerald, Leontyne Price, Nina Simone and Sarah Vaughan are among the singers who later recorded it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/mymansgonenow.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/My_Man%27s_Gone_Now' },
      { label: 'DAHR: Victor matrix CS-95683 (Helen Jepson)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200022072' },
      { label: 'Wikipedia: Highlights from Porgy and Bess', url: 'https://en.wikipedia.org/wiki/Highlights_from_Porgy_and_Bess' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 482. Runnin’ Wild ─────────────────────────────
  {
    id: 'runnin-wild',
    rank: 482,
    title: 'Runnin’ Wild',
    year: 1922,
    music: ['Arthur Harrington Gibbs'],
    lyrics: ['Joe Grey', 'Leo Wood'],
    origin: 'Popular song of 1922, written for dance bands of the early jazz age.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/runninwild.htm',
    firstRecording: {
      performer: 'Original Memphis Five',
      recorded: '1922',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: the Original Memphis Five for Plaza/Regal (DAHR: about November–December 1922; Wikipedia: December 1922). Isabelle Patricola with the Virginians recorded it for Victor on 1922-12-27 (Wikipedia), so the order within late 1922 is not certain. No source calls either one the first.',
    },
    facts: [
      'The tune was written and first recorded in 1922, and dance bands such as Ted Lewis’s made it a hit in 1922–23.',
      'Its bouncy, driving melody made it a favourite with swing-era groups; Jimmie Lunceford, Duke Ellington and the Benny Goodman Quartet all recorded it in the 1930s.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/runninwild.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Runnin%27_Wild_(1922_song)' },
      { label: 'UCSB DAHR: Plaza matrix 5025, Original Memphis Five', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000488090' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 483. Anthropology ─────────────────────────────
  {
    id: 'anthropology',
    rank: 483,
    title: 'Anthropology',
    year: 1946,
    music: ['Charlie Parker', 'Dizzy Gillespie'],
    lyrics: [],
    origin: 'Bebop contrafact on the chord changes of “I Got Rhythm”; first recorded as “Thriving from a Riff.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/anthropology.htm',
    firstRecording: {
      performer: 'Charlie Parker',
      recorded: '1945-11-26',
      certainty: 'documented',
      note: 'Recorded under the title “Thriving from a Riff” by an ensemble led by Parker (Miles Davis, Sadik Hakim, Curley Russell, Milt Jackson, Max Roach), per Wikipedia, which calls it the first recording.',
    },
    facts: [
      'It is a contrafact built on the harmony of “I Got Rhythm,” and it was originally known as “Thriving from a Riff” or “Thriving on a Riff.”',
      'Parker said in 1949 that Gillespie had no part in writing it and that others added the trumpeter as co-composer.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/anthropology.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Anthropology_(composition)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 484. Misterioso ─────────────────────────────
  {
    id: 'misterioso',
    rank: 484,
    title: 'Misterioso',
    year: 1948,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Monk composition first recorded for Blue Note in 1948 with Milt Jackson on vibraphone.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/misterioso.htm',
    firstRecording: {
      performer: 'Thelonious Monk Quintet (with Milt Jackson)',
      recorded: '1948-07-02',
      certainty: 'documented',
      note: 'Wikipedia’s list of Monk compositions gives July 2, 1948 (Apex Studios, New York) as its first recording; the Genius of Modern Music article gives the same date and personnel (Jackson, Monk, John Simmons, Shadow Wilson). Issued on Blue Note 560 (with “Humph”) and later on Milt Jackson and the Thelonious Monk Quintet.',
    },
    facts: [
      'It was the first 12-bar blues that Monk wrote.',
      'The 1958 live album Misterioso, from the Five Spot Café, took its title from the tune and is a famous document of the Monk quartet with Johnny Griffin.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/misterioso.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_compositions_by_Thelonious_Monk' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Misterioso_(Thelonious_Monk_album)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 485. When the Sun Comes Out ─────────────────────────────
  {
    id: 'when-the-sun-comes-out',
    rank: 485,
    title: 'When the Sun Comes Out',
    year: 1941,
    music: ['Harold Arlen'],
    lyrics: ['Ted Koehler'],
    origin: 'Stand-alone Arlen and Koehler song of 1941, introduced by Helen O’Connell with the Jimmy Dorsey Orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/whenthesuncomesout.htm',
    firstRecording: {
      performer: 'Jimmy Dorsey and His Orchestra (Helen O’Connell, vocal)',
      recorded: '1941',
      certainty: 'earliest-known',
      note: 'Wikipedia says O’Connell introduced it in 1941 with the Dorsey orchestra (Decca 3657A); the session date was not found. “Introduced by” is not a statement that this was the first recording, so the label is earliest-known. Benny Goodman’s Columbia 36209 with Helen Forrest is also 1941.',
    },
    facts: [
      'It was written in 1941 as an independent song, not for a show or film.',
      'Barbra Streisand recorded it in October 1962 for a rare promotional single and again in 1963 for her second album.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/whenthesuncomesout.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/When_the_Sun_Comes_Out' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 486. Am I Blue ─────────────────────────────
  {
    id: 'am-i-blue',
    rank: 486,
    title: 'Am I Blue',
    year: 1929,
    music: ['Harry Akst'],
    lyrics: ['Grant Clarke'],
    origin: 'Film song of 1929; Ethel Waters sang it in the Warner Bros. talkie On with the Show.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/amiblue.htm',
    firstRecording: {
      performer: 'Ethel Waters',
      recorded: '1929',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found; a search snippet from SecondHandSongs suggested May 1929, not confirmed on the page. Waters introduced the song in the film On with the Show (1929). Not verified as the very first record release; no source calls it the first recording.',
    },
    facts: [
      'The song appeared in four films in 1929, most prominently with Ethel Waters in On with the Show.',
      'Waters’s 1929 recording was inducted into the Grammy Hall of Fame in 2007.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/amiblue.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Am_I_Blue%3F' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 487. I’ve Got a Crush on You ─────────────────────────────
  {
    id: 'ive-got-a-crush-on-you',
    rank: 487,
    title: 'I’ve Got a Crush on You',
    year: 1930,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Written for the Broadway musical Treasure Girl (1928); reused in the revised Strike Up the Band (1930).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/ivegotacrushonyou.htm',
    firstRecording: {
      performer: 'Lee Wiley (with Fats Waller and the Max Kaminsky Orchestra)',
      recorded: '1939-11-13',
      certainty: 'earliest-known',
      note: 'CJS’s earliest dated recording; CJS does not name a first recording. The song dates from Treasure Girl (1928), so an earlier record may exist but none was found.',
    },
    facts: [
      'It is the only Gershwin song used in two different Broadway musicals: Treasure Girl (1928) and Strike Up the Band (1930).',
      'It was not widely popular until Lee Wiley recorded it as a ballad in 1939; the original was an up-tempo dance number.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/ivegotacrushonyou.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I%27ve_Got_a_Crush_on_You' },
      { label: 'ClassicJazzStandards.com (recording dates)', url: 'https://www.classicjazzstandards.com/songs/i-ve-got-a-crush-on-you/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 488. Parker’s Mood ─────────────────────────────
  {
    id: 'parkers-mood',
    rank: 488,
    title: 'Parker’s Mood',
    year: 1948,
    music: ['Charlie Parker'],
    lyrics: [],
    origin: 'Slow blues improvised by Parker at a 1948 Savoy session; vocalese lyrics later added by King Pleasure and Eddie Jefferson.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/parkersmood.htm',
    firstRecording: {
      performer: 'Charlie Parker',
      recorded: '1948-09-18',
      certainty: 'documented',
      note: 'Wikipedia describes the Savoy session of September 18, 1948 (John Lewis, Curley Russell, Max Roach) as the original recording; three complete takes were made.',
    },
    facts: [
      'Parker improvised the blues on the spot at the 1948 session; five takes were made, two of them false starts.',
      'King Pleasure wrote vocalese lyrics for it in 1953, and Eddie Jefferson later wrote a version called “Bless My Soul.”',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/parkersmood.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Parker%27s_Mood' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 489. Manhattan ─────────────────────────────
  {
    id: 'manhattan',
    rank: 489,
    title: 'Manhattan',
    year: 1925,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Revue The Garrick Gaieties (1925), Theatre Guild benefit that became a hit; sung by Sterling Holloway and June Cochran.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/manhattan.htm',
    firstRecording: {
      performer: 'Ben Selvin and His Orchestra',
      recorded: '1925',
      certainty: 'earliest-known',
      note: 'A search snippet describes a 1925 Ben Selvin recording as an early hit; session date and whether it was the earliest were not verified. No source calls it the first recording.',
    },
    facts: [
      'Rodgers and Hart wrote it for the Garrick Gaieties, a Theatre Guild fund-raising revue; the song stopped the show and helped turn it into a 211-performance run.',
      'The lyric turns cheap or unpleasant sights, such as the subway in summer, into romantic delights.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/manhattan.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Manhattan_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 490. Manteca ─────────────────────────────
  {
    id: 'manteca',
    rank: 490,
    title: 'Manteca',
    year: 1948,
    music: ['Dizzy Gillespie', 'Chano Pozo', 'Gil Fuller'],
    lyrics: [],
    origin: 'Afro-Cuban jazz piece written for Dizzy Gillespie’s big band; premiered at Carnegie Hall on September 29, 1947.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/manteca.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie and His Orchestra (Chano Pozo, congas and vocal)',
      recorded: '1947-12',
      certainty: 'earliest-known',
      note: 'Studio recording for RCA Victor. DAHR gives December 30, 1947 (Victor 20-3023) but Wikipedia says December 22, so only the month is used. JazzStandards.com dates the tune 1948 (release year). Studio recording, not the Carnegie Hall premiere.',
    },
    facts: [
      'It is among the earliest foundational Afro-Cuban jazz tunes and the first clave-based tune to become a jazz standard.',
      'Chano Pozo composed the layered rhythm figures of the A section, Gillespie wrote the bridge, and Gil Fuller arranged the horn lines.',
      'The Library of Congress added the recording to the National Recording Registry in 2004.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/manteca.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Manteca_(song)' },
      { label: 'UCSB DAHR: Victor matrix D7VB-3080', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300010806' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 491. If Dreams Come True ─────────────────────────────
  {
    id: 'if-dreams-come-true',
    rank: 491,
    title: 'If Dreams Come True',
    year: 1934,
    music: ['Benny Goodman', 'Edgar Sampson'],
    lyrics: ['Irving Mills'],
    origin: 'Swing-era tune by Edgar Sampson, first recorded by Chick Webb’s orchestra under the title “When Dreams Come True.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/ifdreamscometrue.htm',
    firstRecording: {
      performer: 'Chick Webb’s Savoy Orchestra',
      recorded: '1934-01-15',
      certainty: 'earliest-known',
      note: 'Recorded for Columbia (W152686) as “When Dreams Come True,” per a DAHR snippet seen via search (page not opened). Benny Goodman’s Victor version (BS-017454) is 1937-12-03. No source calls Webb’s record the first.',
    },
    facts: [
      'Edgar Sampson, the Webb band’s saxophonist and arranger, also wrote “Stompin’ at the Savoy” and “Don’t Be That Way.”',
      'Goodman featured it, with Sampson’s arrangement, at his 1938 Carnegie Hall concert.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/ifdreamscometrue.htm' },
      { label: 'UCSB DAHR: Edgar Sampson', url: 'https://adp.library.ucsb.edu/names/107270' },
      { label: 'UCSB DAHR: Victor matrix BS-017454', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200030343' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 492. Old Folks at Home ─────────────────────────────
  {
    id: 'old-folks-at-home',
    rank: 492,
    title: 'Old Folks at Home',
    year: 1851,
    music: ['Stephen Foster'],
    lyrics: ['Stephen Foster'],
    origin: 'Minstrel song by Stephen Foster, commissioned in 1851 by E. P. Christy for Christy’s Minstrels; also known as “Swanee River.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/oldfolksathome.htm',
    firstRecording: {
      performer: 'A. C. Weaver',
      recorded: '1895-03-30',
      certainty: 'earliest-known',
      note: 'Sweep: Berliner matrix 164, take of March 30, 1895 (DAHR, baritone; DAHR marks the date and place as unconfirmed and says it may be the first take). George J. Gaskin remade the same number on October 14, 1896. It is the earliest dated recording found; undated 1890s cylinders (e.g. Vess Ossman’s Edison banjo solo) also exist. No source calls it the first.',
    },
    facts: [
      'Christy asked to be credited as creator on early sheet music, so Foster made little direct profit from the hit.',
      'Foster asked his brother for a two-syllable southern river name and settled on the Suwannee; he never visited it.',
      'Florida adopted the song as its state song in 1935.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/oldfolksathome.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Old_Folks_at_Home' },
      { label: 'DAHR: Berliner matrix 164', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000147829' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 493. Panama ─────────────────────────────
  {
    id: 'panama',
    rank: 493,
    title: 'Panama',
    year: 1911,
    music: ['William H. Tyers'],
    lyrics: [],
    origin: 'Published as “Panama, a Characteristic Novelty” by William H. Tyers; a New Orleans traditional jazz standard.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/panama.htm',
    firstRecording: {
      performer: 'Friars Society Orchestra (New Orleans Rhythm Kings)',
      recorded: '1922',
      certainty: 'earliest-known',
      note: 'Wikipedia lists this 1922 record as the earliest dated recording; it also mentions an undated Johnny De Droit recording (another source says March 15, 1924) that might be earlier. Not to be confused with the 1904 “Panama Rag.”',
    },
    facts: [
      'Wikipedia gives 1911 in its infobox but 1912 in its text for publication.',
      'The well-known trumpet variation is credited to Manuel Manetta, who passed it to Emmett Hardy and Red Allen.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/panama.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Panama_(jazz_standard)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 494. Pannonica ─────────────────────────────
  {
    id: 'pannonica',
    rank: 494,
    title: 'Pannonica',
    year: 1956,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Ballad dedicated to Baroness Pannonica de Koenigswarter, Monk’s patron; first recorded for the album Brilliant Corners.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/pannonica.htm',
    firstRecording: {
      performer: 'Thelonious Monk',
      recorded: '1956-10-09',
      certainty: 'documented',
      note: 'Wikipedia’s list of Monk compositions gives October 9, 1956 (Brilliant Corners, Riverside) as its first recording.',
    },
    facts: [
      'It is a 33-bar AABA ballad written around the summer of 1956.',
      'It is dedicated to Pannonica de Koenigswarter and counts among Monk’s most popular ballads.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/pannonica.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_compositions_by_Thelonious_Monk' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 495. In Walked Bud ─────────────────────────────
  {
    id: 'in-walked-bud',
    rank: 495,
    title: 'In Walked Bud',
    year: 1947,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Monk’s tribute to pianist Bud Powell, first recorded for Blue Note.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/inwalkedbud.htm',
    firstRecording: {
      performer: 'Thelonious Monk',
      recorded: '1947-11-21',
      certainty: 'documented',
      note: 'Wikipedia: Monk first recorded it in the November 21, 1947 Blue Note session (Genius of Modern Music), issued on Blue Note 548 with “Epistrophy.” Personnel: Monk, George Taitt, Sahib Shihab, Bob Paige, Art Blakey.',
    },
    facts: [
      'It is based partly on the chord progression of Irving Berlin’s “Blue Skies.”',
      'Monk wrote it for Bud Powell; biographies link it to a 1945 police incident in which Powell was hurt defending Monk, though accounts differ.',
      'Monk’s last recording of it was on Underground (1968), with Jon Hendricks singing.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/inwalkedbud.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/In_Walked_Bud' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 496. My Buddy ─────────────────────────────
  {
    id: 'my-buddy',
    rank: 496,
    title: 'My Buddy',
    year: 1922,
    music: ['Walter Donaldson'],
    lyrics: ['Gus Kahn'],
    origin: 'Popular song published in 1922 by Remick; Al Jolson is on the sheet music cover.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/mybuddy.htm',
    firstRecording: {
      performer: 'Henry Burr',
      recorded: '1922',
      certainty: 'earliest-known',
      note: 'Earliest recording listed by Wikipedia; a blog calls it the first charting version. Session date not found, and no source calls it the first recording.',
    },
    facts: [
      'Donaldson and Kahn wrote it in 1922 and Henry Burr’s record was a chart success that year.',
      'Later versions include Harry James with Frank Sinatra (recorded August 17, 1939) and Bing Crosby (December 30, 1940).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/mybuddy.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/My_Buddy_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 497. Evidence ─────────────────────────────
  {
    id: 'evidence',
    rank: 497,
    title: 'Evidence',
    year: 1948,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Monk contrafact on “Just You, Just Me”; also known as “Justice.”',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/evidence.htm',
    firstRecording: {
      performer: 'Milt Jackson and the Thelonious Monk Quintet',
      recorded: '1948-07-02',
      certainty: 'documented',
      note: 'Wikipedia’s list of Monk compositions gives July 2, 1948 (Blue Note, Apex Studios, with Jackson) as its first recording.',
    },
    facts: [
      'It is a contrafact over the chords of “Just You, Just Me.”',
      'The title passed through “Just Us” and “Justice” before becoming “Evidence.”',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/evidence.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_compositions_by_Thelonious_Monk' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 498. Shine ─────────────────────────────
  {
    id: 'shine',
    rank: 498,
    title: 'Shine',
    year: 1910,
    music: ['Ford Dabney'],
    lyrics: ['Lew Brown', 'Cecil Mack'],
    origin: 'First published as “That’s Why They Call Me Shine” (1910, Gotham-Attucks); revised 1924 version credits Lew Brown.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/shine.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Sebastian New Cotton Club Orchestra',
      recorded: '1931-03-09',
      certainty: 'earliest-known',
      note: 'Earliest session date confirmed; the California Ramblers’ version was popular in 1924, so an earlier record exists but no date was found. Wikipedia also dates Armstrong’s film short A Rhapsody in Black and Blue to this performance.',
    },
    facts: [
      'The 1910 original was written by Cecil Mack and Ford Dabney for an African American road show; the lyric was later rewritten for Tin Pan Alley.',
      'Bing Crosby and the Mills Brothers recorded it on February 29, 1932; Ella Fitzgerald recorded it on November 19, 1936.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/shine.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Shine_(1910_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 499. Bye Bye Blues ─────────────────────────────
  {
    id: 'bye-bye-blues',
    rank: 499,
    title: 'Bye Bye Blues',
    year: 1930,
    music: ['Fred Hamm', 'Dave Bennett', 'Bert Lown', 'Chauncey Gray'],
    lyrics: [],
    origin: 'Tin Pan Alley song first published in 1925 and republished with a new verse and lyric in 1930.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/byebyeblues.htm',
    firstRecording: {
      performer: 'Fred Hamm and His Orchestra',
      recorded: '1925',
      certainty: 'earliest-known',
      note: 'Wikipedia says Hamm recorded the original 1925 version for Victor (19662); session date not found. The tune is dated 1930 on JazzStandards.com because the revised 1930 version, which became the standard, was recorded by Bert Lown’s Hotel Biltmore Orchestra for Columbia.',
    },
    facts: [
      'The 1930 edition added Lown and Gray as composers, with a new verse and chorus lyric.',
      'Les Paul and Mary Ford had a No. 5 hit with it in 1952.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/byebyeblues.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bye_Bye_Blues_(song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 500. I Didn’t Know About You ─────────────────────────────
  {
    id: 'i-didnt-know-about-you',
    rank: 500,
    title: 'I Didn’t Know About You',
    year: 1944,
    music: ['Duke Ellington'],
    lyrics: ['Bob Russell'],
    origin: 'Bob Russell lyric added to Ellington’s 1942 instrumental “Sentimental Lady” (Johnny Hodges feature).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/ididntknowaboutyou.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (Joya Sherrill, vocal)',
      recorded: '1944-12-01',
      certainty: 'earliest-known',
      note: 'DAHR: Victor matrix D4VB-0456, December 1, 1944, New York (Victor 20-1623). This is the first recording of the song with lyrics; the tune had been recorded as the instrumental “Sentimental Lady” in 1942 (date not found).',
    },
    facts: [
      'The tune started as the 1942 instrumental “Sentimental Lady,” which reached No. 1 on the Harlem Hit Parade in 1943.',
      'Count Basie’s version with Thelma Carpenter briefly charted in 1945.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/ididntknowaboutyou.htm' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/I_Didn%27t_Know_About_You' },
      { label: 'UCSB DAHR: Victor matrix D4VB-0456', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/300001783' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
