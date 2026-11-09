// Swingster catalog, tunes #701–#720 of https://www.jazzstandards.com/compositions-7/ (LIGHT tier: stub pages)
//
// How this data was put together:
// - Credits come from the JazzStandards.com stub pages, checked against Wikipedia where it has an article.
// - Facts are paraphrased from Wikipedia (ClassicJazzStandards.com has no page for any tune in this batch).
// - Recording dates are SESSION dates where a source gave one; otherwise the year only, with the gap
//   explained in the note. Where no source dated a first recording, firstRecording is null.
// - Spotify matching was not done (the account's API access is banned), so every song's recordings list is
//   empty. The candidate versions are listed under "Pending Spotify match" in
//   research/first-recordings-701-720.md.

import type { Song, Source } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

const jsq = (page: string): Source => ({
  label: 'JazzStandards.com',
  url: `https://www.jazzstandards.com/compositions-7/${page}.htm`,
});
void cjs;

export const songs: Song[] = [
  // ───────────────────────────── 701. A Sleepin’ Bee ─────────────────────────────
  {
    id: 'a-sleepin-bee',
    rank: 701,
    title: 'A Sleepin’ Bee',
    year: 1954,
    music: ['Harold Arlen'],
    lyrics: ['Truman Capote', 'Harold Arlen'],
    origin: 'Broadway musical House of Flowers (opened December 30, 1954); introduced by Diahann Carroll.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/asleepinbee.htm',
    firstRecording: {
      performer: 'House of Flowers original Broadway cast',
      recorded: '1955-01-09',
      certainty: 'earliest-known',
      note: 'Cast album recorded for Columbia at the CBS 30th Street Studios about ten days after the show opened (AllMusic and a Sony reissue listing give January 9, 1955). The stage premiere (Diahann Carroll, December 30, 1954) is not a recording. Which singer takes this track on the cast album was not confirmed, and no source calls it the first recording.',
    },
    facts: [
      'The show House of Flowers, with a score by Arlen and a book by Truman Capote, was a flop, yet this song outlived it and became the best-known number from the score.',
      'Barbra Streisand called it her favorite song, recorded it several times and sang it on her national TV debut, on The Jack Paar Show in April 1961.',
      'The Penguin Guide to Jazz singled out Mel Tormé’s reading on Mel Tormé Swings Shubert Alley (1960) as definitive.',
    ],
    sources: [jsq('asleepinbee'), wiki('A_Sleepin%27_Bee')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 702. I’ve Got a Feeling I’m Falling ─────────────────────────────
  {
    id: 'ive-got-a-feeling-im-falling',
    rank: 702,
    title: 'I’ve Got a Feeling I’m Falling',
    year: 1929,
    music: ['Harry Link', 'Fats Waller'],
    lyrics: ['Billy Rose'],
    origin: 'Tin Pan Alley song published in 1929.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/ivegotafeelingimfalling.htm',
    firstRecording: {
      performer: 'Smith Ballew and His Orchestra',
      recorded: '1929-04-03',
      certainty: 'earliest-known',
      note: 'Earliest dated version in Wikipedia’s list of recordings (OKeh 41238); Harold Lambert followed on April 5 and the Continental Dance Orchestra on April 17, 1929. Wikipedia does not call any of them the first, and earlier unlisted sides may exist.',
    },
    facts: [
      'The song was recorded by a great many bands almost as soon as it was published in 1929.',
      'Fats Waller, one of its composers, cut his own version for Victor on August 2, 1929.',
      'Woody Allen’s film Zelig (1983) uses archival footage of Fanny Brice performing the song.',
    ],
    sources: [jsq('ivegotafeelingimfalling'), wiki('I%27ve_Got_a_Feeling_I%27m_Falling')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 703. Chinatown My Chinatown ─────────────────────────────
  {
    id: 'chinatown-my-chinatown',
    rank: 703,
    title: 'Chinatown My Chinatown',
    year: 1906,
    music: ['Jean Schwartz'],
    lyrics: ['William Jerome'],
    origin: 'Written in 1906 and later added to the 1910 revue Up and Down Broadway; a national hit in 1915.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/chinatownmychinatown.htm',
    firstRecording: {
      performer: 'American Quartet (Billy Murray)',
      recorded: '1914',
      certainty: 'earliest-known',
      note: 'Wikipedia says several recordings in late 1914 foreshadowed the 1915 hit and singles out this Victor side (matrix B-15555). Exact session date and a check for earlier sides were not done.',
    },
    facts: [
      'The tune did not catch on when first written in 1906; it became a national hit only around 1915, by which time Jerome and Schwartz had stopped working together.',
      'Its pentatonic melody and parallel fourths and fifths follow a Western “exotic” style, and the lyrics are criticized as racist stereotyping.',
      'It moved from slow ballad to fox-trot and then into hot jazz, for instance Red Nichols and His Five Pennies in August 1929.',
    ],
    sources: [jsq('chinatownmychinatown'), wiki('Chinatown,_My_Chinatown')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 704. The Party’s Over ─────────────────────────────
  {
    id: 'the-partys-over',
    rank: 704,
    title: 'The Party’s Over',
    year: 1956,
    music: ['Jule Styne'],
    lyrics: ['Betty Comden', 'Adolph Green'],
    origin: 'Broadway musical Bells Are Ringing (1956); introduced by Judy Holliday.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/thepartysover.htm',
    firstRecording: {
      performer: 'Bells Are Ringing original Broadway cast (Judy Holliday)',
      recorded: '1956-12-02',
      certainty: 'earliest-known',
      note: 'Date is for the Columbia cast-album session (library catalog and cast-album database), not for this track alone. No earlier recording was found; no source calls it the first.',
    },
    facts: [
      'Judy Holliday introduced the song on Broadway in 1956 and sang it again in the 1960 film version.',
      'SecondHandSongs lists nearly 100 cover versions.',
      'Lonnie Donegan’s 1962 version reached No. 9 on the UK singles chart.',
    ],
    sources: [jsq('thepartysover'), wiki('The_Party%27s_Over_(1956_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 705. Witchcraft ─────────────────────────────
  {
    id: 'witchcraft',
    rank: 705,
    title: 'Witchcraft',
    year: 1951,
    music: ['Cy Coleman'],
    lyrics: ['Carolyn Leigh'],
    origin: 'Popular song; Coleman reportedly first wrote it as an instrumental, for the revue Take Five (disputed).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/witchcraft.htm',
    firstRecording: {
      performer: 'Frank Sinatra',
      recorded: '1957-05-20',
      certainty: 'earliest-known',
      note: 'Earliest recording listed in Wikipedia (Capitol Studios, Hollywood, Nelson Riddle arrangement). JazzStandards.com dates the tune 1951, but no earlier recording was found; other sources dispute whether Take Five used this song. Not checked against a full discography.',
    },
    facts: [
      'Sinatra’s 1957 single reached No. 6 on the Billboard Hot 100 and was nominated at the first Grammy Awards.',
      'He re-recorded it in 1963 for Sinatra’s Sinatra and again as a duet with Anita Baker on Duets (1993).',
      'Jazz versions include Bill Evans on Portrait in Jazz (1959) and Ella Fitzgerald on Ella Returns to Berlin (1961).',
    ],
    sources: [jsq('witchcraft'), wiki('Witchcraft_(1957_song)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 706. Reflections ─────────────────────────────
  {
    id: 'reflections',
    rank: 706,
    title: 'Reflections',
    year: 1952,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Monk composition first recorded for Prestige in 1952.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/reflections.htm',
    firstRecording: {
      performer: 'Thelonious Monk Trio',
      recorded: '1952',
      certainty: 'earliest-known',
      note: 'Prestige trio sessions of October 15 and December 18, 1952; the sources found disagree on which session produced “Reflections”, so only the year is given. Not found on Monk’s Blue Note sessions.',
    },
    facts: [
      'Monk’s Prestige trio sessions of late 1952 also produced “Bemsha Swing”, which JazzStandards.com ranks at #321.',
      'The 1952 trio recordings were issued on the Prestige LP Thelonious (also collected on Thelonious Monk Trio).',
    ],
    sources: [jsq('reflections'), wiki('Thelonious_Monk_Trio')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 707. Send in the Clowns ─────────────────────────────
  {
    id: 'send-in-the-clowns',
    rank: 707,
    title: 'Send in the Clowns',
    year: 1973,
    music: ['Stephen Sondheim'],
    lyrics: ['Stephen Sondheim'],
    origin: 'Broadway musical A Little Night Music (1973), sung by Desirée (Glynis Johns) in Act Two.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/sendintheclowns.htm',
    firstRecording: {
      performer: 'Original Broadway cast (Glynis Johns), Columbia',
      recorded: '1973-03',
      certainty: 'earliest-known',
      note: 'Sweep: the original-cast album predates Frank Sinatra’s 1973 version (recorded during the June–August 1973 Ol’ Blue Eyes Is Back sessions). The Sondheim Guide gives March 18, 1973 at Columbia’s 30th Street Studio, produced by Goddard Lieberson; an Ovrtur listing gives March 4, 1973, so only the month is kept. Bobby Short sang it first on stage, but his 1973 live album is later.',
    },
    facts: [
      'Sondheim wrote it in about two days during rehearsals, using short phrases because Glynis Johns had difficulty sustaining long notes.',
      '“Clowns” is a theatre idiom for “bring on the jokes”, not circus clowns; Sondheim said it could have been called “Send in the Fools”.',
      'Judy Collins’s version won the Grammy for Song of the Year at the 1976 ceremony.',
    ],
    sources: [
      jsq('sendintheclowns'), wiki('Send_in_the_Clowns'),
      { label: 'Sondheim Guide: A Little Night Music recordings', url: 'https://sondheimguide.com/nightrecs.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 708. A Felicidade ─────────────────────────────
  {
    id: 'a-felicidade',
    rank: 708,
    title: 'A Felicidade',
    year: 1959,
    music: ['Antonio Carlos Jobim'],
    lyrics: ['Vinicius de Moraes', 'André Salvet (French lyric, “Adieu tristesse”)'],
    origin: 'Written in 1958 for the film Orfeu Negro (Black Orpheus).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/afelicidade.htm',
    firstRecording: {
      performer: 'João Gilberto',
      recorded: '1959',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Gilberto’s 1959 Odeon 78 (14.491, with “O nosso amor”) as the first recorded version; a source says he recorded it in 1959. No session date was found, and the film soundtrack (Agostinho dos Santos) is undated there.',
    },
    facts: [
      'Jobim and Moraes wrote it mostly by telephone, since Moraes was working as a diplomat in Montevideo.',
      'Orfeu Negro won the Palme d’Or at Cannes in 1959 and the 1960 Oscar for Best Foreign Language Film, spreading bossa nova worldwide.',
      'Foreign versions include the French “Adieu tristesse” and the Italian “Felicità”.',
    ],
    sources: [jsq('afelicidade'), wiki('A_Felicidade')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 709. Strollin’ ─────────────────────────────
  {
    id: 'strollin',
    rank: 709,
    title: 'Strollin’',
    year: 1960,
    music: ['Horace Silver'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/strollin.htm',
    firstRecording: {
      performer: 'Horace Silver Quintet',
      recorded: '1960-07-08',
      certainty: 'earliest-known',
      note: 'Opening track of Horace-Scope (Blue Note), recorded at Van Gelder Studio, Englewood Cliffs, in July 1960 (the 8th per Radio Swiss Jazz and a track listing). No earlier recording was found; a full Silver discography was not checked.',
    },
    facts: [
      'Silver’s Horace-Scope was his first album of the 1960s and opens with this tune.',
      'The quintet on the date was Blue Mitchell, Junior Cook, Silver, Gene Taylor and Roy Brooks.',
    ],
    sources: [jsq('strollin'), wiki('Horace-Scope')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───── 710. Robbin’s Nest ─────────────────────────────
  {
    id: 'robbins-nest',
    rank: 710,
    title: 'Robbin’s Nest',
    year: 1947,
    music: ['Charles Thompson', 'Illinois Jacquet'],
    lyrics: [],
    origin: 'Written by pianist Sir Charles Thompson.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/robbinsnest.htm',
    firstRecording: {
      performer: 'Illinois Jacquet (with Sir Charles Thompson, piano)',
      recorded: '1947-05-21',
      certainty: 'earliest-known',
      note: 'Apollo session; date from a NEPM obituary and a discography listing, not a primary discography. Writing credit varies between sources (Thompson alone, or Thompson and Jacquet).',
    },
    facts: [
      'Thompson introduced the tune while playing in Illinois Jacquet’s group in 1947.',
      'Composer credit differs by source: Wikipedia names Thompson, while DAHR and other listings add Jacquet.',
    ],
    sources: [
      jsq('robbinsnest'),
      { label: 'NEPM: Sir Charles Thompson obituary', url: 'https://www.nepm.org/jazz-world/2022-12-13/sir-charles-thompson-r-i-p' },
      wiki('Charles_Thompson_(jazz)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 711. Squatty Roo ─────────────────────────────
  {
    id: 'squatty-roo',
    rank: 711,
    title: 'Squatty Roo',
    year: 1941,
    music: ['Johnny Hodges'],
    lyrics: [],
    origin: 'Johnny Hodges small-group side from the Ellington band, 1941.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/squattyroo.htm',
    firstRecording: {
      performer: 'Johnny Hodges and His Orchestra',
      recorded: '1941-07-03',
      certainty: 'earliest-known',
      note: 'Victor session in Hollywood (matrix PBS-061346), issued on Bluebird B-11447 in early 1942. No source says it is the first recording; no earlier one was found.',
    },
    facts: [
      '“Squatty Roo” was one of Hodges’s nicknames.',
      'Catalogs spell the title several ways, including “Squaty Roo”.',
    ],
    sources: [
      jsq('squattyroo'),
      { label: 'UCSB DAHR: Victor matrix PBS-061346', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200049159' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 712. Jumpin’ with Symphony Sid ─────────────────────────────
  {
    id: 'jumpin-with-symphony-sid',
    rank: 712,
    title: 'Jumpin’ with Symphony Sid',
    year: 1949,
    music: ['Lester Young'],
    lyrics: ['Buddy Feyne'],
    origin: 'Lester Young tune named for New York jazz disc jockey Symphony Sid Torin; recorded for Aladdin.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/jumpinwithsymphonysid.htm',
    firstRecording: {
      performer: 'Lester Young and His Sextet',
      recorded: '1946-10',
      certainty: 'earliest-known',
      note: 'Sweep: Aladdin recording made in Chicago. Dates disagree: the notes to Blue Note’s 1995 The Complete Aladdin Recordings of Lester Young place it in Chicago, October 1946 (SecondHandSongs, seen in search results, also gives October 1946 / January 1947), while the 1978 Blue Note LP The Aladdin Sessions put the same Chicago session on February 18, 1947 and another source says December 1947. The newer, more detailed 1995 notes are followed here. All these dates are earlier than the 1949 year JazzStandards.com gives the tune.',
    },
    facts: [
      'The tune honors the radio host Symphony Sid Torin.',
      'King Pleasure later made a vocal adaptation of it, dated by SecondHandSongs to December 1952 or 1953.',
    ],
    sources: [
      jsq('jumpinwithsymphonysid'),
      { label: 'SecondHandSongs: Jumpin’ with Symphony Sid', url: 'https://secondhandsongs.com/performance/306990/all' },
      { label: 'Discogs: The Complete Aladdin Recordings of Lester Young (1995, notes)', url: 'https://www.discogs.com/release/2595673-Lester-Young-The-Complete-Aladdin-Recordings-Of-Lester-Young' },
      { label: 'Discogs: The Aladdin Sessions (1978, notes)', url: 'https://www.discogs.com/release/4814900-Lester-Young-The-Aladdin-Sessions' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 713. Desafinado ─────────────────────────────
  {
    id: 'desafinado',
    rank: 713,
    title: 'Desafinado',
    year: 1959,
    music: ['Antonio Carlos Jobim'],
    lyrics: ['Newton Mendonça', 'Jon Hendricks (English)', 'Jessie Cavanaugh (English)'],
    origin: 'Bossa nova composed in 1959; made famous on João Gilberto’s Chega de Saudade.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/desafinado.htm',
    firstRecording: {
      performer: 'João Gilberto',
      recorded: '1958-11-10',
      certainty: 'documented',
      note: 'Sweep: Time Out Lisboa says the song’s first recording (“primeiro registo”) was by João Gilberto on November 10, 1958; the same date appears in other bossa nova histories. Issued on an Odeon 78 backed with “Hô-bá-lá-lá”, then on the LP Chega de Saudade (1959).',
    },
    facts: [
      'The title means “out of tune” and answered critics who said bossa nova suited people who could not sing.',
      'The Stan Getz and Charlie Byrd version from Jazz Samba (1962) reached No. 15 on the US Hot 100.',
      'Ella Fitzgerald’s 1962 single, with Jon Hendricks’s English lyric, charted at No. 38.',
    ],
    sources: [
      jsq('desafinado'), wiki('Desafinado'),
      { label: 'Time Out Lisboa: Dez versões de Desafinado', url: 'https://www.timeout.pt/lisboa/pt/musica/dez-versoes-de-desafinado' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 714. The Mooche ─────────────────────────────
  {
    id: 'the-mooche',
    rank: 714,
    title: 'The Mooche',
    year: 1929,
    music: ['Duke Ellington', 'Irving Mills'],
    lyrics: [],
    origin: 'Ellington “jungle style” piece of the Cotton Club era, published October 1928.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/themooche.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra (with Baby Cox, scat vocal)',
      recorded: '1928-10-01',
      certainty: 'earliest-known',
      note: 'OKeh matrix W401175 (DAHR). Wikipedia calls this the original recording; it is dated 1928, though JazzStandards.com lists the tune under 1929. Wikipedia does not literally say “first”, so earliest-known.',
    },
    facts: [
      'Ellington wrote it for a high reed trio, with clarinet and plunger-muted trumpet in his “jungle style”.',
      'Bubber Miley’s muted trumpet, Lonnie Johnson’s guitar solo and Baby Cox’s wordless vocal are all on the first record.',
      'Ellington said in 1933 that the title referred to a lazy gait of some Harlem residents.',
    ],
    sources: [
      jsq('themooche'),
      wiki('The_Mooche'),
      { label: 'UCSB DAHR: OKeh matrix W401175', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000210002' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 715. Loveless Love ─────────────────────────────
  {
    id: 'loveless-love',
    rank: 715,
    title: 'Loveless Love',
    year: 1921,
    music: ['W.C. Handy', 'Sy Oliver'],
    lyrics: [],
    origin: 'W.C. Handy’s 1921 reworking of the folk song “Careless Love”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/lovelesslove.htm',
    firstRecording: {
      performer: 'Ernest Hare',
      recorded: '1921-01-04',
      certainty: 'earliest-known',
      note: 'Edison matrix 7717, New York (UCSB). One source also mentions a Noble Sissle recording in January 1921 (Pathé 20493) without a day, so which came first is unresolved.',
    },
    facts: [
      'Handy copyrighted it in 1921 through Pace & Handy, although some accounts give 1926.',
      'It is a version of the older folk song “Careless Love”, which Bessie Smith and Papa Celestin recorded in 1925.',
    ],
    sources: [
      jsq('lovelesslove'),
      wiki('Careless_Love'),
      { label: 'UCSB: Edison matrix 7717', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000154721' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 716. Candy ─────────────────────────────
  {
    id: 'candy',
    rank: 716,
    title: 'Candy',
    year: 1945,
    music: ['Alex Kramer'],
    lyrics: ['Mack David', 'Joan Whitney'],
    origin: 'Popular song published in 1944.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/candy.htm',
    firstRecording: {
      performer: 'Johnny Mercer and the Pied Pipers with Jo Stafford',
      recorded: '1944-12-06',
      certainty: 'earliest-known',
      note: 'Date from a 45worlds label listing of Capitol 183 (master 509-2-A, Los Angeles), not a discography; partly confirmed. Wikipedia lists this as the earliest recording; the Mosaic Mercer list shows an October 1944 date only for the B-side.',
    },
    facts: [
      'The Mercer record reached No. 2 on the Billboard Best Seller chart, charting from February 22, 1945.',
      'Dinah Shore’s version reached No. 10 that spring.',
      'Mercer said it suited his limited range for ballads.',
    ],
    sources: [
      jsq('candy'),
      wiki('Candy_(1944_song)'),
      { label: '45worlds: Capitol 183', url: 'https://mail.45worlds.com/78rpm/record/nc216013us' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 717. What Are You Doing the Rest of Your Life ─────────────────────────────
  {
    id: 'what-are-you-doing-the-rest-of-your-life',
    rank: 717,
    title: 'What Are You Doing the Rest of Your Life',
    year: 1969,
    music: ['Michel Legrand'],
    lyrics: ['Alan Bergman', 'Marilyn Bergman'],
    origin: 'Film The Happy Ending (1969); sung in the film by Michael Dees; Oscar-nominated.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/whatareyoudoingtherestofyourlife.htm',
    firstRecording: {
      performer: 'Michael Dees (film soundtrack)',
      recorded: '1969',
      certainty: 'earliest-known',
      note: 'Soundtrack version released December 21, 1969; the session date was not found. Streisand’s 1969 promo single is of the same year.',
    },
    facts: [
      'Legrand had written eight melodies that failed for the film before Marilyn Bergman proposed an opening line that led to the final tune.',
      'It lost the Oscar for Best Original Song to “Raindrops Keep Fallin’ on My Head”.',
      'Sarah Vaughan’s 1972 version, arranged by Legrand, won him a Grammy for best arrangement accompanying a vocalist.',
    ],
    sources: [jsq('whatareyoudoingtherestofyourlife'), wiki('What_Are_You_Doing_the_Rest_of_Your_Life%3F')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 718. Isfahan ─────────────────────────────
  {
    id: 'isfahan',
    rank: 718,
    title: 'Isfahan',
    year: 1964,
    music: ['Duke Ellington', 'Billy Strayhorn'],
    lyrics: [],
    origin: 'Strayhorn first wrote it as “Elf” before Ellington’s 1963 tour of the Middle East; reworked for The Far East Suite (1967).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/isfahan.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1963',
      certainty: 'earliest-known',
      note: 'Wikipedia says a version appears on Studio Sessions New York 1963 (issued 1988); a sheet-music listing gives July 18, 1963. The familiar Johnny Hodges version dates from December 1966 (Far East Suite, RCA Victor Studio A). 1963 session date unconfirmed.',
    },
    facts: [
      'Johnny Hodges plays the alto saxophone solo on the Far East Suite recording.',
      'The title refers to the city of Isfahan in Iran.',
      'Critics Richard Cook and Brian Morton called it arguably the most beautiful item in the whole Ellington–Strayhorn output.',
    ],
    sources: [jsq('isfahan'), wiki('Isfahan_(song)'), wiki('Far_East_Suite')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 719. Somewhere ─────────────────────────────
  {
    id: 'somewhere',
    rank: 719,
    title: 'Somewhere',
    year: 1956,
    music: ['Leonard Bernstein'],
    lyrics: ['Stephen Sondheim'],
    origin: 'Broadway musical West Side Story (opened September 1957), sung offstage by Reri Grist as Consuelo.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/somewhere.htm',
    firstRecording: {
      performer: 'West Side Story original Broadway cast (Reri Grist)',
      recorded: '1957-09-29',
      certainty: 'earliest-known',
      note: 'Cast-album session date, Columbia 30th Street Studio (Wikipedia mirror and a track database; no session log seen). JazzStandards.com dates the tune 1956, but no earlier recording was found.',
    },
    facts: [
      'Bernstein wrote the melody years earlier for a ballet; the creators then decided it should be sung, but Robbins kept the singer offstage so as not to distract from the dance.',
      'Sondheim later called his lyric embarrassing, objecting to a stressed “a” in the opening line.',
      'Bernstein reused the tune in his 1961 Symphonic Dances from West Side Story.',
    ],
    sources: [jsq('somewhere'), wiki('Somewhere_(West_Side_Story_song)'), wiki('West_Side_Story_(Original_Broadway_Cast)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 720. Estate ─────────────────────────────
  {
    id: 'estate',
    rank: 720,
    title: 'Estate',
    year: 1960,
    music: ['Bruno Martino'],
    lyrics: ['Bruno Brighetti'],
    origin: 'Italian song from 1960; “Estate” means “summer”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-7/estate.htm',
    firstRecording: {
      performer: 'Bruno Martino',
      recorded: '1960',
      certainty: 'earliest-known',
      note: 'Sweep: Martino’s own single (Estate / Ed è subito sera, La Voce del Padrone), issued in 1960 per Italian Wikipedia, whose infobox gives July 12, 1960 as the release date. No session date was found, and no earlier recording of the 1960 song is known.',
    },
    facts: [
      'It was a minor hit in Italy and became a worldwide jazz standard largely through João Gilberto’s interpretation.',
      'Wikipedia lists Chet Baker, Shirley Horn, Michel Petrucciani and Toots Thielemans among those who have recorded it.',
    ],
    sources: [
      jsq('estate'), wiki('Estate_(song)'), wiki('Bruno_Martino'),
      { label: 'Wikipedia (Italian): Estate (Bruno Martino)', url: 'https://it.wikipedia.org/wiki/Estate_(Bruno_Martino)' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
