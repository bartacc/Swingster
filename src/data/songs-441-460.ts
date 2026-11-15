// Swingster catalog, tunes #441–#460 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for each of these tunes (credits and audio samples), so the
//   song background ("facts") is paraphrased from Wikipedia song articles. None of these tunes has a
//   ClassicJazzStandards.com page.
// - firstRecording is the earliest DATED recording found (session dates, never reissue dates), mostly from
//   Wikipedia, with DAHR / Library of Congress / discography listings where they were found. Nothing is
//   marked 'documented' unless a source says outright that it was the first recording.
// - Spotify matching was done on 2026-11-15 for #441-#445 only (34 throttled tracks:search queries; the daily quota
//   ran out). Each spotifyId was matched to a documented session by album, credited artists and track length.
//   Spotify's own release dates are never used. Tunes #446-#460 are still pending (see "Spotify matching" in
//   research/first-recordings-441-460.md). Candidates are listed under "Pending Spotify match" there.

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
    recordings: [
      {
        id: 'chloe--eva-taylor-1928',
        spotifyId: '0fcPaq4nCnyrXiJfOv3NzU',
        performer: 'Eva Taylor',
        recorded: '1928-06-02',
        originalRelease: 'Okeh (78)',
        genre: 'Early jazz',
        style: 'Early jazz vocal',
        note: 'On Spotify it is the album Eva Taylor Vol. 3 (1928-1932), 3:39.',
        sources: ['https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp)'],
      },
      {
        id: 'chloe--duke-ellington-1940',
        spotifyId: '4vcZou7LvuO8fvjq6ZslXF',
        performer: 'Duke Ellington and His Famous Orchestra',
        personnel: 'Tricky Sam Nanton, trombone; Cootie Williams, trumpet; Jimmy Blanton, bass; Ben Webster, tenor saxophone',
        recorded: '1940-10-28',
        location: 'Chicago',
        genre: 'Swing',
        style: 'Swing; Billy Strayhorn arrangement',
        note: 'On Spotify it is Never No Lament: The Blanton-Webster Band, 3:24.',
        sources: ['https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp)'],
      },
      {
        id: 'chloe--milt-jackson-1983',
        spotifyId: '6jsbSFSi8clPIBxQ78dFqL',
        performer: 'The Milt Jackson Quartet',
        personnel: 'Milt Jackson, vibraphone; Gene Harris, piano; Ray Brown, bass; Mickey Roker, drums',
        recorded: '1983-11-30',
        location: 'RCA Studio, New York',
        originalRelease: 'Pablo (Soul Route, 1984)',
        genre: 'Hard bop',
        style: 'Hard bop; vibes quartet',
        note: 'Session 1983-11-30 / 12-01; the date was seen in a jazzdisco search-result snippet only. On Spotify it is Soul Route, 3:20.',
        sources: ['https://www.jazzdisco.org/pablo-records/discography-1983-1986', 'https://www.allaboutjazz.com/soul-route-milt-jackson-pablo-review-by-c-michael-bailey'],
      },
    ],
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
    recordings: [
      {
        id: 'dream--buddy-rich-1956',
        spotifyId: '4cawE1EhelsRT2D0TS271X',
        performer: 'Buddy Rich',
        personnel: 'Harry Edison, trumpet; Ted Nash, tenor saxophone; Jimmy Rowles, piano; Alvin Stoller, drums; Buddy Rich, vocal',
        recorded: '1956-01-06',
        location: 'Los Angeles',
        originalRelease: 'Verve MGV-2009 (Buddy Rich Sings Johnny Mercer)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz with big band',
        note: 'Buddy Bregman arranged and conducted the orchestra; 3:21 on Spotify.',
        sources: ['https://www.jazzdisco.org/verve-records/discography-1956/'],
      },
      {
        id: 'dream--frank-sinatra-1960',
        spotifyId: '4GUb8gWQd5ikxscmTRLrBD',
        performer: 'Frank Sinatra',
        recorded: '1960',
        location: 'Capitol Studio A, Hollywood',
        originalRelease: 'Capitol (Nice ’n’ Easy, 1960)',
        genre: 'Vocal jazz',
        style: 'Vocal; Nelson Riddle arrangement',
        note: 'From the Nice ’n’ Easy sessions of March 1960 (March 1 and 3, with more recording on April 13); the exact day for this song was not found. 2:57.',
        sources: ['https://en.wikipedia.org/wiki/Nice_%27n%27_Easy'],
      },
      {
        id: 'dream--rosemary-clooney-1987',
        spotifyId: '60FtYRw85RlSf09SxwmFSG',
        performer: 'Rosemary Clooney',
        recorded: '1987-08-31',
        location: 'Penny Lane Studios',
        originalRelease: 'Concord Jazz (Rosemary Clooney Sings the Lyrics of Johnny Mercer, 1987)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz; medley',
        note: 'Sung as a medley with “Hit the Road to Dreamland” (5:50). Session date from a search-result snippet of the Wikipedia album page.',
        sources: ['https://en.wikipedia.org/wiki/Rosemary_Clooney_Sings_the_Lyrics_of_Johnny_Mercer'],
      },
    ],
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
    recordings: [
      {
        id: 'so-in-love--bing-crosby-1949',
        spotifyId: '4Q7RIJxTm0QYTdTev0UGUR',
        performer: 'Bing Crosby with Victor Schoen and his Orchestra',
        recorded: '1949-01-04',
        originalRelease: 'Decca 24559 (78)',
        genre: 'Vocal jazz',
        style: 'Pop vocal',
        note: '3:05 on Spotify (So in Love, Cole Porter Songs).',
        sources: ['https://en.wikipedia.org/wiki/So_in_Love'],
      },
      {
        id: 'so-in-love--joe-bushkin-1950',
        spotifyId: '3v4mDGvtoz19S48Vd218OJ',
        performer: 'Joe Bushkin',
        recorded: '1950-02-24',
        location: 'New York',
        originalRelease: 'Atlantic 669 (78)',
        genre: 'Swing',
        style: 'Swing piano solo',
        note: 'The Spotify track title carries the session date (02-24-50); album Complete Jazz Series 1947-1950, 2:28.',
        sources: ['https://www.jazzdisco.org/atlantic-records/discography-1950/'],
      },
      {
        id: 'so-in-love--hampton-hawes-1955',
        spotifyId: '5qEEofULcSZSaHQQhdx8WA',
        performer: 'Hampton Hawes Trio',
        personnel: 'Hampton Hawes, piano; Red Mitchell, bass; Chuck Thompson, drums',
        recorded: '1955-06-28',
        location: 'Los Angeles',
        originalRelease: 'Contemporary C3505 (Hampton Hawes Trio Vol. 1: The Trio)',
        genre: 'Bebop',
        style: 'West Coast bop piano trio',
        note: '3:57 on Spotify.',
        sources: ['https://www.jazzdisco.org/contemporary-records/discography-1955-1956/'],
      },
      {
        id: 'so-in-love--milt-jackson-1956',
        spotifyId: '3doMA59SCOoeqyc5OmQpvt',
        performer: 'Milt Jackson',
        personnel: 'John Lewis, piano; Barry Galbraith, guitar; Oscar Pettiford, bass; Kenny Clarke, drums; Ralph Burns, arranger',
        recorded: '1956-01-21',
        location: 'New York',
        originalRelease: 'Atlantic LP 1242 (Ballads & Blues)',
        genre: 'Mainstream jazz',
        style: 'Vibes ballad with woodwinds',
        note: '3:10 on Spotify.',
        sources: ['https://www.jazzdisco.org/atlantic-records/discography-1956/'],
      },
      {
        id: 'so-in-love--ella-fitzgerald-1956',
        spotifyId: '1cbi9Na6ZxqO1lWQD7aTyD',
        performer: 'Ella Fitzgerald',
        personnel: 'Buddy Bregman, arranger and conductor; Paul Smith, piano; Barney Kessel, guitar; Joe Mondragon, bass; Alvin Stoller, drums',
        recorded: '1956',
        location: 'Hollywood',
        originalRelease: 'Verve (Cole Porter Songbook, 1956)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz; Buddy Bregman arrangement',
        note: 'Songbook sessions of February 7 and 9 and March 27, 1956; the day for this song was not found. 3:52.',
        sources: ['https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Cole_Porter_Songbook'],
      },
    ],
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
    recordings: [
      {
        id: 'teach-me-tonight--dinah-washington-1954',
        spotifyId: '0Rk9byjmZksAJX15onGns5',
        performer: 'Dinah Washington',
        personnel: 'Hal Mooney, arranger and conductor',
        recorded: '1954-11-02',
        location: 'Fine Sound, New York',
        originalRelease: 'Mercury 70497 (78)',
        genre: 'Vocal jazz',
        style: 'R&B/jazz vocal',
        note: 'On Spotify it is The Complete Dinah Washington on Mercury Vol. 4 (1954-1956), 2:47.',
        sources: ['https://www.jazzdisco.org/mercury-records/discography-1954'],
      },
      {
        id: 'teach-me-tonight--erroll-garner-1955',
        spotifyId: '4spwm3vJ52jDjaypdIESBM',
        performer: 'Erroll Garner',
        personnel: 'Erroll Garner, piano; Eddie Calhoun, bass; Denzil Best, drums',
        recorded: '1955-09-19',
        location: 'Sunset School, Carmel-by-the-Sea (live)',
        originalRelease: 'Columbia (Concert by the Sea, 1956)',
        genre: 'Mainstream jazz',
        style: 'Piano trio, live',
        note: '3:42 on Spotify (Wikipedia lists 3:37).',
        sources: ['https://en.wikipedia.org/wiki/Concert_by_the_Sea'],
      },
      {
        id: 'teach-me-tonight--red-garland-1958',
        spotifyId: '7slvyqN59DjKttpzejmcKv',
        performer: 'Red Garland Trio',
        recorded: '1958-03-27',
        location: 'Van Gelder Studio',
        originalRelease: 'Prestige PRST 7838 (It’s a Blue World, 1971)',
        genre: 'Hard bop',
        style: 'Piano trio, long ballad treatment',
        note: 'Date seen in a jazzdisco search-result snippet only. 9:03 on Spotify.',
        sources: ['https://www.jazzdisco.org/prestige-records/catalog-7800-series/'],
      },
      {
        id: 'teach-me-tonight--blossom-dearie-1958',
        spotifyId: '7zzbPkvxJ6iANIxcSz60rm',
        performer: 'Blossom Dearie',
        personnel: 'Blossom Dearie, piano and vocal; Mundell Lowe, guitar; Ray Brown, bass; Ed Thigpen, drums',
        recorded: '1958-09',
        location: 'New York',
        originalRelease: 'Verve MGV-2111 (Once Upon a Summertime)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz; piano and vocal',
        note: 'Session 1958-09-12 / 09-13. 2:41 on Spotify.',
        sources: ['https://www.jazzdisco.org/verve-records/discography-1958/'],
      },
      {
        id: 'teach-me-tonight--kenny-burrell-1968',
        spotifyId: '5YxyjgLk9BluZVTKHSRRCh',
        performer: 'Kenny Burrell',
        personnel: 'Kenny Burrell, guitar; Hank Jones, piano; Ron Carter, bass; Billy Cobham Jr., drums; Phil Bodner, flute; Don Sebesky, arranger',
        recorded: '1968-04-19',
        location: 'A&R Studios, New York',
        originalRelease: 'Verve V6-8751 (Night Song, 1969)',
        genre: 'Soul jazz',
        style: 'Soul jazz with orchestra',
        note: '4:04 on Spotify.',
        sources: ['https://www.jazzdisco.org/kenny-burrell/discography/'],
      },
      {
        id: 'teach-me-tonight--sarah-vaughan-1978',
        spotifyId: '6pb9A5dqJVKJO190FWwng2',
        performer: 'Sarah Vaughan',
        personnel: 'Sarah Vaughan, vocal; Oscar Peterson, piano; Joe Pass, guitar; Ray Brown, bass; Louie Bellson, drums',
        recorded: '1978-04-25',
        originalRelease: 'Pablo (How Long Has This Been Going On?, 1978)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz with a piano-guitar-bass quartet',
        note: 'Session date from a search-result snippet of the Wikipedia album page. 3:02.',
        sources: ['https://en.wikipedia.org/wiki/How_Long_Has_This_Been_Going_On%3F_(Sarah_Vaughan_album)'],
      },
    ],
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
    recordings: [
      {
        id: 'the-night-we-called-it-a-day--frank-sinatra-1942',
        spotifyId: '4MQxRzweoIOxZuwu2HyVtO',
        performer: 'Frank Sinatra with Tommy Dorsey and His Orchestra',
        recorded: '1942',
        originalRelease: 'Bluebird 11463 (78)',
        genre: 'Swing',
        style: 'Swing vocal; Axel Stordahl arrangement',
        isFirstRecording: true,
        note: 'His first solo record; month and day were not found. Matched to The Song Is You (the complete RCA Victor set), 3:23.',
        sources: ['https://en.wikipedia.org/wiki/The_Night_We_Called_It_a_Day_(song)'],
      },
      {
        id: 'the-night-we-called-it-a-day--june-christy-1955',
        spotifyId: '5PwvO1JhKB1bsVB0gfmxrm',
        performer: 'June Christy',
        personnel: 'Pete Rugolo, arranger and conductor; Maynard Ferguson, trumpet; Shorty Rogers, trumpet; Milt Bernhart, trombone; Bud Shank, alto saxophone; Jimmy Giuffre, reeds; Claude Williamson, piano; Howard Roberts, guitar; Harry Babasin, bass; Shelly Manne, drums',
        recorded: '1955',
        location: 'Capitol Melrose Studios, Los Angeles',
        originalRelease: 'Capitol T-516 (Something Cool, 1955)',
        genre: 'Cool jazz',
        style: 'Cool/West Coast vocal; Pete Rugolo arrangement',
        note: 'Something Cool was recorded on May 10, May 24 and June 2, 1955 (the 1960 stereo remake is a different recording); the day for this song was not found. 4:50 on Spotify.',
        sources: ['https://www.jazzdisco.org/june-christy/discography/'],
      },
      {
        id: 'the-night-we-called-it-a-day--frank-sinatra-1957',
        spotifyId: '3q3jDolO5CoXxiCB69cqV1',
        performer: 'Frank Sinatra',
        recorded: '1957',
        location: 'Capitol Studio A, Hollywood',
        originalRelease: 'Capitol (Where Are You?, 1957)',
        genre: 'Vocal jazz',
        style: 'Vocal ballad; Gordon Jenkins arrangement',
        note: 'Album sessions ran from April 10 to May 1, 1957. 3:28.',
        sources: ['https://en.wikipedia.org/wiki/Where_Are_You%3F_(Frank_Sinatra_album)'],
      },
      {
        id: 'the-night-we-called-it-a-day--chet-baker-1957',
        spotifyId: '4WixVLor4X3xbpn5idDzFP',
        performer: 'Chet Baker',
        personnel: 'Chet Baker, trumpet and vocal; Dave Wheat, guitar; Russ Savakus, bass',
        recorded: '1957-12-09',
        location: 'New York',
        originalRelease: 'Pacific Jazz (Embraceable You, 1995)',
        genre: 'Cool jazz',
        style: 'Cool jazz vocal with guitar and bass',
        note: 'Not released until 1995. 2:24 on Spotify.',
        sources: ['https://en.wikipedia.org/wiki/Embraceable_You_(album)'],
      },
      {
        id: 'the-night-we-called-it-a-day--carmen-mcrae-1957',
        spotifyId: '0ZUnoNCJfiRoYmtvrxi7RQ',
        performer: 'Carmen McRae',
        personnel: 'Fred Katz, arranger and conductor; Larry Bunker, vibraphone; Ike Isaacs, bass; Specs Wright, drums',
        recorded: '1957-12',
        location: 'Los Angeles',
        originalRelease: 'Decca DL-8738 (Carmen for Cool Ones)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz; Fred Katz arrangement',
        note: 'Sessions of December 5 and 16, 1957. 4:25.',
        sources: ['https://en.wikipedia.org/wiki/Carmen_for_Cool_Ones'],
      },
      {
        id: 'the-night-we-called-it-a-day--irene-kral-1958',
        spotifyId: '3jKSlsFWWR6hLro02e4m5x',
        performer: 'Irene Kral',
        recorded: '1958-11',
        location: 'RCA Studios, New York',
        originalRelease: 'United Artists (The Band and I, 1959)',
        genre: 'Vocal jazz',
        style: 'Vocal jazz with the Herb Pomeroy band',
        note: 'Date seen in a search-result snippet of the Wikipedia album page. 2:30.',
        sources: ['https://en.wikipedia.org/wiki/The_Band_and_I'],
      },
      {
        id: 'the-night-we-called-it-a-day--milt-jackson-john-coltrane-1959',
        spotifyId: '17gsFkP7SxsEaMBCEAMEv7',
        performer: 'Milt Jackson and John Coltrane',
        personnel: 'Milt Jackson, vibraphone; John Coltrane, tenor saxophone; Hank Jones, piano; Paul Chambers, bass; Connie Kay, drums',
        recorded: '1959-01-15',
        location: 'Atlantic Studios, New York',
        originalRelease: 'Atlantic (Bags & Trane, 1961)',
        genre: 'Hard bop',
        style: 'Hard bop ballad, vibes and tenor',
        note: '4:22 on Spotify.',
        sources: ['https://en.wikipedia.org/wiki/Bags_%26_Trane'],
      },
    ],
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
      performer: 'Judy Garland (Decca single)',
      recorded: '1944',
      certainty: 'earliest-known',
      note: 'Her Decca single (a No. 27 hit) was issued in 1944; its session date was not found, so the year shown is its release year. Her film pre-recording of 1943-12-04 (Judy Room production note, cited by Wikipedia) is earlier but was a soundtrack track not issued at the time, so it does not count as the first recording.',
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
      recorded: '1948-09-13',
      certainty: 'earliest-known',
      note: 'Apex Studios, New York, 1948-09-13: jazzdisco.org\u2019s Blue Note 1945-1950 and Fats Navarro pages both give this date (take BN333-0, Blue Note 559); a Musica Jazz booklet (MJCD 1417) agrees. Another listing gives 1948-09-26 for a different lineup. JazzStandards.com says 1947, Wikipedia says written about 1939 and released 1948.',
    },
    facts: [
      'A sixteen-bar tune whose chord pattern gave jazz the “Tadd Dameron turnaround”.',
      'Miles Davis’s “Half Nelson” uses nearly the same changes.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-4/ladybird.htm' },
      wiki('Lady_Bird_(composition)'),
      { label: 'jazzdisco.org: Blue Note 1945-1950', url: 'https://www.jazzdisco.org/blue-note-records/discography-1945-1950/' },
      { label: 'jazzdisco.org: Fats Navarro', url: 'https://www.jazzdisco.org/fats-navarro/discography/' },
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
