// Swingster catalog, tunes #441–#460 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for each of these tunes (credits and audio samples), so the
//   song background ("facts") is paraphrased from Wikipedia song articles. None of these tunes has a
//   ClassicJazzStandards.com page.
// - firstRecording is the earliest DATED recording found (session dates, never reissue dates), mostly from
//   Wikipedia, with DAHR / Library of Congress / discography listings where they were found. Nothing is
//   marked 'documented' unless a source says outright that it was the first recording.
// - Spotify is off limits for this batch, so every song's recordings list is empty. The researched candidate
//   versions are listed under "Pending Spotify match" in research/first-recordings-441-460.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 441. Chloe ─────────────────────────────
  {
    id: 'chloe',
    rank: 441,
    title: 'Chloe',
    year: 1927,
    music: ['Charles N. Daniels'],
    lyrics: ['Gus Kahn'],
    origin: 'Published in 1927 (Daniels used the pen name Neil Morét); the sheet music links it to the Broadway revue Africana. Often titled “Chlo-e (Song of the Swamp)”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/chloe.htm',
    firstRecording: {
      performer: 'Douglas Richardson',
      recorded: '1927-09',
      certainty: 'documented',
      note: 'Wikipedia calls Richardson’s Columbia record (made in Los Angeles in September 1927) the first recording; the first instrumental version followed in December 1927 (Victor All-Star Orchestra). Only the month is given.',
    },
    facts: [
      'Composer Charles N. Daniels published it through his own Villa Morét imprint in San Francisco; the cover pictured Ethel Waters and tied it to the revue Africana.',
      'The Paul Whiteman Concert Orchestra’s 1928 arrangement, with a vocal by Austin Young, seems to have made the song popular.',
      'Radio plays in the early 1930s were popular enough to inspire a 1934 horror film titled Chloe, Love Is Calling You.',
      'Spike Jones and His City Slickers recorded the best-known parody in 1945, and Louis Armstrong’s vocal version came in 1952.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/chloe.htm' },
      wiki('Chlo-e_(Song_of_the_Swamp)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 442. Dream ─────────────────────────────
  {
    id: 'dream',
    rank: 442,
    title: 'Dream',
    year: 1945,
    music: ['Johnny Mercer'],
    lyrics: ['Johnny Mercer'],
    origin: 'Written by Mercer in 1944 as the closing theme of his radio program; published in 1945.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/dream.htm',
    firstRecording: {
      performer: 'The Pied Pipers (June Hutton, lead; Paul Weston Orchestra)',
      recorded: '1945',
      certainty: 'earliest-known',
      note: 'Sweep: Capitol 185 (matrix 512), the hit version; its session date was not found. 45worlds dates the record to February 1945, so the year shown is its release year, and it was on sale before Frank Sinatra’s Columbia session (March 6, 1945, per a MusicBrainz listing). The session could fall in late 1944, after June Hutton joined the group. No source calls it the first recording.',
    },
    facts: [
      'Johnny Mercer wrote both words and music, originally as a theme song for his own radio show.',
      'The Pied Pipers, with June Hutton as lead voice, recorded it for Capitol; it reached No. 1 in March 1945 and was the group’s biggest hit.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/dream.htm' },
      wiki('Dream_(1944_song)'),
      { label: '78discography: Capitol 100 series', url: 'https://78discography.com/Capitol100.htm' },
      { label: '45worlds: Capitol 185', url: 'https://www.45worlds.com/78rpm/record/nc009855us' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 443. So in Love (Am I) ─────────────────────────────
  {
    id: 'so-in-love',
    rank: 443,
    title: 'So in Love (Am I)',
    year: 1948,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Kiss Me, Kate (1948), introduced by Patricia Morison.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/soinlove.htm',
    firstRecording: {
      performer: 'Dinah Shore',
      recorded: '1948-12',
      certainty: 'earliest-known',
      note: 'Earliest recording with a month on Wikipedia (Columbia 38399, December 1948). Tommy Dorsey’s record (vocal Denny Dennis) and the Broadway cast album are also dated only “1948”, so one of them could be earlier. Not stated to be the first.',
    },
    facts: [
      'In Kiss Me, Kate (loosely based on The Taming of the Shrew), Lilli Vanessi sings it after receiving flowers meant for someone else.',
      'Several 1948–49 pop releases were coupled with other Kiss Me, Kate numbers; Patti Page’s 1949 version reached No. 13.',
      'Ella Fitzgerald recorded it for her 1956 Cole Porter Songbook, and Chick Corea’s trio version came in 1989.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/soinlove.htm' },
      wiki('So_in_Love'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 444. Teach Me Tonight ─────────────────────────────
  {
    id: 'teach-me-tonight',
    rank: 444,
    title: 'Teach Me Tonight',
    year: 1953,
    music: ['Gene de Paul'],
    lyrics: ['Sammy Cahn'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/teachmetonight.htm',
    firstRecording: {
      performer: 'Janet Brace',
      recorded: '1954',
      certainty: 'earliest-known',
      note: 'Wikipedia says hers “apparently” was the first version; it reached Billboard on October 23, 1954. No session date found.',
    },
    facts: [
      'Five versions charted in 1954–55: Janet Brace, Jo Stafford, Dinah Washington, Helen Grayco and the DeCastro Sisters.',
      'Dinah Washington’s version hit No. 4 on the R&B chart and entered the Grammy Hall of Fame in 1999.',
      'The DeCastro Sisters’ record, a No. 2 pop hit in 1955, was the most successful.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/teachmetonight.htm' },
      wiki('Teach_Me_Tonight'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 445. The Night We Called It a Day ─────────────────────────────
  {
    id: 'the-night-we-called-it-a-day',
    rank: 445,
    title: 'The Night We Called It a Day',
    year: 1944,
    music: ['Matt Dennis'],
    lyrics: ['Tom Adair'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/thenightwecalleditaday.htm',
    firstRecording: {
      performer: 'Frank Sinatra',
      recorded: '1942',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Sinatra’s 1942 Bluebird record (11463), his first solo recording, as the earliest and says the song was published in 1941 (JazzStandards.com says 1944). Month and day not given.',
    },
    facts: [
      'Wikipedia dates the song to 1941; Sinatra’s 1942 Bluebird disc, arranged by Axel Stordahl, was his first solo record.',
      'Sinatra recorded it again for Columbia in 1947 and Capitol in 1957.',
      'Milt Jackson and John Coltrane recorded it in 1959 for Bags & Trane; Bob Dylan sang it on Shadows in the Night (2015).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/thenightwecalleditaday.htm' },
      wiki('The_Night_We_Called_It_a_Day_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 446. They Didn't Believe Me ─────────────────────────────
  {
    id: 'they-didnt-believe-me',
    rank: 446,
    title: 'They Didn’t Believe Me',
    year: 1914,
    music: ['Jerome Kern'],
    lyrics: ['Herbert Reynolds'],
    origin: 'Added to the American production of the musical The Girl from Utah (Knickerbocker Theatre, August 14, 1914).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/theydidntbelieveme.htm',
    firstRecording: {
      performer: 'George Grossmith Jr. and Haidee de Rance',
      recorded: '1915-06-08',
      certainty: 'earliest-known',
      note: 'Earliest exactly dated recording on Wikipedia (HMV 04129, London). An Alice Green and Harry Macdonough record is dated only “1915”.',
    },
    facts: [
      'Kern and Reynolds wrote it as one of five numbers added when The Girl from Utah moved from Britain to Broadway.',
      'It was one of Kern’s first big hits; its 4/4 feel suited the fox-trot craze rather than European waltz habits.',
      'World War I soldiers adopted it ironically, and it returns as “We’ll Never Tell Them” in Oh, What a Lovely War!',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/theydidntbelieveme.htm' },
      wiki('They_Didn%27t_Believe_Me'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 447. The Breeze and I ─────────────────────────────
  {
    id: 'the-breeze-and-i',
    rank: 447,
    title: 'The Breeze and I',
    year: 1928,
    music: ['Ernesto Lecuona'],
    lyrics: ['Al Stillman'],
    origin: 'Adapted from “Andalucía”, a movement of Lecuona’s 1928 Suite Andalucía; Stillman added English words in 1940.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/thebreezeandi.htm',
    firstRecording: {
      performer: 'Jimmy Dorsey and His Orchestra (Bob Eberly, vocal)',
      recorded: '1940-04-18',
      certainty: 'earliest-known',
      note: 'Earliest recording Wikipedia lists for the English-lyric song (Decca 3150). The instrumental “Andalucía” was composed in 1928, but no earlier recording was found.',
    },
    facts: [
      'The Cuban composer Ernesto Lecuona wrote it as an instrumental called “Andalucía”; Spanish and then English lyrics came later.',
      'Jimmy Dorsey’s 1940 record peaked at No. 2 on Billboard.',
      'Caterina Valente’s 1955 version reached No. 5 in the UK and No. 13 in the US.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/thebreezeandi.htm' },
      wiki('The_Breeze_and_I'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 448. Air Mail Special ─────────────────────────────
  {
    id: 'air-mail-special',
    rank: 448,
    title: 'Air Mail Special',
    year: 1941,
    music: ['Benny Goodman', 'Jimmy Mundy', 'Charlie Christian'],
    lyrics: [],
    origin: 'Swing instrumental for the Benny Goodman Sextet, first recorded as “Good Enough to Keep”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/airmailspecial.htm',
    firstRecording: {
      performer: 'Benny Goodman Sextet (Charlie Christian, guitar), as “Good Enough to Keep”',
      recorded: '1940',
      certainty: 'earliest-known',
      note: 'A library discography record lists a Goodman Sextet take of “Good Enough to Keep (Air Mail Special)” in New York on 1940-02-07 and another in Hollywood in June 1940 (a second listing gives 1940-06-11); only the year is certain. JazzStandards.com dates the tune 1941 (probably the release). Recorded under another title.',
    },
    facts: [
      'It is credited to Goodman, arranger Jimmy Mundy and guitarist Charlie Christian, and was first recorded under the title “Good Enough to Keep”.',
      'Ella Fitzgerald turned it into a scat-singing showpiece, for example live at Newport in 1957.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/airmailspecial.htm' },
      wiki('Air_Mail_Special'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 449. You Are Too Beautiful ─────────────────────────────
  {
    id: 'you-are-too-beautiful',
    rank: 449,
    title: 'You Are Too Beautiful',
    year: 1932,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Film Hallelujah, I’m a Bum (1933), sung by Al Jolson.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/youaretoobeautiful.htm',
    firstRecording: {
      performer: 'Dick Haymes',
      recorded: '1945-08-03',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on Wikipedia (Decca 23750). Jolson sang it in the 1933 film, but no Jolson record of it was found, and a film performance does not count as a recording.',
    },
    facts: [
      'Rodgers and Hart wrote it for the 1933 film Hallelujah, I’m a Bum, where Al Jolson sang it.',
      'It became a pop and jazz standard in the 1940s, starting with records by Dick Haymes and Frank Sinatra in 1945.',
      'Thelonious Monk recorded a solo version in 1956, and John Coltrane and Johnny Hartman made it a highlight of their 1963 album.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/youaretoobeautiful.htm' },
      wiki('You_Are_Too_Beautiful'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 450. How About You ─────────────────────────────
  {
    id: 'how-about-you',
    rank: 450,
    title: 'How About You',
    year: 1941,
    music: ['Burton Lane'],
    lyrics: ['Ralph Freed'],
    origin: 'MGM film Babes on Broadway (1941), sung by Judy Garland and Mickey Rooney.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/howaboutyou.htm',
    firstRecording: {
      performer: 'Judy Garland',
      recorded: '1941',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Garland’s 1941 recording (the Babes on Broadway material) first; no session date found. Frank Sinatra with Tommy Dorsey followed in December 1941.',
    },
    facts: [
      'Originally a comic duet for Garland and Rooney in Babes on Broadway, it is rarely recorded that way.',
      'Lyrics are often updated for the singer; Sinatra’s 1956 version names Jimmy Durante, and Bobby Darin’s name-checks the Kennedys.',
      'Bing Crosby and Rosemary Clooney sang it on Fancy Meeting You Here (1958).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/howaboutyou.htm' },
      wiki('How_About_You%3F'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 451. Back in Your Own Backyard ─────────────────────────────
  {
    id: 'back-in-your-own-backyard',
    rank: 451,
    title: 'Back in Your Own Backyard',
    year: 1927,
    music: ['Dave Dreyer'],
    lyrics: ['Al Jolson', 'Billy Rose'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/backinyourownbackyard.htm',
    firstRecording: {
      performer: 'Ruth Etting',
      recorded: '1928-01-03',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on Wikipedia (Columbia 1288-D). Al Jolson recorded it on 1928-03-08 for Brunswick. JazzStandards.com dates the song 1927; Wikipedia says 1928.',
    },
    facts: [
      'Jolson shares the lyric credit with Billy Rose; he sang it in the early sound film Say It with Songs (1929).',
      'In Jolson Sings Again (1949) Larry Parks mimed to Jolson’s voice.',
      'Fletcher Henderson (1937) and Billie Holiday (1938) gave it a swing treatment.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/backinyourownbackyard.htm' },
      wiki('Back_in_Your_Own_Backyard'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 452. Don't You Know I Care? ─────────────────────────────
  {
    id: 'dont-you-know-i-care',
    rank: 452,
    title: 'Don’t You Know I Care?',
    year: 1944,
    music: ['Duke Ellington'],
    lyrics: ['Mack David'],
    origin: 'Ellington song also titled “Don’t You Know I Care (Or Don’t You Care to Know)”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/dontyouknowicare.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1944-12-01',
      certainty: 'earliest-known',
      note: 'Victor session listing (matrix D4-VB-455), 78rpm and library discography entries; Al Hibbler is credited as vocalist in one listing, but sources conflict. No earlier recording found.',
    },
    facts: [
      'Ellington’s Victor 78 was coupled with “I’m Beginning to See the Light”.',
      'Johnny Hartman recorded it for his album I Just Dropped By to Say Hello.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/dontyouknowicare.htm' },
      { label: '78rpm discography listing', url: 'https://mail.45worlds.com/78rpm/record/201618' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 453. I'll Be Seeing You ─────────────────────────────
  {
    id: 'ill-be-seeing-you',
    rank: 453,
    title: 'I’ll Be Seeing You',
    year: 1938,
    music: ['Sammy Fain'],
    lyrics: ['Irving Kahal'],
    origin: 'Interpolated into the Broadway musical Right This Way (1938), which closed after fifteen performances.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/illbeseeingyou.htm',
    firstRecording: {
      performer: 'Dick Todd',
      recorded: '1940',
      certainty: 'earliest-known',
      note: 'Wikipedia names Dick Todd’s 1940 Bluebird record as the earliest recording. Frank Sinatra with Tommy Dorsey also recorded it in 1940. No session dates found.',
    },
    facts: [
      'The song flopped with the show but became a wartime classic; Bing Crosby’s 1944 version hit No. 1.',
      'Billie Holiday’s 1944 recording was the final transmission sent to NASA’s Opportunity rover in 2019.',
      'Doc Severinsen’s band closed Johnny Carson’s last Tonight Show with it in 1992.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/illbeseeingyou.htm' },
      wiki('I%27ll_Be_Seeing_You_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 454. Who's Sorry Now? ─────────────────────────────
  {
    id: 'whos-sorry-now',
    rank: 454,
    title: 'Who’s Sorry Now?',
    year: 1923,
    music: ['Ted Snyder'],
    lyrics: ['Bert Kalmar', 'Harry Ruby'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/whossorrynow.htm',
    firstRecording: {
      performer: 'The Original Memphis Five',
      recorded: '1923-03-22',
      certainty: 'earliest-known',
      note: 'Victor 19052 (DAHR and Library of Congress date it 1923-03-22). Isham Jones’s hit version was recorded 1923-05-04 per Wikipedia. Not stated to be the first.',
    },
    facts: [
      'Credited to Ted Snyder, Bert Kalmar and Harry Ruby; Kalmar and Ruby were an established songwriting team.',
      'Isham Jones’s 1923 foxtrot arrangement became the hit of that year.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/whossorrynow.htm' },
      wiki('Who%27s_Sorry_Now%3F_(song)'),
      { label: 'UCSB DAHR: Victor 19052', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/14005' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 455. I Could Write a Book ─────────────────────────────
  {
    id: 'i-could-write-a-book',
    rank: 455,
    title: 'I Could Write a Book',
    year: 1940,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical Pal Joey (1940), introduced by Gene Kelly and Leila Ernst.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/icouldwriteabook.htm',
    firstRecording: {
      performer: 'Bob Chester and His Orchestra (Bill Darnell, vocal)',
      recorded: '1941-01-06',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix BS-058757-1, New York, January 6, 1941 (DAHR), issued on Bluebird B-11017, two weeks after Pal Joey opened. Joe Reichman (Marion Shaw, vocal) followed on Victor on January 28, 1941 (DAHR). One site calls Artie Shaw’s 1945 record the first studio recording, but both of these are earlier. No source calls them the first.',
    },
    facts: [
      'Gene Kelly and Leila Ernst introduced it in Pal Joey; a 1941 Time review called it “sweet”.',
      'Harry Connick Jr.’s version appears in the film When Harry Met Sally… (1989).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/icouldwriteabook.htm' },
      wiki('I_Could_Write_a_Book'),
      { label: 'DAHR: Victor matrix BS-058757 (Bob Chester)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200048005' },
      { label: 'DAHR: Victor matrix BS-060384 (Joe Reichman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200048629' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 456. For Heaven's Sake ─────────────────────────────
  {
    id: 'for-heavens-sake',
    rank: 456,
    title: 'For Heaven’s Sake',
    year: 1946,
    music: ['Sherman Edwards', 'Donald Meyer', 'Elise Bretton'],
    lyrics: ['Sherman Edwards', 'Donald Meyer', 'Elise Bretton'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/forheavenssake.htm',
    firstRecording: {
      performer: 'Ray McKinley and His Orchestra (Marcy Lutes, vocal)',
      recorded: '1947-12-31',
      certainty: 'earliest-known',
      note: 'Sweep: Victor matrix D7VB-3109, December 31, 1947 (DAHR), issued on Victor 20-2913, whose DAHR entry credits Bretton, Edwards and Meyer. Adele Clark’s Decca matrix L 4800 is listed in DAHR with the same date, so the two are tied; neither source calls its recording the first.',
    },
    facts: [
      'Sherman Edwards, who later wrote the musical 1776, is credited with Donald Meyer and Elise Bretton.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/forheavenssake.htm' },
      { label: 'Wikipedia: Sherman Edwards', url: 'https://en.wikipedia.org/wiki/Sherman_Edwards' },
      { label: 'DAHR: Victor 20-2913 (Ray McKinley)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/438456' },
      { label: 'DAHR: Decca matrix L 4800 (Adele Clark)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000271223' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 457. Have Yourself a Merry Little Christmas ─────────────────────────────
  {
    id: 'have-yourself-a-merry-little-christmas',
    rank: 457,
    title: 'Have Yourself a Merry Little Christmas',
    year: 1944,
    music: ['Ralph Blane', 'Hugh Martin'],
    lyrics: ['Ralph Blane', 'Hugh Martin'],
    origin: 'MGM film Meet Me in St. Louis (1944), sung by Judy Garland.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/haveyourselfamerrylittlechristmas.htm',
    firstRecording: {
      performer: 'Judy Garland (film pre-recording)',
      recorded: '1943-12-04',
      certainty: 'earliest-known',
      note: 'A Judy Room production note, cited by Wikipedia, says she pre-recorded it for the film on 1943-12-04. Her Decca single (a No. 27 hit) was issued in 1944; its session date was not found.',
    },
    facts: [
      'Garland and director Vincente Minnelli found Hugh Martin’s first, gloomier lyrics too sad, so he rewrote them before filming.',
      'Martin wrote both words and music, though credit is shared with Ralph Blane.',
      'Sinatra recorded the original lyrics in 1948, then had Martin brighten them for his 1957 Christmas album.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/haveyourselfamerrylittlechristmas.htm' },
      wiki('Have_Yourself_a_Merry_Little_Christmas'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 458. Lady Bird ─────────────────────────────
  {
    id: 'lady-bird',
    rank: 458,
    title: 'Lady Bird',
    year: 1947,
    music: ['Tadd Dameron'],
    lyrics: [],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/ladybird.htm',
    firstRecording: {
      performer: 'Tadd Dameron Sextet (Fats Navarro, trumpet)',
      recorded: '1948-09',
      certainty: 'earliest-known',
      note: 'A discography booklet (Musica Jazz MJCD 1417) lists it at a Blue Note session of 1948-09-13; another listing gives 1948-09-26 for a different lineup, so only the month is used. JazzStandards.com says 1947, Wikipedia says written about 1939 and released 1948.',
    },
    facts: [
      'A sixteen-bar tune whose chord pattern gave jazz the “Tadd Dameron turnaround”.',
      'Miles Davis’s “Half Nelson” uses nearly the same changes.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/ladybird.htm' },
      wiki('Lady_Bird_(composition)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 459. All Too Soon ─────────────────────────────
  {
    id: 'all-too-soon',
    rank: 459,
    title: 'All Too Soon',
    year: 1940,
    music: ['Duke Ellington'],
    lyrics: ['Carl Sigman'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/alltoosoon.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1940',
      certainty: 'earliest-known',
      note: 'Wikipedia says Ellington recorded it in 1940 (the Blanton-Webster band; reissued on Never No Lament); exact session date not found. Mildred Bailey’s 1941-06-13 Decca record is the earliest cover Wikipedia lists.',
    },
    facts: [
      'An Ellington composition with a later lyric by Carl Sigman; Ellington re-recorded it several times, including in the mid-1950s.',
      'Sarah Vaughan, Ella Fitzgerald (1958) and Peggy Lee with George Shearing (1959) recorded vocal versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/alltoosoon.htm' },
      wiki('All_Too_Soon'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 460. Fools Rush In ─────────────────────────────
  {
    id: 'fools-rush-in-where-angels-fear-to-tread',
    rank: 460,
    title: 'Fools Rush In (Where Angels Fear to Tread)',
    year: 1940,
    music: ['Rube Bloom'],
    lyrics: ['Johnny Mercer'],
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/foolsrushin.htm',
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Frank Sinatra, vocal)',
      recorded: '1940-03-29',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on Wikipedia; Tony Martin (Decca) and Glenn Miller with Ray Eberle (Bluebird) followed on 1940-03-31. Bloom first wrote the tune in 1936 as “Shangrila”; no recording of that was found.',
    },
    facts: [
      'Rube Bloom first wrote it in 1936 as an instrumental called “Shangrila”; Johnny Mercer supplied the lyric in 1940.',
      'The title comes from Alexander Pope’s An Essay on Criticism.',
      'Ricky Nelson’s 1963 record was the highest-charting version, reaching No. 12.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/foolsrushin.htm' },
      wiki('Fools_Rush_In_(Where_Angels_Fear_to_Tread)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
