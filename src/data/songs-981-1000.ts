// Swingster catalog, tunes #981–#1000 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for each of these tunes (title, year, writers, a few audio
//   samples), so credits come from the stub, and the short "facts" are paraphrased from Wikipedia (and, where
//   named in `sources`, other pages). None of these tunes has a ClassicJazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come from Wikipedia song/album
//   articles and the UCSB Discography of American Historical Recordings (DAHR). Where only a year is known,
//   `recorded` is the year and the note says so.
// - Spotify matching was done on 2026-11-23 with `npm run tracks:search`; it stopped at the daily request cap after
//   35 of 127 queries, so tunes with `// TODO pending Spotify match` still wait for the remaining queries. The
//   candidate versions are listed under "Pending Spotify match" in research/first-recordings-981-1000.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 981. Rudolph the Red-Nosed Reindeer ─────────────────────────────
  {
    id: 'rudolph-the-red-nosed-reindeer',
    rank: 981,
    title: 'Rudolph the Red-Nosed Reindeer',
    year: 1949,
    music: ['Johnny Marks'],
    lyrics: ['Johnny Marks'],
    origin: 'Christmas song adapted by Johnny Marks from the 1939 Montgomery Ward Rudolph story; first recorded by Gene Autry.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/rudolphtherednosedreindeer.htm',
    firstRecording: {
      performer: 'Gene Autry',
      recorded: '1949-06-27',
      certainty: 'earliest-known',
      note: 'Wikipedia gives the Autry session date (Columbia 38610, issued September 1949) and lists no earlier recording; it does not say outright that this was the first.',
    },
    facts: [
      'Johnny Marks wrote the song in 1949, adapting the Rudolph story that Montgomery Ward had issued in 1939.',
      'Gene Autry at first turned the song down; his wife talked him into recording it, and it topped the US charts at Christmas 1949.',
      'Autry’s record sold about 12.5 million copies, and the song has sold over 150 million counting covers.',
      'The Library of Congress added Autry’s recording to the National Recording Registry in 2024.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/rudolphtherednosedreindeer.htm' },
      wiki('Rudolph_the_Red-Nosed_Reindeer_(song)', 'Wikipedia: Rudolph the Red-Nosed Reindeer (song)'),
    ],
    recordings: [
      {
        id: 'rudolph-the-red-nosed-reindeer--gene-autry-1949',
        spotifyId: '34MC0a5RRdXsfOEPAKiEd9',
        performer: 'Gene Autry (with The Pinafores)',
        recorded: '1949-06-27',
        originalRelease: 'Columbia 38610 (78), September 1949',
        genre: 'Other',
        style: 'Country pop novelty',
        isFirstRecording: true,
        note: 'The record that made the song famous; the Spotify track is the Pinafores version from a Gene Autry Christmas compilation (3:06, matching the 78).',
        sources: [
          'https://en.wikipedia.org/wiki/Rudolph_the_Red-Nosed_Reindeer_(song)',
        ],
      },
      {
        id: 'rudolph-the-red-nosed-reindeer--bing-crosby-1950',
        spotifyId: '619Rv18TxTRnYfGs7CP7df',
        performer: 'Bing Crosby',
        recorded: '1950-06-22',
        genre: 'Vocal jazz',
        style: 'Pop vocal',
        note: 'Decca session with John Scott Trotter. The date comes from a DAHR search snippet (Decca L 5695); the page itself was not read.',
        sources: [
          'https://adp.library.ucsb.edu/index.php/matrix/refer/2000272118',
          'https://en.wikipedia.org/wiki/Rudolph_the_Red-Nosed_Reindeer_(song)',
        ],
      },
      {
        id: 'rudolph-the-red-nosed-reindeer--dean-martin-1959',
        spotifyId: '2L9QLAhrvtP4EYg1lY0Tnw',
        performer: 'Dean Martin',
        recorded: '1959',
        originalRelease: 'A Winter Romance (Capitol, 1959)',
        genre: 'Vocal jazz',
        style: 'Vocal pop, swing',
        note: 'Year only; from the album A Winter Romance.',
        sources: [
          'https://en.wikipedia.org/wiki/Rudolph_the_Red-Nosed_Reindeer_(song)',
          'https://www.originals.be/en/originals/5261',
        ],
      },
      {
        id: 'rudolph-the-red-nosed-reindeer--ella-fitzgerald-1960',
        spotifyId: '6UpuOy5AFhLa1W3V7gl6J2',
        performer: 'Ella Fitzgerald',
        recorded: '1960',
        originalRelease: 'Ella Wishes You a Swinging Christmas (Verve, 1960)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz, Christmas',
        note: 'Album recorded July 15–16 and August 5, 1960 in New York; the sources do not say which session has this track, so only the year is given.',
        sources: [
          'https://en.wikipedia.org/wiki/Ella_Wishes_You_a_Swinging_Christmas',
        ],
      },
      {
        id: 'rudolph-the-red-nosed-reindeer--gene-autry-1957',
        spotifyId: '29dzQKn6AUNUCu1dE4KfqZ',
        performer: 'Gene Autry',
        recorded: '1957',
        originalRelease: 'Challenge, 1957',
        genre: 'Other',
        style: 'Country pop novelty',
        note: 'Autry re-recorded the song for Challenge in the fall of 1957 (year only in the source).',
        sources: [
          'https://en.wikipedia.org/wiki/Rudolph_the_Red-Nosed_Reindeer_(song)',
        ],
      },
    ],
  },

  // ───────────────────────────── 982. Back Water Blues ─────────────────────────────
  {
    id: 'back-water-blues',
    rank: 982,
    title: 'Back Water Blues',
    year: 1927,
    music: ['Bessie Smith'],
    lyrics: ['Bessie Smith'],
    origin: 'Blues written and recorded by Bessie Smith (Columbia, 1927).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/backwaterblues.htm',
    firstRecording: {
      performer: 'Bessie Smith (James P. Johnson, piano)',
      recorded: '1927-02-17',
      certainty: 'earliest-known',
      note: 'Smith wrote the song and recorded it in New York on February 17, 1927 (Wikipedia; DAHR Columbia matrix W143491). No source says outright that it was the first recording, but no earlier one turned up.',
    },
    facts: [
      'The song is often tied to the Great Mississippi Flood of 1927, but Smith recorded it in February, before that April flood.',
      'Wikipedia, citing a study of Smith’s touring, says it was written in response to the flood that hit Nashville, Tennessee, at Christmas 1926.',
      'James P. Johnson accompanied Smith on piano at the 1927 Columbia session.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/backwaterblues.htm' },
      wiki('Backwater_Blues', 'Wikipedia: Backwater Blues'),
      { label: 'UCSB DAHR: Columbia matrix W143491', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000033238' },
    ],
    recordings: [
      {
        id: 'back-water-blues--bessie-smith-1927',
        spotifyId: '1ussncfCecXJcEVnfA1nY0',
        performer: 'Bessie Smith (with James P. Johnson)',
        personnel: 'James P. Johnson, piano',
        recorded: '1927-02-17',
        location: 'New York',
        originalRelease: 'Columbia (78), 1927',
        genre: 'Early jazz',
        style: 'Classic blues',
        isFirstRecording: true,
        note: 'Match rests on title, credit and length (3:15) of a reissue compilation; no better release turned up in the search.',
        sources: [
          'https://en.wikipedia.org/wiki/Backwater_Blues',
          'https://adp.library.ucsb.edu/index.php/matrix/refer/2000033238',
        ],
      },
      {
        id: 'back-water-blues--dinah-washington-1958',
        spotifyId: '5whmM0FA7kJxBbxJ4baUap',
        performer: 'Dinah Washington',
        recorded: '1958',
        dateIsRelease: true,
        originalRelease: 'Dinah Sings Bessie Smith (EmArcy, 1958)',
        genre: 'Vocal jazz',
        style: 'Vocal blues with big band',
        note: 'Recorded December 30, 1957 and January 20, 1958 (album article does not say which session), so the album’s release year is used. Spotify’s track is on a later compilation (4:55; album article gives 5:00).',
        sources: [
          'https://en.wikipedia.org/wiki/Dinah_Sings_Bessie_Smith',
        ],
      },
      {
        id: 'back-water-blues--archie-shepp-horace-parlan-1980',
        spotifyId: '5NAapZSSWKMiAhDc4zrVY5',
        performer: 'Archie Shepp and Horace Parlan',
        personnel: 'Archie Shepp, tenor saxophone; Horace Parlan, piano',
        recorded: '1980-02-06',
        location: 'Copenhagen',
        originalRelease: 'Trouble in Mind (SteepleChase)',
        genre: 'Modal & post-bop',
        style: 'Post-bop duo',
        sources: [
          'https://www.radioswissjazz.ch/en/music-database/title/1280f7f14483f6402eff65ae5a1e63c92638',
        ],
      },
      {
        id: 'back-water-blues--sonny-terry-brownie-mcghee-1961',
        spotifyId: '1AgLZFUPdHx4dkCgQ7JYw7',
        performer: 'Sonny Terry and Brownie McGhee',
        recorded: '1961-12-29',
        location: 'Sugar Hill, San Francisco',
        genre: 'Other',
        style: 'Folk blues (live)',
        note: 'Date from an AllMusic search snippet; the page itself was not read.',
        sources: [
          'https://www.allmusic.com/album/backwater-blues-mw0000243849',
        ],
      },
    ],
  },

  // ───────────────────────────── 983. Maybe ─────────────────────────────
  {
    id: 'maybe',
    rank: 983,
    title: 'Maybe',
    year: 1926,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Oh, Kay! (opened November 8, 1926, at the Imperial Theatre), where it is a duet for Jimmy and Kay.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/maybe.htm',
    firstRecording: {
      performer: 'George Gershwin (piano solo)',
      recorded: '1926-11-12',
      certainty: 'earliest-known',
      note: 'Columbia matrix W142932, issued on Columbia 812-D according to a DAHR search result (the DAHR page itself gave 403 and was not read). Franklyn Baur’s Victor BVE-37119 (1926-12-10) may be unissued, and Baur and Virginia Rea’s Brunswick E20842 (1926-11-30) is later and not confirmed as issued. Gertrude Lawrence’s London recording is dated only 1927.',
    },
    facts: [
      'In the Oh, Kay! synopsis, “Maybe” is sung by Jimmy and Kay in Act I, when Kay has to stay the night in Jimmy’s room.',
      'The earliest dated record found, a Gershwin piano solo for Columbia, was made on November 12, 1926, four days after the show opened.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/maybe.htm' },
      wiki('Oh,_Kay!', 'Wikipedia: Oh, Kay!'),
      { label: 'UCSB DAHR: Columbia matrix W142932 (George Gershwin, search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000032690' },
      { label: 'UCSB DAHR: Ira Gershwin', url: 'https://adp.library.ucsb.edu/index.php/mastertalent/detail/102148/Gershwin_Ira' },
    ],
    recordings: [
      {
        id: 'maybe--george-gershwin-1926',
        spotifyId: '4cy49hhIpAHsQrwjdUwd3w',
        performer: 'George Gershwin',
        personnel: 'George Gershwin, piano',
        recorded: '1926-11-12',
        location: 'New York',
        originalRelease: 'Columbia 812-D (78)',
        genre: 'Early jazz',
        style: 'Piano solo',
        isFirstRecording: true,
        note: 'Columbia matrix W142932, issued on Columbia 812-D according to a DAHR search result (the DAHR page itself returned 403 and was not read). The Spotify track is from a Naxos Gershwin Plays Gershwin compilation (3:17); its match to this session is likely but not proven.',
        sources: [
          'https://adp.library.ucsb.edu/index.php/matrix/refer/2000032690',
        ],
      },
    ],
  },

  // ───────────────────────────── 984. I Wish You Love ─────────────────────────────
  {
    id: 'i-wish-you-love',
    rank: 984,
    title: 'I Wish You Love',
    year: 1946,
    music: ['Charles Trenet'],
    lyrics: ['Albert Askew Beach', 'Charles Trenet'],
    origin: 'English lyric by Albert A. Beach for the French song “Que reste-t-il de nos amours ?”; introduced in English by Keely Smith.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/iwishyoulove.htm',
    firstRecording: {
      performer: 'Roland Gerbeau (as “Que reste-t-il de nos amours ?”)',
      recorded: '1943-02',
      certainty: 'earliest-known',
      note: 'Wikipedia says the French original was first released by Roland Gerbeau in February 1943; Trenet’s own recording followed in July 1943. This is the French-language song under another title; the English “I Wish You Love” is credited to Keely Smith in 1957. Exact session day not found.',
    },
    facts: [
      '“I Wish You Love” is an English lyric, by the American Albert A. Beach, set to the French song “Que reste-t-il de nos amours ?”.',
      'Wikipedia says Roland Gerbeau issued the French song first, in February 1943, and Charles Trenet recorded his own version that July.',
      'Keely Smith introduced the English version as the title track of her 1957 debut album, with Nelson Riddle conducting.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/iwishyoulove.htm' },
      wiki('Que_reste-t-il_de_nos_amours%3F', 'Wikipedia: Que reste-t-il de nos amours ?'),
      { label: 'MusicBrainz work: I Wish You Love', url: 'https://musicbrainz.org/work/5cdcf678-1106-3a14-8723-a56def484a4d' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 985. Riverboat Shuffle ─────────────────────────────
  {
    id: 'riverboat-shuffle',
    rank: 985,
    title: 'Riverboat Shuffle',
    year: 1939,
    music: ['Hoagy Carmichael'],
    lyrics: ['Irving Mills', 'Mitchell Parish', 'Dick Voynow'],
    origin: 'Instrumental by Hoagy Carmichael, first recorded by Bix Beiderbecke and the Wolverines in 1924; lyrics added later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/riverboatshuffle.htm',
    firstRecording: {
      performer: 'Bix Beiderbecke and the Wolverines',
      recorded: '1924-05-06',
      certainty: 'earliest-known',
      note: 'Gennett 5454-A, dated May 6, 1924 on Wikipedia’s song article, which lists it as the earliest recording it names. JazzStandards.com dates the tune 1939, the year of the lyrics.',
    },
    facts: [
      'It was Hoagy Carmichael’s first composition; Irving Mills and Dick Voynow share the music credit, and Carmichael and Mitchell Parish added lyrics later.',
      'Bix Beiderbecke recorded it twice: with the Wolverines for Gennett in 1924, and again in 1927 with Frankie Trumbauer’s orchestra (Okeh 40822).',
      'It became a Dixieland and traditional-jazz favorite, recorded by Red Nichols (1927), Muggsy Spanier (1939) and Sidney Bechet with Claude Luter (1949).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/riverboatshuffle.htm' },
      wiki('Riverboat_Shuffle', 'Wikipedia: Riverboat Shuffle'),
    ],
    recordings: [
      {
        id: 'riverboat-shuffle--bix-beiderbecke-wolverines-1924',
        spotifyId: '4cJVY2NpP9X1aeX8TqHA7e',
        performer: 'Bix Beiderbecke and the Wolverines',
        recorded: '1924-05-06',
        originalRelease: 'Gennett 5454-A (78)',
        genre: 'Early jazz',
        style: 'Early jazz',
        isFirstRecording: true,
        note: 'Spotify shows several transfers of the Gennett side; this one is on an album titled 1924 (2:34).',
        sources: [
          'https://en.wikipedia.org/wiki/Riverboat_Shuffle',
        ],
      },
    ],
  },

  // ───────────────────────────── 986. All By Myself ─────────────────────────────
  {
    id: 'all-by-myself',
    rank: 986,
    title: 'All By Myself',
    year: 1921,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Irving Berlin song published in 1921; Wikipedia says it was introduced in The Music Box Revue.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/allbymyself.htm',
    firstRecording: {
      performer: 'Frank Crumit',
      recorded: '1921-04-21',
      certainty: 'earliest-known',
      note: 'Columbia matrix 79807; the date comes from the DAHR listing of Columbia A3415. Wikipedia lists several other 1921 recordings (Ted Lewis, Aileen Stanley, Benny Krueger, Vaughn De Leath, Ben Selvin) without exact dates, so an earlier one cannot be ruled out.',
    },
    facts: [
      'Berlin published the song in 1921, and a crowd of dance bands and singers recorded it that same year, among them Frank Crumit and Ted Lewis.',
      'Betty Boop sings part of it in the 1933 cartoon Is My Palm Read.',
      'Bing Crosby sang it in the 1946 Berlin film Blue Skies, and recorded it on July 18, 1946.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/allbymyself.htm' },
      wiki('All_by_Myself_(Irving_Berlin_song)', 'Wikipedia: All by Myself (Irving Berlin song)'),
      { label: 'UCSB DAHR: Columbia matrix 79807 (Frank Crumit)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000027580' },
    ],
    recordings: [
      {
        id: 'all-by-myself--frank-crumit-1921',
        spotifyId: '2Q8ceaGpNe60lJMfPSA9Fg',
        performer: 'Frank Crumit',
        recorded: '1921-04-21',
        originalRelease: 'Columbia A3415 (78)',
        genre: 'Vocal jazz',
        style: 'Pop vocal',
        isFirstRecording: true,
        note: 'Columbia matrix 79807; the track is labelled recorded 1921 on a compilation. Aileen Stanley’s Victor record has a conflicting 1921-04-21 or 05-16 date, so a tie is possible.',
        sources: [
          'https://adp.library.ucsb.edu/index.php/matrix/refer/2000027580',
        ],
      },
    ],
  },

  // ───────────────────────────── 987. They Say ─────────────────────────────
  {
    id: 'they-say',
    rank: 987,
    title: 'They Say',
    year: 1938,
    music: ['Stephan Weiss', 'Paul Mann'],
    lyrics: ['Edward Heyman'],
    origin: 'Popular song of 1938, later used in the films Daughters Courageous (1939) and King of the Lumberjacks (1940).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/theysay.htm',
    firstRecording: {
      performer: 'Sammy Kaye and His Orchestra (Tommy Ryan, vocal)',
      recorded: '1938-10-14',
      certainty: 'earliest-known',
      note: 'Victor BS-027918; the date comes from the Victor 26075 listing in DAHR (via John Bolig’s files). Wikipedia puts Kaye’s record in 1939, but the DAHR listing and its October 26, 1938 release date point to 1938. Billie Holiday with Teddy Wilson (1938-11-09) and Artie Shaw (1938-12-19) came later.',
    },
    facts: [
      'It was among the best-selling sheet music of January 1939 and reached No. 5 on Your Hit Parade.',
      'Several bands recorded it within weeks in late 1938: Sammy Kaye, Teddy Wilson with Billie Holiday (arranged by Benny Carter), Artie Shaw with Helen Forrest, and Mildred Bailey.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/theysay.htm' },
      wiki('They_Say_(jazz_standard)', 'Wikipedia: They Say (jazz standard)'),
      { label: 'UCSB DAHR: Victor matrix BS-027918 (Sammy Kaye)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200034234' },
      { label: 'UCSB DAHR: Victor matrix BS-030733 (Artie Shaw)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200035159' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 988. Charleston ─────────────────────────────
  {
    id: 'charleston',
    rank: 988,
    title: 'Charleston',
    year: 1920,
    music: ['James P. Johnson'],
    lyrics: ['Cecil Mack'],
    origin: 'From the Black Broadway revue Runnin’ Wild (opened October 29, 1923, at the New Colonial Theatre). JazzStandards.com dates the tune 1920; Wikipedia and DAHR place it in 1923.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/charleston.htm',
    firstRecording: {
      performer: 'Arthur Gibbs and His Gang',
      recorded: '1923-10-10',
      certainty: 'earliest-known',
      note: 'Victor B-28729, dated October 10, 1923 in DAHR (issued November 23, 1923), about three weeks before the show opened. Secondary forum posts call it the first version; no authoritative source was found that says so, and no piano-roll or other earlier version was checked.',
    },
    facts: [
      'James P. Johnson, an early leader of stride piano, wrote it for Runnin’ Wild; he was reportedly inspired by the music of South Carolina dockworkers.',
      'Cecil Mack’s lyrics are rarely sung.',
      'The 1925 recording by the Golden Gate Orchestra is one of the best-known versions and has been inducted into the National Recording Registry.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/charleston.htm' },
      wiki('Charleston_(1923_song)', 'Wikipedia: Charleston (1923 song)'),
      { label: 'UCSB DAHR: Victor matrix B-28729 (Arthur Gibbs)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800002770' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 989. It Came Upon a Midnight Clear ─────────────────────────────
  {
    id: 'it-came-upon-a-midnight-clear',
    rank: 989,
    title: 'It Came Upon a Midnight Clear',
    year: 1850,
    music: ['Richard Storrs Willis'],
    lyrics: ['Edmund H. Sears'],
    origin: 'Christmas carol: poem by Edmund Sears (1849) set to Richard Storrs Willis’s tune “Carol” (1850).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/itcameuponamidnightclear.htm',
    firstRecording: {
      performer: 'Victor Oratorio Chorus',
      recorded: '1914-10-07',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix C-15262, Camden, New Jersey, issued on 12-inch Victor 35412 and Gramophone 04609 (DAHR). It is the earliest dated recording found; Edison’s Carol Singers followed on 1915-09-21 (matrix 4133) and Victor’s orchestral version on 1915-10-20.',
    },
    facts: [
      'Edmund Sears, a Unitarian pastor in Wayland, Massachusetts, wrote the five-stanza poem in 1849; it first appeared in The Christian Register on December 29, 1849.',
      'Richard Storrs Willis, a student of Mendelssohn, published the tune “Carol” in 1850 as a choir study with other words; Sears’s text was paired with it by 1880.',
      'Commonwealth countries usually sing the poem to “Noel”, a melody adapted by Arthur Sullivan in 1874.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/itcameuponamidnightclear.htm' },
      wiki('It_Came_Upon_the_Midnight_Clear', 'Wikipedia: It Came Upon the Midnight Clear'),
      { label: 'UCSB DAHR: Victor matrix C-15262', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700000254' },
      { label: 'UCSB DAHR: Edison matrix 4133', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000151647' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 990. Let's Dance ─────────────────────────────
  {
    id: 'lets-dance',
    rank: 990,
    title: 'Let’s Dance',
    year: 1935,
    music: ['Gregory Stone', 'Joseph Bonine'],
    lyrics: ['Fanny Baldridge'],
    origin: 'Adapted from Carl Maria von Weber’s Invitation to the Dance (1819); Benny Goodman’s theme song, named for his 1934–35 radio show Let’s Dance.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/letsdance.htm',
    firstRecording: {
      performer: 'Benny Goodman and His Orchestra',
      recorded: '1939-10-24',
      certainty: 'earliest-known',
      note: 'Columbia studio session of October 24, 1939 (Wikipedia). Wikipedia also lists undated broadcast recordings from 1934–35 that may be earlier; no exact dates were found, so this is the earliest dated recording.',
    },
    facts: [
      'The tune is built on Weber’s piano piece Invitation to the Dance; Wikipedia spells the co-composer Bonime.',
      'The title comes from Let’s Dance, the radio program Goodman hosted in 1934 and 1935.',
      'Goodman opened nearly all his performances with it, and never recorded it with lyrics; the Modernaires did so in 1954 as a tribute.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/letsdance.htm' },
      wiki('Let%27s_Dance_(Benny_Goodman_song)', 'Wikipedia: Let’s Dance (Benny Goodman song)'),
    ],
    recordings: [
      {
        id: 'lets-dance--benny-goodman-1939',
        spotifyId: '6DjOS2PYRPQ8amyhSpdErX',
        performer: 'Benny Goodman and His Orchestra',
        recorded: '1939-10-24',
        originalRelease: 'Columbia 35301 (78)',
        genre: 'Swing',
        style: 'Swing big band',
        isFirstRecording: true,
        note: 'Match from title and length (2:32) on a Sony compilation; not confirmed against a Columbia discography.',
        sources: [
          'https://en.wikipedia.org/wiki/Let%27s_Dance_(Benny_Goodman_song)',
        ],
      },
      {
        id: 'lets-dance--benny-goodman-1954',
        spotifyId: '4PbjWIrulxIRX8HOUusvjQ',
        performer: 'Benny Goodman',
        recorded: '1954',
        originalRelease: 'B.G. in Hi-Fi (Capitol)',
        genre: 'Swing',
        style: 'Swing, hi-fi remake',
        note: 'Capitol hi-fi remake; year only (Wikipedia, via search snippet).',
        sources: [
          'https://en.wikipedia.org/wiki/Let%27s_Dance_(Benny_Goodman_song)',
        ],
      },
    ],
  },

  // ───────────────────────────── 991. Superstition ─────────────────────────────
  {
    id: 'superstition',
    rank: 991,
    title: 'Superstition',
    year: 1972,
    music: ['Stevie Wonder'],
    lyrics: ['Stevie Wonder'],
    origin: 'Lead single from Stevie Wonder’s album Talking Book (Tamla/Motown, released October 24, 1972).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/superstition.htm',
    firstRecording: {
      performer: 'Stevie Wonder',
      recorded: '1972',
      certainty: 'earliest-known',
      note: 'Recorded in summer 1972 at Electric Lady Studios, New York (Wikipedia); exact session day not found. Wonder’s single came out before Jeff Beck’s version (March 1973).',
    },
    facts: [
      'Jeff Beck came up with the opening drum beat during a break in the Talking Book sessions, and Wonder improvised most of the song around it that day.',
      'Wonder played the clavinet riff and sang; Malcolm Cecil and Robert Margouleff programmed the Moog bass.',
      'Wonder had promised Beck a song in return for his help, but Motown released Wonder’s own version first; Beck’s came out in March 1973.',
      'It reached No. 1 on the Billboard Hot 100 in January 1973 and won two Grammys, for Best R&B Song and Best R&B Vocal Performance, Male.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/superstition.htm' },
      wiki('Superstition_(Stevie_Wonder_song)', 'Wikipedia: Superstition (Stevie Wonder song)'),
    ],
    recordings: [
      {
        id: 'superstition--stevie-wonder-1972',
        spotifyId: '4N0TP4Rmj6QQezWV88ARNJ',
        performer: 'Stevie Wonder',
        personnel: 'Stevie Wonder, vocal; Steve Madaio, trumpet; Trevor Lawrence, tenor saxophone',
        recorded: '1972',
        location: 'Electric Lady Studios, New York',
        originalRelease: 'Talking Book (Tamla, 1972)',
        genre: 'Other',
        style: 'Funk, soul',
        isFirstRecording: true,
        note: 'Recorded in summer 1972; the source gives no exact day.',
        sources: [
          'https://en.wikipedia.org/wiki/Superstition_(Stevie_Wonder_song)',
        ],
      },
    ],
  },

  // ───────────────────────────── 992. Lullaby of Broadway ─────────────────────────────
  {
    id: 'lullaby-of-broadway',
    rank: 992,
    title: 'Lullaby of Broadway',
    year: 1935,
    music: ['Harry Warren'],
    lyrics: ['Al Dubin'],
    origin: 'Film Gold Diggers of 1935, where it was introduced by Wini Shaw.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/lullabyofbroadway.htm',
    firstRecording: {
      performer: 'Richard Himber and His Ritz-Carlton Orchestra (Joey Nash, vocal)',
      recorded: '1935-02-11',
      certainty: 'earliest-known',
      note: 'RCA Victor 24868-A, dated February 11, 1935 on Wikipedia, the only dated 1935 version it lists. Wini Shaw’s own recording (issued as a single only in 1976) has no session date in the sources, so an earlier one cannot be ruled out.',
    },
    facts: [
      'Wini Shaw introduced the song in Gold Diggers of 1935; her original recording was issued as a single in 1976 and reached No. 42 in the UK.',
      'It won the 1935 Academy Award for Best Original Song.',
      'Doris Day sang it in 1950, recording a version with Harry James and his orchestra on December 28, 1950.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/lullabyofbroadway.htm' },
      wiki('Lullaby_of_Broadway_(song)', 'Wikipedia: Lullaby of Broadway (song)'),
    ],
    recordings: [
      {
        id: 'lullaby-of-broadway--richard-himber-1935',
        spotifyId: '36bZysWwaMLTLfo3U3s714',
        performer: 'Richard Himber and His Ritz-Carlton Orchestra',
        personnel: 'Joey Nash, vocal',
        recorded: '1935-02-11',
        originalRelease: 'RCA Victor 24868-A (78)',
        genre: 'Swing',
        style: 'Dance band',
        isFirstRecording: true,
        note: 'From a chronological volume of Himber’s 1934–1935 recordings (2:30).',
        sources: [
          'https://en.wikipedia.org/wiki/Lullaby_of_Broadway_(song)',
        ],
      },
    ],
  },

  // ───────────────────────────── 993. What Kind of Fool Am I? ─────────────────────────────
  {
    id: 'what-kind-of-fool-am-i',
    rank: 993,
    title: 'What Kind of Fool Am I?',
    year: 1962,
    music: ['Leslie Bricusse', 'Anthony Newley'],
    lyrics: ['Leslie Bricusse', 'Anthony Newley'],
    origin: 'Musical Stop the World – I Want to Get Off, where Anthony Newley sang it to close Act Two.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/whatkindoffoolami.htm',
    firstRecording: {
      performer: 'Anthony Newley',
      recorded: '1961',
      certainty: 'earliest-known',
      note: 'Newley’s Decca single (F 11376) was released in the UK on July 28, 1961; the session date was not found. Wikipedia indicates his version predates Tony Bennett’s; it does not call it the first recording.',
    },
    facts: [
      'Anthony Newley introduced the song in the show and recorded it while touring the US with the production; Tony Bennett had already cut a cover by the time the cast reached New York.',
      'It won the Grammy for Song of the Year at the 1963 awards, making Bricusse and Newley the first British songwriters to win it.',
      'Sammy Davis Jr.’s 1962 version reached No. 17 on the Billboard Hot 100; Bill Evans recorded a solo version in December 1975 for Alone (Again).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/whatkindoffoolami.htm' },
      wiki('What_Kind_of_Fool_Am_I%3F', 'Wikipedia: What Kind of Fool Am I?'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 994. Harvard Blues ─────────────────────────────
  {
    id: 'harvard-blues',
    rank: 994,
    title: 'Harvard Blues',
    year: 1942,
    music: ['Count Basie', 'Tab Smith'],
    lyrics: ['George Frazier'],
    origin: 'Blues written for the Count Basie band, with lyrics by the Harvard-educated writer George Frazier; sung by Jimmy Rushing.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/harvardblues.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra (Jimmy Rushing, vocal)',
      recorded: '1941-11-17',
      certainty: 'earliest-known',
      note: 'Okeh 6564, recorded in New York with John Hammond producing, per discography listings found by web search (not fetched directly). JazzStandards.com dates the tune 1942. No source says outright that this was the first recording.',
    },
    facts: [
      'George Frazier, a Harvard graduate of 1932, wrote the lyric; Basie and arranger Tab Smith composed the tune.',
      'The song became a regular part of Basie’s college-campus shows, and Jimmy Rushing sang it at Harvard in 1942 (reviewed in The Harvard Crimson).',
      'Don Byas took the tenor saxophone solo on Basie’s record.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/harvardblues.htm' },
      { label: 'Harvard Magazine: Jimmy Rushing sings the Harvard Blues', url: 'https://www.harvardmagazine.com/2002/09/i-love-my-vincent-baby-html' },
      wiki('Jimmy_Rushing', 'Wikipedia: Jimmy Rushing'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 995. Dream of You ─────────────────────────────
  {
    id: 'dream-of-you',
    rank: 995,
    title: 'Dream of You',
    year: 1934,
    music: ['Jimmie Lunceford', 'Edward P. Moran', 'Sy Oliver'],
    lyrics: [],
    origin: 'Written for the Jimmie Lunceford Orchestra, which recorded it for Decca in 1934.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/dreamofyou.htm',
    firstRecording: {
      performer: 'Jimmie Lunceford and His Orchestra (Sy Oliver, vocal)',
      recorded: '1934-10-29',
      certainty: 'documented',
      note: 'Decca matrix 38915, dated October 29, 1934 in DAHR. Wikipedia’s list of 1934 songs calls it “first recorded by Jimmie Lunceford”.',
    },
    facts: [
      'On Lunceford’s Decca record, Sy Oliver is credited on trumpet and as the vocalist.',
      'Credits vary by source: JazzStandards.com names Lunceford, Edward P. Moran and Sy Oliver as writers, while a later Decca LP lists the third name as “Morgan”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/dreamofyou.htm' },
      wiki('Dream_of_You', 'Wikipedia: Dream of You (disambiguation)'),
      { label: 'UCSB DAHR: Decca matrix 38915 (Jimmie Lunceford)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000287028' },
    ],
    recordings: [
      {
        id: 'dream-of-you--jimmie-lunceford-1934',
        spotifyId: '0eZErKhEcWk4UteSpVSxxY',
        performer: 'Jimmie Lunceford and His Orchestra',
        personnel: 'Sy Oliver, trumpet and vocal',
        recorded: '1934-10-29',
        originalRelease: 'Decca (78)',
        genre: 'Swing',
        style: 'Swing big band',
        isFirstRecording: true,
        note: 'From a Decca-era compilation (3:14); matched on title, artist and length.',
        sources: [
          'https://adp.library.ucsb.edu/index.php/matrix/refer/2000287028',
        ],
      },
    ],
  },

  // ───────────────────────────── 996. Wives and Lovers (Hey Little Girl) ─────────────────────────────
  {
    id: 'wives-and-lovers',
    rank: 996,
    title: 'Wives and Lovers (Hey Little Girl)',
    year: 1963,
    music: ['Burt Bacharach'],
    lyrics: ['Hal David'],
    origin: 'Written as a promotional tie-in for the 1963 film Wives and Lovers, though the song is not in the film.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/wivesandlovers.htm',
    firstRecording: {
      performer: 'Jack Jones',
      recorded: '1963',
      certainty: 'earliest-known',
      note: 'Jones’s Kapp single (Pete King conducting) was released in September 1963; the session date was not found. Wikipedia does not call it the first recording, but it is the earliest it lists.',
    },
    facts: [
      'Bacharach and David were asked to write a song to the title “Wives and Lovers” as an exploitation tie-in for the film; the film itself doesn’t use it.',
      'Jack Jones’s record won the 1964 Grammy for Best Vocal Performance, Male, and reached No. 14 on the Hot 100.',
      'Frank Sinatra recorded it with Count Basie for It Might as Well Be Swing (1964); although the song is in 3/4, the band played it in 4/4 on producer Quincy Jones’s advice.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/wivesandlovers.htm' },
      wiki('Wives_and_Lovers', 'Wikipedia: Wives and Lovers'),
    ],
    recordings: [
      {
        id: 'wives-and-lovers--jack-jones-1963',
        spotifyId: '33yeTx321qQCaLyh2nE6BY',
        performer: 'Jack Jones',
        personnel: 'Pete King, conductor',
        recorded: '1963',
        dateIsRelease: true,
        location: 'Columbia 30th Street Studio, New York',
        originalRelease: 'Kapp, September 1963',
        genre: 'Vocal jazz',
        style: 'Vocal pop',
        isFirstRecording: true,
        note: 'Recorded in 1963 and released in September 1963; no exact session date found, so the year is the release year.',
        sources: [
          'https://en.wikipedia.org/wiki/Wives_and_Lovers',
        ],
      },
    ],
  },

  // ───────────────────────────── 997. This Is All I Ask ─────────────────────────────
  {
    id: 'this-is-all-i-ask',
    rank: 997,
    title: 'This Is All I Ask',
    year: 1958,
    music: ['Gordon Jenkins'],
    lyrics: ['Gordon Jenkins'],
    origin: 'Ballad by arranger Gordon Jenkins, first recorded by Nat King Cole (album The Very Thought of You, 1958).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/thisisalliask.htm',
    firstRecording: {
      performer: 'Nat King Cole',
      recorded: '1958-05',
      certainty: 'earliest-known',
      note: 'Wikipedia gives Cole’s version on The Very Thought of You (release date November 1, 1958) as the earliest recording; the session date was not found.',
    },
    facts: [
      'Jenkins considered it his finest composition.',
      'Frank Sinatra’s September of My Years (1965), arranged by Jenkins, won the Grammy for Album of the Year, and Sinatra took its theme of growing older from a line in this song.',
      'Tony Bennett sang it throughout his career, including at his last concerts at Radio City Music Hall in 2021.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/thisisalliask.htm' },
      wiki('This_Is_All_I_Ask', 'Wikipedia: This Is All I Ask'),
    ],
    recordings: [
      {
        id: 'this-is-all-i-ask--nat-king-cole-1958',
        spotifyId: '4KWToe3uSb14hhrqwUgzcp',
        performer: 'Nat King Cole',
        recorded: '1958-05',
        location: 'Capitol Studio, New York',
        originalRelease: 'The Very Thought of You (Capitol, November 1958)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz ballad',
        isFirstRecording: true,
        note: 'The album was recorded on May 2, 6 and 8, 1958; the sources do not say which day. Spotify’s track is from the expanded edition (4:29; original album 4:34).',
        sources: [
          'https://en.wikipedia.org/wiki/The_Very_Thought_of_You_(Nat_King_Cole_album)',
        ],
      },
    ],
  },

  // ───────────────────────────── 998. Doggin' Around ─────────────────────────────
  {
    id: 'doggin-around',
    rank: 998,
    title: 'Doggin’ Around',
    year: 1938,
    music: ['Edgar William Battle', 'Herschel Evans'],
    lyrics: [],
    origin: 'Instrumental written for the Count Basie orchestra; Basie recorded it for Decca in 1938.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/dogginaround.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1938-06-06',
      certainty: 'earliest-known',
      note: 'Decca matrix 63920, New York, June 6, 1938 (DAHR and the Mosaic Basie discography). No earlier recording was found; no source calls it the first.',
    },
    facts: [
      'The tenor saxophonist Herschel Evans, a Basie sideman, is credited as composer, with the Kansas City bandleader Edgar Battle as co-author.',
      'Battle sued the publisher Lewis Publishing Company over the tune in 1952.',
      'The Mosaic discography credits the arrangement to Evans and Battle, though notes it may be by Eddie Durham.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/dogginaround.htm' },
      { label: 'UCSB DAHR: Decca matrix 63920 (Count Basie)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000292033' },
      { label: 'Mosaic Records: Basie and Lester Young studio sessions discography', url: 'https://www.mosaicrecords.com/the-lester-young-count-basie-sessions-1936-1947/' },
      { label: 'Denton Record-Chronicle: Herschel Evans', url: 'https://dentonrc.com/news/jazz-phenom-herschel-evans-born-in-denton-burned-bright-before-early-death/article_0d318636-2072-52c1-b57e-8974cba06b16.html' },
    ],
    recordings: [
      {
        id: 'doggin-around--count-basie-1938',
        spotifyId: '13VjhfBNlRV7IfvBMhxfue',
        performer: 'Count Basie and His Orchestra',
        recorded: '1938-06-06',
        location: 'New York',
        originalRelease: 'Decca (78)',
        genre: 'Swing',
        style: 'Swing big band',
        isFirstRecording: true,
        note: 'From The Complete Decca Recordings (3:04).',
        sources: [
          'https://adp.library.ucsb.edu/index.php/matrix/refer/2000292033',
        ],
      },
      {
        id: 'doggin-around--basie-jam-2-1976',
        spotifyId: '4uuJKZhplAFivTFMoUy3hT',
        performer: 'Count Basie (Basie Jam 2)',
        personnel: 'Benny Carter, alto saxophone; Eddie Lockjaw Davis, tenor saxophone; Al Grey, trombone; Clark Terry, trumpet; Joe Pass, guitar; Louie Bellson, drums',
        recorded: '1976',
        originalRelease: 'Basie Jam 2 (Pablo, 1976)',
        genre: 'Mainstream jazz',
        style: 'Jam session, Pablo',
        note: 'Year only in the source; about 11 minutes long.',
        sources: [
          'https://en.wikipedia.org/wiki/Basie_Jam_2',
        ],
      },
    ],
  },

  // ───────────────────────────── 999. I Won't Dance ─────────────────────────────
  {
    id: 'i-wont-dance',
    rank: 999,
    title: 'I Won’t Dance',
    year: 1935,
    music: ['Jerome Kern'],
    lyrics: ['Dorothy Fields', 'Oscar Hammerstein II', 'Otto Harbach', 'Jimmy McHugh'],
    origin: 'Written for the 1934 London musical Three Sisters, then reworked for the 1935 film Roberta, where Fred Astaire sang it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/iwontdance.htm',
    firstRecording: {
      performer: 'Eddy Duchin and His Orchestra (Lew Sherwood, vocal)',
      recorded: '1935-02-15',
      certainty: 'earliest-known',
      note: 'Victor BVE-83975, dated February 15, 1935 in DAHR (issued Victor 24871, March 1935). George Hall (1935-03-05) and Guy Lombardo (1935-03-15) followed. No recording of the 1934 London version was found, and Astaire’s film soundtrack version is undated.',
    },
    facts: [
      'Kern wrote the tune with Oscar Hammerstein II and Otto Harbach in 1934 for the London show Three Sisters, which flopped.',
      'For the 1935 film of Roberta, Dorothy Fields rewrote the lyric (with Jimmy McHugh credited); only her words survive.',
      'Astaire’s performance made it a hit, and it is now part of every Roberta revival.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/iwontdance.htm' },
      wiki('I_Won%27t_Dance', 'Wikipedia: I Won’t Dance'),
      { label: 'UCSB DAHR: Victor matrix BVE-83975 (Eddy Duchin)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200017644' },
    ],
    recordings: [
      {
        id: 'i-wont-dance--eddy-duchin-1935',
        spotifyId: '73HAncM6TxmbfxSI0VZIue',
        performer: 'Eddy Duchin and His Orchestra',
        personnel: 'Lew Sherwood, vocal',
        recorded: '1935-02-15',
        originalRelease: 'Victor 24871 (78)',
        genre: 'Swing',
        style: 'Dance band',
        isFirstRecording: true,
        note: 'Spotify track is on a budget compilation (3:01) and credits Lew Sherwood; matched on title, artist and length.',
        sources: [
          'https://adp.library.ucsb.edu/index.php/matrix/refer/200017644',
        ],
      },
    ],
  },

  // ───────────────────────────── 1000. To Each His Own ─────────────────────────────
  {
    id: 'to-each-his-own',
    rank: 1000,
    title: 'To Each His Own',
    year: 1946,
    music: ['Jay Livingston'],
    lyrics: ['Ray Evans'],
    origin: 'Title song of the 1946 Paramount film To Each His Own, starring Olivia de Havilland.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-9/toeachhisown.htm',
    firstRecording: {
      performer: 'Eddy Howard and His Orchestra',
      recorded: '1946-04-16',
      certainty: 'earliest-known',
      note: 'Majestic 7188, recorded April 16, 1946 per Wikipedia (released June 1946). The article does not call it the first recording, but it is the earliest it lists.',
    },
    facts: [
      'Livingston and Evans were given the assignment after the film’s composer Victor Young turned it down.',
      'Eddy Howard’s record was the No. 1 single of 1946, and at one point five rival versions (Howard, Freddy Martin, Tony Martin, the Modernaires and the Ink Spots) were in the Top Ten together.',
      'Jazz singers later took it up, among them Johnny Hartman on And I Thought About You (1959).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-9/toeachhisown.htm' },
      wiki('To_Each_His_Own_(Jay_Livingston_and_Ray_Evans_song)', 'Wikipedia: To Each His Own (Jay Livingston and Ray Evans song)'),
    ],
    recordings: [
      {
        id: 'to-each-his-own--eddy-howard-1946',
        spotifyId: '3ptGqzjotKGNEnfzpFnjiz',
        performer: 'Eddy Howard and His Orchestra',
        recorded: '1946-04-16',
        originalRelease: 'Majestic 7188 (78), June 1946',
        genre: 'Swing',
        style: 'Dance band',
        isFirstRecording: true,
        note: 'Spotify track dated 1946 (3:01), not the later Mercury remake; the match to the Majestic record is likely but not proven.',
        sources: [
          'https://en.wikipedia.org/wiki/To_Each_His_Own_(Jay_Livingston_and_Ray_Evans_song)',
        ],
      },
    ],
  },
];
