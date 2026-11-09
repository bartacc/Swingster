// Swingster catalog, tunes #131–#140 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page, with a few details
//   from ClassicJazzStandards.com (CJS) and Wikipedia where cited.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on CJS, cross-checked against Wikipedia song/album articles, the UCSB Discography of
//   American Historical Recordings (DAHR) and jazzdisco.org. When sources disagree on the day, only the
//   precision they share is used.
// - Spotify access is banned for this app, so no track has been matched and every song's recordings list
//   is still empty. The researched candidate versions, with session dates, sources, likely Spotify albums
//   and expected track lengths, are listed under "Pending Spotify match" in
//   research/first-recordings-131-140.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

const DAHR = (id: string) => `https://adp.library.ucsb.edu/index.php/matrix/refer/${id}`;

export const songs: Song[] = [
  // ───────────────────────────── 131. Time After Time ─────────────────────────────
  {
    id: 'time-after-time',
    rank: 131,
    title: 'Time After Time',
    year: 1947,
    music: ['Jule Styne'],
    lyrics: ['Sammy Cahn'],
    origin: 'Written for Frank Sinatra and sung by Sinatra and Kathryn Grayson in the MGM film It Happened in Brooklyn (1947).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/timeaftertime.htm',
    firstRecording: {
      performer: 'Frank Sinatra with Axel Stordahl and His Orchestra',
      recorded: '1946-10',
      certainty: 'earliest-known',
      note: 'Recorded for Columbia in Hollywood months before the film opened. CJS gives October 24, 1946; JazzStandards.com says October 26, 1946, so only the month is used. Wikipedia’s song article calls Sarah Vaughan’s Musicraft session of November 19, 1946 the first recording, but both other sources put Sinatra’s session earlier.',
    },
    facts: [
      'Styne and Cahn wrote songs for Sinatra from the moment he left Tommy Dorsey’s band, and in 1946 they rode the train west to Hollywood with him and his family.',
      'At a party Styne improvised a tune he passed off as a piece from Jerome Kern’s unheard score for the Annie Oakley musical; his friends liked it so much that Cahn later put words to it.',
      'Sinatra’s record entered the charts in 1947, helped by the film It Happened in Brooklyn, and peaked at No. 16.',
      'Chet Baker is often called its definitive jazz interpreter; he sang and played it on his second vocal session, in 1954.',
      'The form ends with a long run of turnarounds that sounds like an extended ending, building to a high finish on the tonic.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/timeaftertime.htm' },
      cjs('time-after-time'),
      wiki('Time_After_Time_(1947_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 132. Softly As in a Morning Sunrise ─────────────────────────────
  {
    id: 'softly-as-in-a-morning-sunrise',
    rank: 132,
    title: 'Softly As in a Morning Sunrise',
    year: 1928,
    music: ['Sigmund Romberg'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Operetta The New Moon (opened September 19, 1928, at the Imperial Theatre, New York).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/softlyasinamorningsunrise.htm',
    firstRecording: {
      performer: 'Nat Shilkret and the Victor Orchestra (Franklyn Baur, vocal)',
      recorded: '1928-10-18',
      certainty: 'earliest-known',
      note: 'New York, Victor matrix BVE-47767, issued on Victor 21775 (CJS and DAHR agree on the date). Wikipedia calls it the first hit recording, not the first recording, so it is labelled the earliest known. JazzStandards.com credits the charting record to “The Troubadors”, the name on the other side of the same disc.',
    },
    facts: [
      'Neither this song nor “Lover, Come Back to Me” was in the version of The New Moon that flopped in Cleveland; Romberg and Hammerstein wrote both during the five months before the Broadway opening.',
      'Romberg wrote it as a tango in 2/4, and its staging in the show was close to opera, which made it hard for dance bands to adopt.',
      'Hammerstein wrote the lyric during a troubled time in his own life: each image of a love beginning carries a hint that it will end.',
      'Artie Shaw’s 1938 Jerry Gray arrangement, one of his best sellers, made it a jazz tune ten years after the show.',
      'John Coltrane’s 1961 Village Vanguard version recast it as a modal vehicle, the way most modern players now approach it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/softlyasinamorningsunrise.htm' },
      cjs('softly-as-in-a-morning-sunrise'),
      wiki('Softly,_as_in_a_Morning_Sunrise'),
      { label: 'UCSB DAHR: Victor matrix BVE-47767', url: DAHR('800021611') },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 133. But Beautiful ─────────────────────────────
  {
    id: 'but-beautiful',
    rank: 133,
    title: 'But Beautiful',
    year: 1947,
    music: ['Jimmy Van Heusen'],
    lyrics: ['Johnny Burke'],
    origin: 'Paramount film Road to Rio (opened December 25, 1947), the fifth “Road” picture, where Bing Crosby introduced it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/butbeautiful.htm',
    firstRecording: {
      performer: 'Eddie “Lockjaw” Davis (with Al Haig, Gene Ramey and Denzil Best)',
      recorded: '1947-04-12',
      certainty: 'earliest-known',
      note: 'Date from CJS; JazzStandards.com calls Davis the first jazz player to record the tune, in 1947. Only CJS gives the day, and no second source confirms it. The first vocal recording found is Frank Sinatra’s of August 17, 1947 (CJS), months before the film opened.',
    },
    facts: [
      'Road to Rio was the top-grossing film of 1948; Van Heusen and Burke wrote its songs, including “You Don’t Have to Know the Language” and “Experience”.',
      'Four singers charted with it in 1948: Frank Sinatra, Bing Crosby, Margaret Whiting and Art Lund.',
      'Tex Beneke’s record stayed on the radio show Your Hit Parade for nine weeks in 1948, reaching third place, remarkable for such a sophisticated song.',
      'Burke’s lyric strings together contrasting pairs of feelings, each group closing on the words of the title.',
      'Billie Holiday recorded it late in her career for Lady in Satin (1958), and Jimmy Scott and the Stan Getz–Bill Evans pairing both named albums after it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/butbeautiful.htm' },
      cjs('but-beautiful'),
      wiki('But_Beautiful_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 134. Dinah ─────────────────────────────
  {
    id: 'dinah',
    rank: 134,
    title: 'Dinah',
    year: 1925,
    music: ['Harry Akst'],
    lyrics: ['Sam M. Lewis', 'Joseph Young'],
    origin: 'Added by Eddie Cantor to the finale of the Broadway show Kid Boots; popularized by Ethel Waters in the 1925 summer show at the Plantation Club, New York.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/dinah.htm',
    firstRecording: {
      performer: 'The Revelers (Ed Smalle, piano)',
      recorded: '1925-09-04',
      certainty: 'earliest-known',
      note: 'Camden, New Jersey, Victor matrix BVE-33252 take 5, issued on Victor 19796 (DAHR; CJS gives the same date). The Victor ledgers list the group as the “Shannon Quartet”. No source calls it the first recording. Ethel Waters, often credited with introducing the song, recorded it for Columbia in October 1925 (October 20 per DAHR and CJS, October 10 per Wikipedia).',
    },
    facts: [
      'Ethel Waters took the bright tune the writers brought her, slowed it down into a bluesy ballad, and won the Plantation Club role with it.',
      'Her record reached No. 2 in early 1926, and the song charted in versions by the Revelers, Cliff Edwards and Fletcher Henderson the same year.',
      'Bing Crosby slipped into a Mills Brothers session to make a test record with them; Brunswick issued it, and it went to No. 1 in 1932, the Mills Brothers’ first chart-topper.',
      'In January 1926 Coleman Hawkins played bass sax on two versions recorded two days apart, with Clarence Williams and with Fletcher Henderson, though he later denied playing that instrument.',
      'Louis Armstrong recorded it in 1930 and sang it in Copenhagen in 1933 in his first film appearance.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/dinah.htm' },
      cjs('dinah'),
      wiki('Dinah_(song)'),
      { label: 'UCSB DAHR: Victor matrix BVE-33252 (The Revelers)', url: DAHR('800007520') },
      { label: 'UCSB DAHR: Columbia matrix W141164 (Ethel Waters)', url: DAHR('2000030928') },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 135. Days of Wine and Roses ─────────────────────────────
  {
    id: 'days-of-wine-and-roses',
    rank: 135,
    title: 'Days of Wine and Roses',
    year: 1962,
    music: ['Henry Mancini'],
    lyrics: ['Johnny Mercer'],
    origin: 'Title song of the 1962 film Days of Wine and Roses, based on J. P. Miller’s Playhouse 90 television drama; won the Academy Award for Best Original Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/daysofwineandroses.htm',
    firstRecording: {
      performer: 'Henry Mancini and His Orchestra and Chorus',
      recorded: '1962',
      certainty: 'earliest-known',
      note: 'Mancini’s RCA Victor single (47-8120) was issued in 1962; no session date was found, and the film’s own soundtrack recording is also undated. Andy Williams’ Columbia single followed in March 1963 and Perry Como recorded it on March 19, 1963 (Wikipedia). Wikipedia’s mention of a 1961 Billy Eckstine recording cannot be right for a 1962 song.',
    },
    facts: [
      'Mancini said the melody simply rolled out once he had the film’s title, and Mercer said he could hardly write the words down fast enough.',
      'The title comes from a line in a 19th-century poem by Ernest Dowson.',
      'It won the Oscar and the Grammy for Song of the Year, the team’s second Oscar in a row after “Moon River”; Mancini also took Grammys for Record of the Year and for the arrangement.',
      'Andy Williams’ single peaked at No. 26, ahead of Mancini’s instrumental at No. 33.',
      'Guitarists took to it quickly: Wes Montgomery, Joe Pass (on his first album as a leader), Barney Kessel and Laurindo Almeida all recorded it in the 1960s.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/daysofwineandroses.htm' },
      wiki('Days_of_Wine_and_Roses_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 136. Solitude ─────────────────────────────
  {
    id: 'solitude',
    rank: 136,
    title: 'Solitude',
    year: 1934,
    music: ['Duke Ellington'],
    lyrics: ['Eddie DeLange', 'Irving Mills'],
    origin: 'Instrumental written by Ellington in a Chicago recording studio for a Victor session; lyrics added later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/solitude.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Orchestra',
      recorded: '1934-01-10',
      certainty: 'documented',
      note: 'Chicago, Victor matrix BS-80149, issued on Victor 24755 (DAHR). Wikipedia and CJS state that this was the first recording. JazzStandards.com also gives January 1934 but elsewhere misdates the session to December 9–10, 1934. The charting version is Ellington’s Brunswick remake of September 12, 1934.',
    },
    facts: [
      'The band arrived at the studio with three numbers and needed a fourth; while another band ran overtime, Ellington wrote “Solitude” standing up in about 20 minutes.',
      'Trumpeter Arthur Whetsel suggested the title, and Cootie Williams later confirmed that the tune was entirely Ellington’s.',
      'Irving Mills, Ellington’s manager, shares the lyric credit; the words are probably Eddie DeLange’s, a writer on the Mills staff.',
      'It became Ellington’s best-selling song up to that time; his Brunswick remake reached No. 2 in 1935, and he recorded it dozens of times over almost four decades.',
      'Ellington didn’t record a vocal version until 1940, with Ivie Anderson.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/solitude.htm' },
      cjs('solitude'),
      wiki('(In_My)_Solitude'),
      { label: 'UCSB DAHR: Victor matrix BS-80149', url: DAHR('200015330') },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 137. When I Fall in Love ─────────────────────────────
  {
    id: 'when-i-fall-in-love',
    rank: 137,
    title: 'When I Fall in Love',
    year: 1952,
    music: ['Victor Young'],
    lyrics: ['Edward Heyman'],
    origin: 'RKO Korean War film One Minute to Zero (1952), where it was heard only as an instrumental.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/whenifallinlove.htm',
    firstRecording: {
      performer: 'Jeri Southern with Victor Young and His Orchestra',
      recorded: '1952-04-03',
      certainty: 'earliest-known',
      note: 'Decca; session date from CJS, which says she recorded it a few months before the film opened. Wikipedia calls it the first vocal version (released April 1952); the film’s instrumental soundtrack is undated. Doris Day’s hit followed on June 5, 1952 (CJS and Wikipedia).',
    },
    facts: [
      'The lyric was not sung in the film, though one line alludes to the restless times of the Korean War.',
      'Despite Robert Mitchum and Ann Blyth in the leads, the film did poorly; Doris Day’s Columbia record made the song a 1952 hit.',
      'Nat King Cole’s 1956 version was used in the 1957 film Istanbul, and the Lettermen later took it to No. 7.',
      'Miles Davis’ muted 1956 version and Cole’s vocal made it a jazz standard; Bill Evans’ very slow trio reading on Portrait in Jazz is another landmark.',
      'Celine Dion and Clive Griffin’s version for Sleepless in Seattle won a Grammy for its arrangement.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/whenifallinlove.htm' },
      cjs('when-i-fall-in-love'),
      wiki('When_I_Fall_in_Love'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 138. I Remember Clifford ─────────────────────────────
  {
    id: 'i-remember-clifford',
    rank: 138,
    title: 'I Remember Clifford',
    year: 1957,
    music: ['Benny Golson'],
    lyrics: ['Jon Hendricks'],
    origin: 'Benny Golson’s elegy for trumpeter Clifford Brown, killed in a car crash in June 1956; Jon Hendricks added lyrics later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/irememberclifford.htm',
    firstRecording: {
      performer: 'Donald Byrd and Gigi Gryce (Jazz Lab)',
      recorded: '1957',
      certainty: 'documented',
      note: 'Wikipedia’s song article states it was first recorded by Byrd and Gryce for the Columbia album Jazz Lab. The day is disputed: jazzdisco.org gives January 13, 1957 (matrix CO56457), JazzStandards.com January 1957, Wikipedia’s song article February 1957 and its album article March 13, 1957, so only the year is used. All of these are earlier than Lee Morgan’s version of March 24, 1957.',
    },
    facts: [
      'Clifford Brown died at 25; his group with Max Roach lasted only 27 months, and his death caused a wave of grief among musicians.',
      'Golson and Brown had played together in the bands of Tadd Dameron and Lionel Hampton.',
      'It is Golson’s most recorded composition; JazzStandards.com says Dizzy Gillespie’s big band, with Golson in it, introduced it at the 1957 Newport Jazz Festival.',
      'Golson plays on several of the key early versions, including Lee Morgan’s and Gillespie’s, and arranged the Gillespie band’s version.',
      'Its mournful opening recalls an old spiritual before it moves into darker, cool-era harmonies.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/irememberclifford.htm' },
      wiki('I_Remember_Clifford_(song)'),
      wiki('Jazz_Lab', 'Wikipedia: Jazz Lab'),
      { label: 'jazzdisco.org: Donald Byrd discography', url: 'https://www.jazzdisco.org/donald-byrd/discography/' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 139. I Get a Kick Out of You ─────────────────────────────
  {
    id: 'i-get-a-kick-out-of-you',
    rank: 139,
    title: 'I Get a Kick Out of You',
    year: 1934,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Broadway musical Anything Goes (opened November 21, 1934, at the Alvin Theatre); introduced by Ethel Merman. Porter first wrote it for Star Dust, a 1931 show that was never produced.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/igetakickoutofyou.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra',
      recorded: '1934-10-26',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-84771, issued on Victor 24769 with “You’re the Top” (DAHR; CJS gives the same date), before Anything Goes reached Broadway. DAHR credits the vocal to Ramona, while JazzStandards.com and CJS name Bob Lawrence. No source calls it the first recording. Ethel Merman’s own record followed on December 4, 1934 (CJS).',
    },
    facts: [
      'Anything Goes ran for 420 performances and also produced “You’re the Top”, “All Through the Night” and the title song.',
      'Porter knew how Merman could hit hard consonants and gave her words like “terrific” to roll out.',
      'The line about cocaine caused trouble: for years singers, including Merman and Sinatra, substituted a line about perfume from Spain, until Merman went back to the original in 1972.',
      'Three records charted in 1934–35; Paul Whiteman’s reached No. 3.',
      'Jazz musicians like its loose melody and usually ignore the half-note triplets; Charlie Parker (1954) and Clifford Brown and Max Roach (1954) cut famous fast versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/igetakickoutofyou.htm' },
      cjs('i-get-a-kick-out-of-you'),
      wiki('I_Get_a_Kick_Out_of_You'),
      { label: 'UCSB DAHR: Victor matrix BS-84771', url: DAHR('200017998') },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 140. In a Mellotone ─────────────────────────────
  {
    id: 'in-a-mellotone',
    rank: 140,
    title: 'In a Mellotone',
    year: 1940,
    music: ['Duke Ellington'],
    lyrics: ['Milt Gabler'],
    origin: 'Instrumental riff tune by Ellington on the chord changes of “Rose Room”, introduced by his orchestra in 1940; also known as “In a Mellow Tone”. Lyrics were added later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/inamellotone.htm',
    firstRecording: {
      performer: 'Duke Ellington and His Famous Orchestra',
      recorded: '1940-09-05',
      certainty: 'documented',
      note: 'Chicago, Victor matrix BS-053428, issued on Victor 26788 with “Rumpus in Richmond” (DAHR). Wikipedia says Ellington’s orchestra made the original recording on that date. The first recording with lyrics, as “In a Mellow Tone”, was by the Mills Brothers in 1955 (Wikipedia).',
    },
    facts: [
      'It comes from the 1939–1942 Ellington band that many critics see as his peak, alongside pieces like “Ko-Ko” and “Jack the Bear”.',
      'Ellington built it from the chords of the 1917 tune “Rose Room”, adding a simple riff as the theme.',
      'The original features a famous double-time alto solo by Johnny Hodges and a spot for Cootie Williams.',
      'The arrangement ends with a phrase borrowed from Louis Armstrong’s first recorded solo, on King Oliver’s “Chimes Blues” (1923).',
      'Milt Gabler of Commodore and Decca Records is credited with the words, though it is unclear who actually wrote them.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/inamellotone.htm' },
      wiki('In_a_Mellow_Tone'),
      { label: 'UCSB DAHR: Victor matrix BS-053428', url: DAHR('200045418') },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
