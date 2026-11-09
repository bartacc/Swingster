// Swingster catalog, tunes #461–#480 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for these tunes (credits and audio samples), so credits come from
//   the stub and facts are paraphrased from Wikipedia. ClassicJazzStandards.com has no page for any of them.
// - firstRecording is the earliest DATED recording found (Wikipedia, UCSB DAHR), never a reissue date.
//   "documented" is not used in this batch: no source read states outright that a recording was the first.
// - Spotify is off limits for this batch, so every song's recordings list is empty. The researched candidate
//   versions are listed under "Pending Spotify match" in research/first-recordings-461-480.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

const JSU = (slug: string) => ({ label: 'JazzStandards.com', url: `https://www.jazzstandards.com/compositions-4/${slug}.htm` });

export const songs: Song[] = [
  // ───────────────────────────── 461 ─────────────────────────────
  {
    id: 'just-a-sittin-and-a-rockin',
    rank: 461,
    title: 'Just A-Sittin’ and A-Rockin’',
    year: 1941,
    music: ['Duke Ellington', 'Billy Strayhorn'],
    lyrics: ['Lee Gaines'],
    origin: 'Ellington–Strayhorn composition of 1941, also known as “Sittin’ and Rockin’”; Lee Gaines of the Delta Rhythm Boys added the lyric.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/justasittinandarockin.htm',
    firstRecording: {
      performer: 'Delta Rhythm Boys',
      recorded: '1945-07-09',
      certainty: 'earliest-known',
      note: 'Decca matrix 72969, New York (DAHR); issued on Decca 18739 in late 1945. Stan Kenton’s orchestra with June Christy recorded it for AFRS broadcasts in 1944–45, but those transcriptions are undated. The Ellington band’s own 1941 versions were not found.',
    },
    facts: [
      'The Delta Rhythm Boys’ record reached No. 17 on the pop chart in December 1945, which Wikipedia calls their first and only chart success.',
      'Lee Gaines, the vocal group’s bass singer, is credited with the lyric.',
      'Ella Fitzgerald sang it on her 1958 Duke Ellington Song Book.',
    ],
    sources: [
      JSU('justasittinandarockin'),
      wiki('Just_A-Sittin%27_and_A-Rockin%27'),
      { label: 'UCSB DAHR: Decca matrix 72969 (Delta Rhythm Boys)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000301186' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 462 ─────────────────────────────
  {
    id: 'ornithology',
    rank: 462,
    title: 'Ornithology',
    year: 1946,
    music: ['Charlie Parker', 'Bennie Harris'],
    lyrics: [],
    origin: 'Bebop line built on the chord changes of “How High the Moon”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/ornithology.htm',
    firstRecording: {
      performer: 'Charlie Parker Septet',
      recorded: '1946-03-28',
      certainty: 'earliest-known',
      note: 'Radio Recorders, Hollywood; issued on Dial 1002 with “A Night in Tunisia” (Wikipedia). Coleman Hawkins’s 1944-11-14 “Look Here” quotes only the first two bars, so it is a different piece.',
    },
    facts: [
      'It is a contrafact: a new melody written over the harmony of “How High the Moon”.',
      'Singers who scat on “How High the Moon”, Ella Fitzgerald above all, often quote the “Ornithology” melody, and the borrowing also runs the other way.',
      'Parker’s first studio version came out on Dial as the flip side of “A Night in Tunisia”.',
    ],
    sources: [JSU('ornithology'), wiki('Ornithology_(composition)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 463 ─────────────────────────────
  {
    id: 'beale-street-blues',
    rank: 463,
    title: 'Beale Street Blues',
    year: 1916,
    music: ['W.C. Handy'],
    lyrics: ['W.C. Handy'],
    origin: 'Blues named for the Memphis entertainment street; Handy published it himself in 1917.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/bealestreetblues.htm',
    firstRecording: {
      performer: 'Prince’s Band',
      recorded: '1917-05-24',
      certainty: 'earliest-known',
      note: 'Columbia matrix 77075, New York, issued as Columbia A2327 (UCSB DAHR). The earliest dated recording found; no source read says outright that it was the first. JazzStandards.com dates the composition 1916, the published sheet music is 1917.',
    },
    facts: [
      'Beale Street in Memphis was the heart of the city’s Black entertainment district in the early twentieth century.',
      'Accounts differ on Handy’s inspiration: one story involves a café pianist, another a barber’s remark that nobody had been murdered on the street that day.',
      'Handy combined a 12-bar blues with an 8-bar counter-theme, and published the tune himself after struggling to find a good publishing deal.',
    ],
    sources: [
      JSU('bealestreetblues'),
      wiki('Beale_Street_Blues'),
      { label: 'UCSB DAHR: Columbia matrix 77075 (Prince’s Band)', url: 'https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000024857' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 464 ─────────────────────────────
  {
    id: 'i-dont-know-why-i-just-do',
    rank: 464,
    title: 'I Don’t Know Why (I Just Do)',
    year: 1931,
    music: ['Fred Ahlert'],
    lyrics: ['Roy Turk'],
    origin: 'Tin Pan Alley song of 1931, also known as “I Don’t Know Why (I Love You Like I Do)”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/idontknowwhy.htm',
    firstRecording: {
      performer: 'Lloyd Keating and His Orchestra',
      recorded: '1931-08-20',
      certainty: 'earliest-known',
      note: 'Earliest dated recording in the long list on Wikipedia’s song article; no source calls it the first.',
    },
    facts: [
      'The song had three waves of popularity: 1931, 1946 and 1961–62.',
      'Linda Scott’s 1961 version reached No. 12 on the Billboard chart.',
      'Frank Sinatra recorded it on July 30, 1945, and Claude Thornhill’s orchestra in 1942.',
    ],
    sources: [JSU('idontknowwhy'), wiki('I_Don%27t_Know_Why_(I_Just_Do)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 465 ─────────────────────────────
  {
    id: 'ive-never-been-in-love-before',
    rank: 465,
    title: 'I’ve Never Been in Love Before',
    year: 1950,
    music: ['Frank Loesser'],
    lyrics: ['Frank Loesser'],
    origin: 'Broadway musical Guys and Dolls (1950), a duet for Sky Masterson and Sister Sarah Brown.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/iveneverbeeninlovebefore.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1950-09-07',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on Wikipedia’s song article, made before the show opened on November 24, 1950. No source calls it the first. Wikipedia’s “If I Were a Bell” article gives the same date and adds Patty Andrews, so the duet partner here is worth checking.',
    },
    facts: [
      'Loesser wrote it for Guys and Dolls, where Sky and Sarah sing it as their romance turns serious.',
      'In the 1955 film it appears only as background music, replaced by a new song, “A Woman in Love”.',
      'Jazz versions include Chet Baker’s vocal (1956), June Christy (1957) and the Oscar Peterson Trio’s live recording on The Trio (1961).',
    ],
    sources: [JSU('iveneverbeeninlovebefore'), wiki('I%27ve_Never_Been_in_Love_Before')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 466 ─────────────────────────────
  {
    id: 'if-i-were-a-bell',
    rank: 466,
    title: 'If I Were a Bell',
    year: 1950,
    music: ['Frank Loesser'],
    lyrics: ['Frank Loesser'],
    origin: 'Broadway musical Guys and Dolls (1950), sung by Sister Sarah Brown after a night in Havana.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/ifiwereabell.htm',
    firstRecording: {
      performer: 'Bing Crosby (with Patty Andrews)',
      recorded: '1950-09-07',
      certainty: 'earliest-known',
      note: 'Earliest dated recording on Wikipedia’s song article, made before the Broadway opening on November 24, 1950. Doris Day followed on September 28, 1950. The identical date for this and “I’ve Never Been in Love Before” is plausible (one Crosby session) but worth a second look. No source calls it the first.',
    },
    facts: [
      'Sarah sings it after Sky takes her to Havana and she realizes she has fallen for him.',
      'Miles Davis’s version on Relaxin’ with the Miles Davis Quintet (Prestige, released 1958) helped make it a jazz standard.',
      'That Miles Davis record plays over the closing scene of the last episode of The Cosby Show.',
    ],
    sources: [JSU('ifiwereabell'), wiki('If_I_Were_a_Bell')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 467 ─────────────────────────────
  {
    id: 'our-delight',
    rank: 467,
    title: 'Our Delight',
    year: 1946,
    music: ['Tadd Dameron'],
    lyrics: [],
    origin: 'Bebop-era instrumental by arranger Tadd Dameron, premiered on record by Dizzy Gillespie’s big band.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/ourdelight.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie and His Orchestra',
      recorded: '1946-07-09',
      certainty: 'earliest-known',
      note: 'The only exact date on Wikipedia’s article; issued on Musicraft in 1946. The article says Fats Navarro is featured, which does not fit the Gillespie band, so the date and personnel should be checked against a discography. No source calls it the first.',
    },
    facts: [
      'It is an AABA tune, counted among Dameron’s best compositions.',
      'Wikipedia reports more than 120 cover versions.',
      'Bill Evans recorded it on his debut album New Jazz Conceptions (1956).',
    ],
    sources: [JSU('ourdelight'), wiki('Our_Delight')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 468 ─────────────────────────────
  {
    id: 'see-see-rider',
    rank: 468,
    title: 'See See Rider',
    year: 1943,
    music: ['Ma Rainey'],
    lyrics: ['Ma Rainey'],
    origin: 'Traditional blues tune, copyrighted by Ma Rainey and Lena Arant; also written “C.C. Rider”. JazzStandards.com dates it 1943 after Wee Bea Booze’s hit.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/seeseerider.htm',
    firstRecording: {
      performer: 'Ma Rainey',
      recorded: '1924-10-16',
      certainty: 'earliest-known',
      note: 'Paramount, New York, issued 1925 (Wikipedia “C. C. Rider”). This is earlier than the tune’s listed year (1943) because JazzStandards.com dates the tune by the 1943 Wee Bea Booze hit. The tune is older folk blues, so earlier unrecorded performances existed; no source calls this the first recording.',
    },
    facts: [
      'The blues circulated long before it was recorded; Jelly Roll Morton recalled hearing it in New Orleans after 1901.',
      'The copyright credits Lena Arant, but she wrote only the first three rhymed couplets; the rest draws on traditional blues verses.',
      'Wee Bea Booze took it to No. 1 on the Harlem Hit Parade in 1943.',
    ],
    sources: [JSU('seeseerider'), wiki('C._C._Rider')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 469 ─────────────────────────────
  {
    id: 'russian-lullaby',
    rank: 469,
    title: 'Russian Lullaby',
    year: 1927,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Irving Berlin song first performed at the opening of the Roxy Theatre, New York, on March 11, 1927; also spelled “Russian Lullabye”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/russianlullaby.htm',
    firstRecording: {
      performer: 'Fredric Fradkin (violin) with Lew White (organ)',
      recorded: '1927-06-03',
      certainty: 'earliest-known',
      note: 'Brunswick matrix E23437–E23440, New York (UCSB DAHR search result). Many other 1927 recordings exist, so this may not be the earliest.',
    },
    facts: [
      'It was reportedly first performed by Douglas Stanbury at the opening of Roxy Rothafel’s Roxy Theatre on March 11, 1927.',
      'John Coltrane closed his Prestige album Soultrane (session February 7, 1958) with a fast, dense version.',
      'Tony Bennett and Dizzy Gillespie played it together on Bennett/Berlin.',
    ],
    sources: [
      JSU('russianlullaby'),
      { label: 'UCSB DAHR: Brunswick matrix E23437-E23440 (Fradkin / White)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000224141' },
      wiki('Soultrane'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 470 ─────────────────────────────
  {
    id: 'the-good-life',
    rank: 470,
    title: 'The Good Life',
    year: 1962,
    music: ['Sacha Distel'],
    lyrics: ['Jack Reardon'],
    origin: 'French song “La belle vie” by Sacha Distel (French lyric by Jean Broussolle); Jack Reardon wrote the English lyric in 1962.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/thegoodlife.htm',
    firstRecording: {
      performer: 'Tony Bennett',
      recorded: '1962-12-19',
      certainty: 'earliest-known',
      note: 'Columbia, New York; issued on I Wanna Be Around (1963). Search results say Betty Carter recorded the English version first and that Distel recorded “La belle vie”, but no dates for either were found.',
    },
    facts: [
      'The song began as the French “La belle vie”, written by Sacha Distel with lyricist Jean Broussolle.',
      'Jack Reardon’s English lyric appeared later in 1962; Betty Carter is said to have recorded it before Tony Bennett.',
      'Bennett’s 1963 recording made it an American standard.',
    ],
    sources: [JSU('thegoodlife'), wiki('The_Good_Life_(1962_song)'), { label: 'Tony Bennett discography: The Good Life', url: 'https://discography.bloggingtonybennett.com/?p=1730' }],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 471 ─────────────────────────────
  {
    id: 'the-folks-who-live-on-the-hill',
    rank: 471,
    title: 'The Folks Who Live on the Hill',
    year: 1937,
    music: ['Jerome Kern'],
    lyrics: ['Oscar Hammerstein II'],
    origin: 'Film High, Wide and Handsome (1937); introduced by Irene Dunne.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/thefolkswholiveonthehill.htm',
    firstRecording: {
      performer: 'Bing Crosby',
      recorded: '1937-09-20',
      certainty: 'earliest-known',
      note: 'Decca 1462, Los Angeles (Wikipedia). Earliest dated recording on that page; no source calls it the first.',
    },
    facts: [
      'Irene Dunne introduced it in the film High, Wide and Handsome (1937).',
      'Guy Lombardo’s orchestra had chart success with it in 1937.',
      'Peggy Lee’s 1957 version, arranged by Nelson Riddle and conducted by Frank Sinatra on The Man I Love, is its best-known recording.',
    ],
    sources: [JSU('thefolkswholiveonthehill'), wiki('The_Folks_Who_Live_on_the_Hill')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 472 ─────────────────────────────
  {
    id: 'my-man',
    rank: 472,
    title: 'My Man',
    year: 1921,
    music: ['Maurice Yvain'],
    lyrics: ['Jacques Charles', 'Channing Pollock', 'Albert Willemetz'],
    origin: 'English version of the French “Mon homme”, from the Paris revue Paris qui jazz (1920); Fanny Brice brought it to America.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/myman.htm',
    firstRecording: {
      performer: 'Fanny Brice',
      recorded: '1921-11',
      certainty: 'earliest-known',
      note: 'Victor B-25752 (DAHR): a first session on November 8, 1921 and an issued master (take 6) on November 15, 1921, so only the month is given. This is the earliest English-language recording found; recordings of the French “Mon homme” from 1920 were not checked.',
    },
    facts: [
      'Maurice Yvain’s “Mon homme” was introduced in Paris in the revue Paris qui jazz, with Mistinguett and Harry Pilcer.',
      'Channing Pollock wrote the English lyric, and Fanny Brice’s 1921 recording made it known in the English-speaking world.',
      'Brice’s record entered the Grammy Hall of Fame in 1999; Billie Holiday’s 1937 version shaped later jazz readings.',
    ],
    sources: [
      JSU('myman'),
      wiki('My_Man_(song)'),
      { label: 'UCSB DAHR: Victor matrix B-25752 (Fanny Brice)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700011014' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 473 ─────────────────────────────
  {
    id: 'ill-see-you-in-my-dreams',
    rank: 473,
    title: 'I’ll See You in My Dreams',
    year: 1924,
    music: ['Isham Jones'],
    lyrics: ['Gus Kahn'],
    origin: 'Popular song of 1924 by bandleader Isham Jones and lyricist Gus Kahn, published by Remick.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/illseeyouinmydreams.htm',
    firstRecording: {
      performer: 'Isham Jones and His Orchestra (Frank Bessinger, vocal)',
      recorded: '1924-12-04',
      certainty: 'earliest-known',
      note: 'Brunswick 2788, matrix 14389–14392 (DAHR). Marion Harris and Earl and Bell also recorded it in this period but their dates were not read, so none is ruled out as earlier. No source calls this the first.',
    },
    facts: [
      'Isham Jones composed it and Gus Kahn wrote the words in 1924.',
      'The Jones record is reported to have charted for 16 weeks in 1925, seven of them at No. 1.',
      'A 1951 Doris Day and Danny Thomas film shares its title.',
    ],
    sources: [
      JSU('illseeyouinmydreams'),
      wiki('I%27ll_See_You_in_My_Dreams_(1924_song)'),
      { label: 'UCSB DAHR: Brunswick matrix 14389-14392 (Isham Jones)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000218958' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 474 ─────────────────────────────
  {
    id: 'the-touch-of-your-lips',
    rank: 474,
    title: 'The Touch of Your Lips',
    year: 1936,
    music: ['Ray Noble'],
    lyrics: ['Ray Noble'],
    origin: 'Ballad by British bandleader Ray Noble, introduced on record by his orchestra with Al Bowlly.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/thetouchofyourlips.htm',
    firstRecording: {
      performer: 'Ray Noble and His Orchestra (Al Bowlly, vocal)',
      recorded: '1936',
      certainty: 'earliest-known',
      note: 'Wikipedia calls Bowlly and Noble’s the original version but gives no session date. The earliest exactly dated recording found is Bing Crosby with Victor Young on March 24, 1936.',
    },
    facts: [
      'Three versions charted in the US in 1936: Hal Kemp (No. 3), Bing Crosby (No. 4) and Ray Noble (No. 12).',
      'Bill Evans recorded it as “Alone (Again)” in 1975, which sent it to many jazz pianists.',
      'Other jazz players to record it include Art Farmer (1958) and Oscar Peterson (1959).',
    ],
    sources: [JSU('thetouchofyourlips'), wiki('The_Touch_of_Your_Lips')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 475 ─────────────────────────────
  {
    id: 'ask-me-now',
    rank: 475,
    title: 'Ask Me Now',
    year: 1951,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'Ballad by Thelonious Monk, first recorded for Blue Note.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/askmenow.htm',
    firstRecording: {
      performer: 'Thelonious Monk Trio (Al McKibbon, bass; Art Blakey, drums)',
      recorded: '1951-07-23',
      certainty: 'earliest-known',
      note: 'Blue Note session at WOR Studios, New York, per web search results (a Blue Note history blog and Monk session listings); not checked on Wikipedia. Monk wrote the tune earlier than this, so it may have been recorded before. A full take and an alternate exist; the trio recording was issued on Genius of Modern Music.',
    },
    facts: [
      'The 1951 trio version has no horns or vibraphone: Monk plays with Al McKibbon and Art Blakey.',
      'Two takes survive from the session, and the alternate was first issued much later.',
      'Monk also recorded it solo; JazzStandards.com lists a take on Solo Monk.',
    ],
    sources: [
      JSU('askmenow'),
      { label: 'Blue Note history: July 23, 1951', url: 'https://bluenotehistory.blogspot.com/2023/06/1951-july-23.html' },
      wiki('Genius_of_Modern_Music,_Vol._2'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 476 ─────────────────────────────
  {
    id: 'silent-night-holy-night',
    rank: 476,
    title: 'Silent Night, Holy Night',
    year: 1818,
    music: ['Franz Xaver Gruber'],
    lyrics: ['Joseph Mohr'],
    origin: 'Christmas carol first sung at the Nikolauskirche in Oberndorf, Austria, on Christmas Eve 1818.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/silentnightholynight.htm',
    firstRecording: {
      performer: 'Haydn Quartet',
      recorded: '1905-10-05',
      certainty: 'earliest-known',
      note: 'Sweep: “Silent night, hallowed night”, Victor matrix B-2784, Philadelphia, October 5, 1905 (DAHR), unaccompanied male quartet, issued on Victor 4511 (a 1908 remake was later used on the same number). Wikipedia says the carol was first recorded in 1905 without naming the performer, so this stays earliest-known. A collector’s page dates an Edison cylinder in German by Hans Hoffman (No. 12388) to circa 1902, but without a source for that date.',
    },
    facts: [
      'Joseph Mohr wrote the poem in 1816, and Franz Xaver Gruber composed the melody and guitar accompaniment for the 1818 Christmas Eve Mass.',
      'Flooding may have damaged the church organ that year, which is one reason given for the guitar setting.',
      'Wikipedia says the carol was first recorded in 1905; the Haydn Quartet’s Victor session of October 5, 1905 is the earliest dated one in DAHR.',
    ],
    sources: [
      JSU('silentnightholynight'),
      wiki('Silent_Night'),
      { label: 'DAHR: Victor matrix B-2784 (Haydn Quartet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200004249' },
      { label: 'Tinfoil.com: Edison cylinder 12388 (Hans Hoffman)', url: 'https://tinfoil.com/cm-0612.htm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 477 ─────────────────────────────
  {
    id: 'soul-eyes',
    rank: 477,
    title: 'Soul Eyes',
    year: 1957,
    music: ['Mal Waldron'],
    lyrics: [],
    origin: 'Mal Waldron ballad written for John Coltrane’s sound, first recorded on a Prestige all-star session.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/souleyes.htm',
    firstRecording: {
      performer: 'Mal Waldron with John Coltrane, Bobby Jaspar, Idrees Sulieman and Webster Young (Interplay for 2 Trumpets and 2 Tenors)',
      recorded: '1957-03-22',
      certainty: 'earliest-known',
      note: 'Prestige session at Van Gelder Studio, Hackensack; issued on Interplay for 2 Trumpets and 2 Tenors (PRLP 7112, 1957) as the 17:31 closing track. Wikipedia lists it as the earliest recording but does not say it was the first.',
    },
    facts: [
      'Waldron wrote the 32-bar ABAC ballad with Coltrane’s sound in mind.',
      'Coltrane recorded it again for the album Coltrane (1962), which brought the tune wide attention.',
      'Vocal versions include Vanessa Rubin (1992), Jeanne Lee with Waldron (1997) and Kandace Springs (title track, 2016).',
    ],
    sources: [JSU('souleyes'), wiki('Soul_Eyes'), wiki('Interplay_for_2_Trumpets_and_2_Tenors')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 478 ─────────────────────────────
  {
    id: 'swing-low-sweet-chariot',
    rank: 478,
    title: 'Swing Low, Sweet Chariot',
    year: null,
    music: ['Traditional'],
    lyrics: ['Traditional'],
    origin: 'African-American spiritual, probably composed in the late 1860s or later by Wallace Willis and his daughter Minerva, Choctaw Freedmen in what is now Oklahoma.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/swinglowsweetchariot.htm',
    firstRecording: {
      performer: 'Standard Quartette',
      recorded: '1894',
      certainty: 'earliest-known',
      note: 'Year only (Wikipedia); no exact date found. The earliest exactly dated recording found is the Fisk University Jubilee Quartet on Victor, December 1, 1909.',
    },
    facts: [
      'Minister Alexander Reid transcribed the song at a Choctaw boarding school and sent it to the Fisk Jubilee Singers, who spread it on tours in the US and Europe.',
      'Its imagery comes from the Old Testament story of the prophet Elijah taken up to heaven in a chariot.',
      'Paul Robeson recorded it on January 7, 1926, Bing Crosby on April 25, 1938, and Eric Clapton released it in 1975.',
    ],
    sources: [JSU('swinglowsweetchariot'), wiki('Swing_Low,_Sweet_Chariot')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 479 ─────────────────────────────
  {
    id: 'the-girl-from-ipanema',
    rank: 479,
    title: 'The Girl from Ipanema',
    year: 1963,
    music: ['Antonio Carlos Jobim'],
    lyrics: ['Vinicius de Moraes', 'Norman Gimbel'],
    origin: 'Bossa nova written in 1962 as “Garota de Ipanema” for the musical comedy Dirigível; Norman Gimbel wrote the English lyric.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/thegirlfromipanema.htm',
    firstRecording: {
      performer: 'Pery Ribeiro',
      recorded: '1962',
      certainty: 'earliest-known',
      note: 'Year only (Wikipedia). The Getz/Gilberto session followed in March 1963.',
    },
    facts: [
      'Jobim wrote the music and Vinicius de Moraes the Portuguese words in 1962; the muse was Heloísa Pinheiro, a teenager who walked past the Veloso bar-café in Ipanema.',
      'Astrud Gilberto sang the English version on Getz/Gilberto (recorded March 1963, issued 1964) but was not credited or paid royalties for it at first.',
      'Frank Sinatra and Jobim recorded it in 1967 and Julie London in 1964.',
    ],
    sources: [JSU('thegirlfromipanema'), wiki('The_Girl_from_Ipanema')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 480 ─────────────────────────────
  {
    id: 'lets-fall-in-love',
    rank: 480,
    title: 'Let’s Fall in Love',
    year: 1933,
    music: ['Harold Arlen'],
    lyrics: ['Ted Koehler'],
    origin: 'Written for the Columbia film Let’s Fall in Love (1934); published 1933.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-4/letsfallinlove.htm',
    firstRecording: {
      performer: 'George Hall and His Hotel Taft Orchestra (Barry Wells, vocal)',
      recorded: '1933-12-27',
      certainty: 'earliest-known',
      note: 'Victor master BVE-81010, from a DAHR listing of a Montgomery Ward reissue; the date is unconfirmed by a matrix page. Eddy Duchin’s Victor session (Lew Sherwood, vocal) is dated January 5, 1934, and Annette Hanshaw’s Vocalion February 3, 1934. No source calls any of them the first.',
    },
    facts: [
      'Arlen and Koehler wrote it for the 1934 film Let’s Fall in Love.',
      'Eddy Duchin’s orchestra with Lew Sherwood had the major hit when the song appeared.',
      'It became a jazz and vocal favourite, recorded by Nat King Cole, Stan Getz, Oscar Peterson and Ahmad Jamal among others.',
    ],
    sources: [JSU('letsfallinlove'), wiki('Let%27s_Fall_in_Love'), { label: 'UCSB DAHR: Victor matrix BS-81037 (Eddy Duchin)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200015683' }],
    // TODO pending Spotify match
    recordings: [],
  },
];
