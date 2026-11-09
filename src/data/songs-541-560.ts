// Swingster catalog, tunes #541–#560 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub for these tunes (credits and audio samples). Facts are paraphrased
//   from Wikipedia where a page exists; ClassicJazzStandards.com has no page for any tune in this batch.
// - Recording dates are ORIGINAL session dates, never reissue dates, taken from Wikipedia and UCSB DAHR
//   (via search results). Where sources disagree the date is shortened to the agreed precision.
// - Spotify matching is pending (the account is banned), so every recordings list is empty. Candidate
//   versions are listed under "Pending Spotify match" in research/first-recordings-541-560.md.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────── 541. Chicago (That Toddlin’ Town) ─────────
  {
    id: 'chicago-that-toddlin-town',
    rank: 541,
    title: 'Chicago (That Toddlin’ Town)',
    year: 1922,
    music: ['Fred Fisher'],
    lyrics: [],
    origin: 'Popular song published in 1922 by Fred Fisher.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/chicago.htm',
    firstRecording: {
      performer: 'Synco Jazz Band (Joseph Samuels)',
      recorded: '1922-08-10',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the Synco Jazz Band record to August 10, 1922. A search also surfaced a Markel’s Orchestra OKeh session dated only to August 1922 (DAHR), so the exact order is unconfirmed. No source calls either one the first recording.',
    },
    facts: ['Fred Fisher wrote both words and music; the sheet music originally spelled the title “Todd’ling” or “Toddling”.', 'The lyrics have been reworked over the years: an original verse about the Chicago stockyards was replaced in later recordings.', 'Frank Sinatra’s 1957 single is the only version that charted, reaching No. 84 on the Billboard Hot 100.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/chicago.htm' },
      { label: 'Wikipedia: Chicago (That Toddlin’ Town)', url: 'https://en.wikipedia.org/wiki/Chicago_(That_Toddlin%27_Town)' },
      { label: 'UCSB DAHR: Columbia matrix 80696 (The Georgians)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000028463' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 542. Monk’s Mood ─────────
  {
    id: 'monks-mood',
    rank: 542,
    title: 'Monk’s Mood',
    year: 1946,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Thelonious Monk composition.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/monksmood.htm',
    firstRecording: {
      performer: 'Thelonious Monk Sextet (George Taitt, Sahib Shihab, Bob Paige, Art Blakey)',
      recorded: '1947-11-21',
      certainty: 'earliest-known',
      note: 'Corrected in review: Wikipedia’s Genius of Modern Music article dates Monk’s Blue Note recording of “Monk’s Mood” to November 21, 1947, ten years before the 1957 Riverside version with John Coltrane and Wilbur Ware. No source read calls it the first recording, but it is the earliest dated one found.',
    },
    facts: [
      'Monk first cut the ballad at one of his earliest sessions as a leader, for Blue Note in November 1947; it later appeared on Genius of Modern Music, Volume 2.',
      'He returned to it in April 1957 for Riverside in a trio setting with John Coltrane and bassist Wilbur Ware, released on Thelonious Monk with John Coltrane.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/monksmood.htm' },
      { label: 'Wikipedia: Thelonious Monk with John Coltrane', url: 'https://en.wikipedia.org/wiki/Thelonious_Monk_with_John_Coltrane' },
      { label: 'Wikipedia: Genius of Modern Music (session dates)', url: 'https://en.wikipedia.org/wiki/Genius_of_Modern_Music:_Volume_1' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 543. Blues in the Closet ─────────
  {
    id: 'blues-in-the-closet',
    rank: 543,
    title: 'Blues in the Closet',
    year: 1955,
    music: ['Oscar Pettiford'],
    lyrics: [],
    origin: 'Instrumental blues credited to Oscar Pettiford; Wikipedia’s disambiguation page also credits Harry Babasin.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/bluesinthecloset.htm',
    firstRecording: {
      performer: 'Oscar Pettiford and Harry Babasin (two cellos)',
      recorded: '1953',
      certainty: 'earliest-known',
      note: 'Search results give a May 14, 1953 Hollywood session (Pettiford and Babasin on cellos with Joe Comfort, Arnold Ross, Alvin Stoller) and a June 27, 1953 radio recording, so only the year is certain. Not confirmed as the first recording; JazzStandards.com dates the tune 1955.',
    },
    facts: ['It also circulates under the title “Collard Greens and Black Eyed Peas”.', 'Harry Babasin is credited alongside Pettiford as co-writer on Wikipedia’s disambiguation page.', 'Bud Powell recorded it in September 1956 for the Verve album that took its name from the tune.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/bluesinthecloset.htm' },
      { label: 'Wikipedia: Blues in the Closet', url: 'https://en.wikipedia.org/wiki/Blues_in_the_Closet' },
      { label: 'Wikipedia: Blues in the Closet (Bud Powell album)', url: 'https://en.wikipedia.org/wiki/Blues_in_the_Closet_(Bud_Powell_album)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 544. Sister Sadie ─────────
  {
    id: 'sister-sadie',
    rank: 544,
    title: 'Sister Sadie',
    year: 1959,
    music: ['Horace Silver'],
    lyrics: [],
    origin: 'Horace Silver composition from the Blue Note album Blowin’ the Blues Away.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/sistersadie.htm',
    firstRecording: {
      performer: 'Horace Silver',
      recorded: '1959-08-30',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded August 30, 1959 for Blowin’ the Blues Away (Blue Note). No source calls it the first recording, but it is the composer’s own and the earliest dated version found.',
    },
    facts: ['Silver said he knew no girl named Sadie; the title simply came to him.', 'He remarked in 1961 that Hank Crawford’s version was played faster than he had intended, more in a blues-band style.', 'Silver’s single paired it with “Peace” in 1959.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/sistersadie.htm' },
      { label: 'Wikipedia: Sister Sadie', url: 'https://en.wikipedia.org/wiki/Sister_Sadie' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 545. Alfie ─────────
  {
    id: 'alfie',
    rank: 545,
    title: 'Alfie',
    year: 1966,
    music: ['Burt Bacharach'],
    lyrics: ['Hal David'],
    origin: 'Theme song of the 1966 film Alfie, starring Michael Caine.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/alfie.htm',
    firstRecording: {
      performer: 'Cilla Black',
      recorded: '1965',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded in autumn 1965 at Abbey Road for the film, produced by George Martin; issued in 1966. Sonny Rollins recorded the instrumental score in January 1966.',
    },
    facts: ['Cilla Black was chosen to sing it because the producer wanted a vocal radio hit and Sonny Rollins’s planned score was instrumental.', 'Director Lewis Gilbert reportedly felt her vocal did not fit Rollins’s jazzier score.', 'Sonny Rollins released a whole Alfie album based on the film’s music.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/alfie.htm' },
      { label: 'Wikipedia: Alfie (Burt Bacharach song)', url: 'https://en.wikipedia.org/wiki/Alfie_(Burt_Bacharach_song)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 546. Warm Valley ─────────
  {
    id: 'warm-valley',
    rank: 546,
    title: 'Warm Valley',
    year: 1940,
    music: ['Duke Ellington'],
    lyrics: ['Bob Russell'],
    origin: 'Duke Ellington feature for altoist Johnny Hodges.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/warmvalley.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra (Johnny Hodges, alto sax)',
      recorded: '1940-09',
      certainty: 'earliest-known',
      note: 'Discography snippets place a Chicago session on September 5, 1940 (other 1940 dates also surfaced, so only the month is given). Not confirmed as the first recording.',
    },
    facts: ['It was introduced in 1940 as a showcase for Johnny Hodges, and remains chiefly a vehicle for the alto saxophone.', 'Art Farmer closed his 1982 Concord album, which took the tune’s title, with a 7:52 flugelhorn reading.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/warmvalley.htm' },
      { label: 'Wikipedia: Warm Valley (Art Farmer album)', url: 'https://en.wikipedia.org/wiki/Warm_Valley' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 547. Darktown Strutters Ball ─────────
  {
    id: 'darktown-strutters-ball',
    rank: 547,
    title: 'Darktown Strutters Ball',
    year: 1917,
    music: ['Shelton Brooks'],
    lyrics: [],
    origin: 'Popular song published in 1917 by Will Rossiter.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/darktownstruttersball.htm',
    firstRecording: {
      performer: 'Six Brown Brothers',
      recorded: '1917-05-09',
      certainty: 'earliest-known',
      note: 'Wikipedia lists the Six Brown Brothers record of May 9, 1917 as the earliest; the Original Dixieland Jazz Band version (May 30, 1917, Columbia) is the best known.',
    },
    facts: ['More than three million copies of the sheet music sold.', 'Sophie Tucker put it in her vaudeville act soon after publication, and a Royal Flying Corps squadron adopted it as its tune late in World War I.', 'The Original Dixieland Jazz Band recording was inducted into the Grammy Hall of Fame in 2006.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/darktownstruttersball.htm' },
      { label: 'Wikipedia: At the Darktown Strutters’ Ball', url: 'https://en.wikipedia.org/wiki/At_the_Darktown_Strutters%27_Ball' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 548. Blue ’N’ Boogie ─────────
  {
    id: 'blue-n-boogie',
    rank: 548,
    title: 'Blue ’N’ Boogie',
    year: 1944,
    music: ['Dizzy Gillespie', 'Frank Paparelli'],
    lyrics: [],
    origin: 'Bebop standard credited to Dizzy Gillespie and Frank Paparelli.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/bluenboogie.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie Sextet (with Dexter Gordon)',
      recorded: '1945-02-09',
      certainty: 'earliest-known',
      note: 'Sweep: JazzStandards.com’s “Groovin’ High” page says Gillespie took a sextet into the studio on February 9, 1945 and recorded two new compositions, including “Blue ’N’ Boogie”; issued on Guild 1001 (MusicBrainz). The earlier “Hawkins 1944” and “February 29, 1945” claims are unsupported or impossible.',
    },
    facts: ['Wikipedia lists it among the bebop jazz standards.', 'Miles Davis’s 1954 recording was issued as the first side of Walkin’.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/bluenboogie.htm' },
      { label: 'Wikipedia: Blue ’n’ Boogie', url: 'https://en.wikipedia.org/wiki/Blue_%27n%27_Boogie' },
      { label: 'JazzStandards.com: Groovin’ High', url: 'https://www.jazzstandards.com/compositions-1/groovinhigh.htm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 549. Cabin in the Sky ─────────
  {
    id: 'cabin-in-the-sky',
    rank: 549,
    title: 'Cabin in the Sky',
    year: 1940,
    music: ['Vernon Duke'],
    lyrics: ['John Latouche'],
    origin: 'Title song of the Broadway musical Cabin in the Sky (opened October 25, 1940, Martin Beck Theatre); sung in Act I by Petunia and Little Joe.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/cabininthesky.htm',
    firstRecording: {
      performer: 'Ethel Waters',
      recorded: '1940',
      certainty: 'earliest-known',
      note: 'Songs from the show were issued in 1940 as a three-record shellac set featuring Ethel Waters; a cast-album listing includes “Cabin in the Sky”. Exact session date not found.',
    },
    facts: ['It is reprised in the show’s Act II finale.', 'Duke Ellington’s orchestra appeared in the 1943 MGM film version.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/cabininthesky.htm' },
      { label: 'Wikipedia: Cabin in the Sky (musical)', url: 'https://en.wikipedia.org/wiki/Cabin_in_the_Sky_(musical)' },
      { label: 'Cast Albums: Cabin in the Sky (Ethel Waters)', url: 'https://castalbums.org/recordings/Cabin-in-the-Sky-1940-Ethel-Waters/2785' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 550. Pick Yourself Up ─────────
  {
    id: 'pick-yourself-up',
    rank: 550,
    title: 'Pick Yourself Up',
    year: 1936,
    music: ['Jerome Kern'],
    lyrics: ['Dorothy Fields'],
    origin: 'Film Swing Time (1936), introduced by Fred Astaire and Ginger Rogers.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/pickyourselfup.htm',
    firstRecording: {
      performer: 'Fred Astaire',
      recorded: '1936-07-26',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded July 26, 1936 in Los Angeles for Brunswick (7717). Other 1936 covers are undated there, so earlier ones can’t be excluded.',
    },
    facts: ['Rogers plays a dance instructor in the film scene that introduced it.', 'It was the theme of The Johnny Carson Show (1955–56).', 'Barack Obama quoted its lyrics in his 2009 inauguration speech.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/pickyourselfup.htm' },
      { label: 'Wikipedia: Pick Yourself Up', url: 'https://en.wikipedia.org/wiki/Pick_Yourself_Up' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 551. Then I’ll Be Tired of You ─────────
  {
    id: 'then-ill-be-tired-of-you',
    rank: 551,
    title: 'Then I’ll Be Tired of You',
    year: 1934,
    music: ['Arthur Schwartz'],
    lyrics: ['Yip Harburg'],
    origin: 'Arthur Schwartz and Yip Harburg song, 1934.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/thenillbetiredofyou.htm',
    firstRecording: {
      performer: 'Freddy Martin and His Orchestra',
      recorded: '1934-08-09',
      certainty: 'earliest-known',
      note: 'One web source (not a discography) gives Freddy Martin on August 9, 1934; DAHR dates Fats Waller to 8/17/1934 and Don Mayfield to 8/22/1934. The Martin date is unconfirmed.',
    },
    facts: [],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/thenillbetiredofyou.htm' },
      { label: 'UCSB DAHR: Victor matrix BS-84106 (Fats Waller and his Rhythm)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200017692' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 552. How Insensitive ─────────
  {
    id: 'how-insensitive',
    rank: 552,
    title: 'How Insensitive',
    year: 1963,
    music: ['Antonio Carlos Jobim'],
    lyrics: ['Vinicius De Moraes', 'Norman Gimbel'],
    origin: 'Bossa nova; Portuguese title “Insensatez”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/howinsensitive.htm',
    firstRecording: {
      performer: 'Antonio Carlos Jobim',
      recorded: '1963',
      certainty: 'earliest-known',
      note: 'Wikipedia’s earliest dated item is Jobim’s Verve album The Composer of Desafinado, Plays (1963); no session date given.',
    },
    facts: ['In Brazil it is called “Insensatez”, closer to “Foolishness”.', 'The opening has been compared to Chopin’s E minor Prelude.', 'Jobim re-recorded it with Sting singing for Antônio Brasileiro.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/howinsensitive.htm' },
      { label: 'Wikipedia: How Insensitive', url: 'https://en.wikipedia.org/wiki/How_Insensitive' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 553. I Love Paris ─────────
  {
    id: 'i-love-paris',
    rank: 553,
    title: 'I Love Paris',
    year: 1953,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Can-Can (1953); introduced by Lilo.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/iloveparis.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1953-12-31',
      certainty: 'earliest-known',
      note: 'Crosby’s Decca session is the only 1953 version with a session date on Wikipedia; Les Baxter’s and Tony Martin’s 1953 versions are undated there and may be earlier.',
    },
    facts: ['A lyric line inspired the title of the 1964 film Paris When It Sizzles.', 'Caterina Valente’s German version sold over 900,000 copies in 1954.', 'Sinatra and Maurice Chevalier sang it in the 1960 Can-Can film.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/iloveparis.htm' },
      { label: 'Wikipedia: I Love Paris', url: 'https://en.wikipedia.org/wiki/I_Love_Paris' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 554. Let It Snow! Let It Snow! Let It Snow! ─────────
  {
    id: 'let-it-snow-let-it-snow-let-it-snow',
    rank: 554,
    title: 'Let It Snow! Let It Snow! Let It Snow!',
    year: 1945,
    music: ['Jule Styne'],
    lyrics: ['Sammy Cahn'],
    origin: 'Written in July 1945 in Hollywood.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/letitsnowletitsnowletitsnow.htm',
    firstRecording: {
      performer: 'Vaughn Monroe',
      recorded: '1945',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded in fall 1945 for RCA Victor; exact date not given.',
    },
    facts: ['Cahn and Styne wrote it during a July heatwave while imagining cooler weather.', 'Its lyrics never mention Christmas, yet it became a holiday classic.', 'Vaughn Monroe’s version was No. 1 on Billboard for five weeks from late December 1945.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/letitsnowletitsnowletitsnow.htm' },
      { label: 'Wikipedia: Let It Snow! Let It Snow! Let It Snow!', url: 'https://en.wikipedia.org/wiki/Let_It_Snow!_Let_It_Snow!_Let_It_Snow!' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 555. You Better Go Now ─────────
  {
    id: 'you-better-go-now',
    rank: 555,
    title: 'You Better Go Now',
    year: 1936,
    music: ['Robert Graham'],
    lyrics: ['Bickley Reichner'],
    origin: 'Revue song; Wikipedia’s account of its first stage use conflicts (New Faces of 1936 vs 1937).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/youbettergonow.htm',
    firstRecording: {
      performer: 'Fairchild and Carroll (Rae Giersdorf, vocal)',
      recorded: '1936',
      certainty: 'earliest-known',
      note: 'Sweep: Year only. DAHR lists ARC matrix P19909 by the two-piano team Edgar Fairchild and Adam Carroll with a male vocal, work title “New Faces” (search snippets; the session date could not be read), and SecondHandSongs dates it 1936. Wikipedia names a 1936 Katharyn Mayfield and Robert Bard performance as the first recorded, also undated. Billie Holiday’s Decca recording (August 14, 1945) is the earliest exact date found.',
    },
    facts: ['Billie Holiday’s 1945 version is probably the best known.', 'Wikipedia notes some sources wrongly date Percy Faith’s 1957 radio recording to December 9, 1956.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/youbettergonow.htm' },
      { label: 'Wikipedia: You Better Go Now', url: 'https://en.wikipedia.org/wiki/You_Better_Go_Now' },
      { label: 'UCSB DAHR: ARC matrix P19909 (Fairchild and Carroll)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000656913' },
      { label: 'UCSB DAHR: Decca matrix 73008 (Billie Holiday)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301225' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 556. Struttin’ with Some Barbecue ─────────
  {
    id: 'struttin-with-some-barbecue',
    rank: 556,
    title: 'Struttin’ with Some Barbecue',
    year: 1928,
    music: ['Lillian Hardin Armstrong'],
    lyrics: ['Don Raye'],
    origin: 'Written by Lil Hardin Armstrong for Louis Armstrong’s Hot Five.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/struttinwithsomebarbecue.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Hot Five',
      recorded: '1927-12-09',
      certainty: 'earliest-known',
      note: 'DAHR (OKeh matrix W82037) and other listings give December 9, 1927 in Chicago; JazzStandards.com files the tune under 1928 (release year per one database: May 1928). No earlier recording found; no source read literally says first.',
    },
    facts: ['The Hot Five session lineup per DAHR: Armstrong, Lil Hardin Armstrong (piano), Johnny St. Cyr (banjo), Kid Ory (trombone), Johnny Dodds (clarinet).', 'Some listings credit Louis Armstrong as co-composer.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/struttinwithsomebarbecue.htm' },
      { label: 'UCSB DAHR: OKeh matrix W82037', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000208696' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 557. Blue Bossa ─────────
  {
    id: 'blue-bossa',
    rank: 557,
    title: 'Blue Bossa',
    year: 1963,
    music: ['Kenny Dorham'],
    lyrics: [],
    origin: 'Kenny Dorham composition, introduced on Joe Henderson’s Blue Note debut Page One.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/bluebossa.htm',
    firstRecording: {
      performer: 'Joe Henderson (with Kenny Dorham)',
      recorded: '1963-06-03',
      certainty: 'earliest-known',
      note: 'Page One, recorded June 3, 1963 at Van Gelder Studio. Wikipedia says the tune was “introduced on” this album; that isn’t an explicit first-recording claim.',
    },
    facts: ['It blends hard bop with bossa nova and may have been influenced by Dorham’s 1961 visit to the Rio de Janeiro jazz festival.', 'It has been recorded numerous times and is in the Real Book.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/bluebossa.htm' },
      { label: 'Wikipedia: Blue Bossa', url: 'https://en.wikipedia.org/wiki/Blue_Bossa' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 558. Upper Manhattan Medical Group (UMMG) ─────────
  {
    id: 'upper-manhattan-medical-group',
    rank: 558,
    title: 'Upper Manhattan Medical Group (UMMG)',
    year: 1956,
    music: ['Billy Strayhorn'],
    lyrics: [],
    origin: 'Billy Strayhorn composition for the Ellington orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/uppermanhattanmedicalgroup.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1956-02',
      certainty: 'earliest-known',
      note: 'A recordings database lists February 7–8, 1956 (Johnny Hodges, Clark Terry among personnel); only a single secondary source, so the month only is given.',
    },
    facts: ['Art Farmer recorded it in September 1982 for his Concord album Warm Valley.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/uppermanhattanmedicalgroup.htm' },
      { label: 'Wikipedia: Warm Valley (Art Farmer album)', url: 'https://en.wikipedia.org/wiki/Warm_Valley' },
      { label: 'Music Facts DB: UMMG', url: 'https://musicfactsdb.com/Recording/Index/715237' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 559. How Long, How Long Blues ─────────
  {
    id: 'how-long-how-long-blues',
    rank: 559,
    title: 'How Long, How Long Blues',
    year: 1929,
    music: ['Leroy Carr'],
    lyrics: [],
    origin: 'Blues based on Ida Cox’s “How Long Daddy”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/howlonghowlongblues.htm',
    firstRecording: {
      performer: 'Leroy Carr and Scrapper Blackwell',
      recorded: '1928-06-19',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded June 19, 1928 in Indianapolis for Vocalion; JazzStandards.com lists 1929. Not explicitly called the first.',
    },
    facts: ['It was based on “How Long Daddy”, recorded in 1925 by Ida Cox with Papa Charlie Jackson.', 'Muddy Waters recalled it as the first song he learned to play.', 'It entered the Blues Hall of Fame in 1988 and received a Grammy Hall of Fame Award in 2012.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/howlonghowlongblues.htm' },
      { label: 'Wikipedia: How Long, How Long Blues', url: 'https://en.wikipedia.org/wiki/How_Long,_How_Long_Blues' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────── 560. After I Say I’m Sorry ─────────
  {
    id: 'after-i-say-im-sorry',
    rank: 560,
    title: 'After I Say I’m Sorry',
    year: 1926,
    music: ['Walter Donaldson'],
    lyrics: ['Abe Lyman'],
    origin: 'Published 1926.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-5/afterisayimsorry.htm',
    firstRecording: {
      performer: 'Sam Lanin',
      recorded: '1926-01-15',
      certainty: 'earliest-known',
      note: 'Wikipedia: Banner record, January 15, 1926; several other 1926 versions (Josephine Baker, Ruth Etting, California Ramblers) are dated only to the year.',
    },
    facts: ['Will Bradley and His Orchestra with Ray McKinley charted at No. 26.', 'Ella Fitzgerald recorded it for Decca on October 12, 1939.'],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-5/afterisayimsorry.htm' },
      { label: 'Wikipedia: After I Say I’m Sorry', url: 'https://en.wikipedia.org/wiki/After_I_Say_I%27m_Sorry' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
