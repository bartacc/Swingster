// Swingster catalog, tunes #181–#190 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come from the dated recording
//   lists on ClassicJazzStandards.com (CJS; only Basin Street Blues and Cheek to Cheek have a CJS page),
//   Wikipedia song/album articles, the UCSB Discography of American Historical Recordings (DAHR) and
//   jazzdisco.org, read through search-result snippets where direct fetches were blocked.
// - Spotify access is banned for this account, so no track has been matched and every song's recordings
//   list is still empty. The researched candidate versions, with session dates and sources, are listed
//   under "Pending Spotify match" in research/first-recordings-181-190.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 181. It Never Entered My Mind ─────────────────────────────
  {
    id: 'it-never-entered-my-mind',
    rank: 181,
    title: 'It Never Entered My Mind',
    year: 1940,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical Higher and Higher (1940), where Shirley Ross introduced it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/itneverenteredmymind.htm',
    firstRecording: {
      performer: 'Larry Clinton and His Orchestra (Terry Allen, vocal)',
      recorded: '1940-02-27',
      certainty: 'earliest-known',
      note: 'The earliest dated recording we found: Victor matrix BS-047716, New York, issued on Victor 26534 (DAHR). Shirley Ross, who introduced the song on stage, recorded it for Decca on March 2, 1940 (DAHR), and Benny Goodman with Helen Forrest cut it around March 1, 1940. No source calls any of these the first recording.',
    },
    facts: [
      'Higher and Higher was a modest Cinderella-style show that ran 108 performances; the later film version starring Frank Sinatra threw out the Rodgers and Hart score.',
      'Alec Wilder singled out a passage where the harmony rocks between F major and A minor every half bar, a device he had heard only once more, in Cole Porter’s “Ev’ry Time We Say Goodbye”.',
      'Hart’s lyric is sung by a woman who once laughed off her lover’s warnings and now lives with the loneliness he predicted.',
      'The tune came back to life in 1954, when Miles Davis recorded it with Horace Silver, Percy Heath and Art Blakey; his 1956 version with Red Garland became the model ballad treatment.',
      'Even so, JazzStandards.com credits singers, from Julie London and Mark Murphy to Jane Monheit and Tierney Sutton, with keeping it near the top of the standards list.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/itneverenteredmymind.htm' },
      wiki('It_Never_Entered_My_Mind'),
      { label: 'UCSB DAHR: Victor matrix BS-047716 (Larry Clinton)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200042811' },
      { label: 'UCSB DAHR: Decca matrix 67259 (Shirley Ross)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000295372' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 182. Basin Street Blues ─────────────────────────────
  {
    id: 'basin-street-blues',
    rank: 182,
    title: 'Basin Street Blues',
    year: 1928,
    music: ['Spencer Williams'],
    lyrics: ['Spencer Williams'],
    origin: 'Tin Pan Alley blues named after the New Orleans street of the old Storyville district; introduced on record by Louis Armstrong.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/basinstreetblues.htm',
    firstRecording: {
      performer: 'Louis Armstrong and His Orchestra (Earl Hines, piano and celeste)',
      recorded: '1928-12-04',
      certainty: 'documented',
      note: 'CJS states the first recording was made by Armstrong in Chicago on December 4, 1928, for OKeh. It was not a hit at first; a 1938 reissue reached the charts.',
    },
    facts: [
      'Spencer Williams grew up on Basin Street with his aunt, Lulu White, whose house was Mahogany Hall, the most famous brothel in Storyville.',
      'By the time he wrote the song, Storyville had been closed for eleven years and the city had renamed Basin Street; the old name came back in 1946, helped along by the song.',
      'Jack Teagarden said he and Glenn Miller wrote the familiar verse and chorus lyric overnight before the 1931 Charleston Chasers session, though their names never appeared on the sheet music.',
      'Teagarden became the singer most identified with the tune; Armstrong’s 1928 original is mostly a scat vocal and uses a 12-bar blues verse.',
      'Miles Davis’s slow 1963 version on Seven Steps to Heaven changed how many players heard what had been an up-tempo tune.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/basinstreetblues.htm' },
      cjs('basin-street-blues'),
      wiki('Basin_Street_Blues'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 183. Don't Be That Way ─────────────────────────────
  {
    id: 'dont-be-that-way',
    rank: 183,
    title: 'Don’t Be That Way',
    year: 1938,
    music: ['Edgar Sampson', 'Benny Goodman'],
    lyrics: ['Mitchell Parish'],
    origin: 'Instrumental written and arranged by alto saxophonist Edgar Sampson for Chick Webb’s orchestra in 1934; a No. 1 hit for Benny Goodman in 1938, when Mitchell Parish added a lyric.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/dontbethatway.htm',
    firstRecording: {
      performer: 'Chick Webb and His Orchestra',
      recorded: '1934-11-19',
      certainty: 'earliest-known',
      note: 'The earliest dated recording found (changed in review: JazzStandards.com says Webb premiered Sampson’s arrangement in 1934 and calls this record the first chance to hear the song, but no source explicitly calls it the first recording). DAHR dates the Decca session (matrix 39140, Decca 483) to November 19, 1934, in New York. JazzStandards.com files the song under 1938, the year of Goodman’s hit and Parish’s lyric; the instrumental itself dates from 1934.',
    },
    facts: [
      'Goodman bought several Sampson charts in the mid-1930s, including “Stompin’ at the Savoy”, as he began using arrangements by Black writers.',
      'Goodman opened his famous Carnegie Hall concert of January 16, 1938, with the tune as a nod to Webb and Sampson, then recorded it for Victor exactly a month later; that record went to No. 1.',
      'Asked which version he liked best, Sampson said he preferred Webb’s musically and Goodman’s financially.',
      'Mildred Bailey was the first to sing Mitchell Parish’s lyric, but the melody’s awkward intervals have kept vocal versions rare.',
      'Its chord changes follow the “I Got Rhythm” pattern.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/dontbethatway.htm' },
      { label: 'UCSB DAHR: Decca matrix 39140 (Chick Webb)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000287253' },
      { label: 'UCSB DAHR: Victor matrix BS-019831 (Benny Goodman)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200031204' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 184. I've Got the World on a String ─────────────────────────────
  {
    id: 'ive-got-the-world-on-a-string',
    rank: 184,
    title: 'I’ve Got the World on a String',
    year: 1932,
    music: ['Harold Arlen'],
    lyrics: ['Ted Koehler'],
    origin: 'Written for the 21st Cotton Club Parade, which opened at Harlem’s Cotton Club on October 23, 1932, with Cab Calloway’s orchestra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/ivegottheworldonastring.htm',
    firstRecording: {
      performer: 'Cab Calloway and His Orchestra',
      recorded: '1932-11-09',
      certainty: 'earliest-known',
      note: 'The earliest dated recording we found, made in New York with “Harlem Holiday” from the same revue (matrix 12543-A per 45worlds and MusicBrainz-derived listings; not confirmed in DAHR). Bing Crosby with the Dorsey Brothers and Louis Armstrong both recorded it on January 26, 1933.',
    },
    facts: [
      'It was the standout number of the second Cotton Club show that Koehler and Arlen wrote, and Calloway’s band had a chart hit with it in 1932.',
      'Calloway’s record is a sedate dance-band reading, backed in the 78 custom of the time with a hot number, “Harlem Hospitality”.',
      'Louis Armstrong’s January 1933 Victor recording features a young Teddy Wilson on piano, at only his third recording session.',
      'The melody leaps by fifths and sixths and spans a twelfth, while the bridge sits almost entirely on one note under a wordy lyric.',
      'Frank Sinatra’s version with Nelson Riddle, one of his first Capitol sides in 1953, became a signature of his Capitol years.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/ivegottheworldonastring.htm' },
      wiki('I%27ve_Got_the_World_on_a_String'),
      { label: 'UCSB DAHR: Victor matrix BS-74891 (Louis Armstrong)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800040185' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 185. Blue Monk ─────────────────────────────
  {
    id: 'blue-monk',
    rank: 185,
    title: 'Blue Monk',
    year: 1954,
    music: ['Thelonious Monk'],
    lyrics: [],
    origin: 'A 12-bar blues in B-flat that Monk wrote in the studio for his 1954 Prestige trio session; Abbey Lincoln later added lyrics as “Monkery’s the Blues”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/bluemonk.htm',
    firstRecording: {
      performer: 'Thelonious Monk Trio (Percy Heath, bass; Art Blakey, drums)',
      recorded: '1954-09-22',
      certainty: 'documented',
      note: 'JazzStandards.com and Wikipedia both say Monk first recorded it on September 22, 1954, at Rudy Van Gelder’s studio in Hackensack for Prestige.',
    },
    facts: [
      'It was Monk’s favourite of his own pieces, and he recorded it far more than any other: there are about 30 versions by Monk alone.',
      'Thomas Owens calls it Monk’s simplest, most old-time blues melody, built on a rising four-note chromatic figure.',
      'Monk plays it at the 1958 Newport Jazz Festival in the film Jazz on a Summer’s Day.',
      'Abbey Lincoln wrote lyrics with Monk’s blessing and recorded them in 1961 on Straight Ahead, with Coleman Hawkins soloing; Carmen McRae later sang them as “Monkery’s the Blues”.',
      'JazzStandards.com notes that the melody kept evolving after 1954, and that the 1958 Five Spot version with Johnny Griffin is closest to the form most players now use.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/bluemonk.htm' },
      wiki('List_of_compositions_by_Thelonious_Monk', 'Wikipedia: List of compositions by Thelonious Monk'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 186. Groovin' High ─────────────────────────────
  {
    id: 'groovin-high',
    rank: 186,
    title: 'Groovin’ High',
    year: 1944,
    music: ['Dizzy Gillespie'],
    lyrics: [],
    origin: 'Bebop line written over the chord changes of the 1920 song “Whispering”; first recorded by a Gillespie sextet for Guild in February 1945.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/groovinhigh.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie Sextet (Dexter Gordon, tenor sax)',
      recorded: '1945-02-09',
      certainty: 'earliest-known',
      note: 'The earliest dated recording. JazzStandards.com says this Guild sextet session (with Frank Paparelli, Chuck Wayne and Murray Shipinski) recorded it as a new composition, a few weeks before the famous February 28 version with Charlie Parker, and Wikipedia says the tune was first performed that day; neither says “first recording” in so many words. Sources disagree on the drummer (Shelly Manne or Irv Kluger).',
    },
    facts: [
      'Gillespie gave the six-piece band a complex arrangement with a six-bar introduction, three key changes, interludes between solos and a half-speed coda.',
      'He once said the idea may have come from a childhood matinee serial that used “Whispering” as its theme song.',
      'The February 28, 1945, remake with Charlie Parker trimmed Gillespie’s chorus to make room for guitarist Remo Palmieri, and it became the definitive version; Thomas Owens called it the first famous bebop recording.',
      'Leonard Feather pointed out that the last four trumpet bars later gave Tadd Dameron part of the theme of “If You Could See Me Now”.',
      'Gillespie played it with Stan Getz at the White House in 1982, and Al Jarreau set his own lyric to it in 2004.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/groovinhigh.htm' },
      wiki('Groovin%27_High'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 187. Cheek to Cheek ─────────────────────────────
  {
    id: 'cheek-to-cheek',
    rank: 187,
    title: 'Cheek to Cheek',
    year: 1935,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Written for Fred Astaire in the RKO film Top Hat (1935), where he sings it to Ginger Rogers as they dance.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/cheektocheek.htm',
    firstRecording: {
      performer: 'Fred Astaire with Leo Reisman and His Orchestra',
      recorded: '1935-06-26',
      certainty: 'earliest-known',
      note: 'CJS and Wikipedia both date Astaire’s Brunswick session to June 26, 1935, in New York, two months before Top Hat opened. It is the earliest dated recording we found; no source explicitly calls it the first.',
    },
    facts: [
      'Part of the melody began as “Moon Over Napoli”, meant for an unproduced Broadway show, before Berlin reworked it for Astaire.',
      'Astaire’s record spent 18 weeks on the charts, eleven of them at No. 1, and four other versions reached the top ten that year.',
      'On September 29, 1935, the radio show Your Hit Parade featured all five Top Hat songs, the first time it gave a film score that much attention.',
      'Its unusual 72-bar A-A-B-C-A form, with a sudden turn to the minor, put off some jazz players at first.',
      'In 1952 Norman Granz had Astaire remake it with Oscar Peterson, Charlie Shavers and Flip Phillips, at about half the original tempo.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/cheektocheek.htm' },
      cjs('cheek-to-cheek'),
      wiki('Cheek_to_Cheek'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 188. You'd Be So Nice to Come Home To ─────────────────────────────
  {
    id: 'youd-be-so-nice-to-come-home-to',
    rank: 188,
    title: 'You’d Be So Nice to Come Home To',
    year: 1942,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Written for the Columbia film Something to Shout About (filmed 1942, released 1943), where Don Ameche and Janet Blair introduced it.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/youdbesonicetocomehometo.htm',
    firstRecording: {
      performer: 'Dinah Shore (Paul Weston, arranger and conductor)',
      recorded: '1942-07-30',
      certainty: 'earliest-known',
      note: 'The earliest dated recording we found: Victor matrix PBS-072561, Hollywood, issued on Victor 20-1519 (DAHR). Shore’s record was the hit, peaking at No. 3.',
    },
    facts: [
      'It was the only song from the film to catch on, and it was nominated for the Academy Award for Best Original Song.',
      'Frank Sinatra sang it 16 times on Your Hit Parade, but Dinah Shore’s record was the chart hit, staying 18 weeks.',
      'Porter’s biographer Charles Schwartz linked its instant appeal to the millions of couples separated by the war.',
      'The verse, rarely sung, turns the refrain into a seduction line, and a second verse printed by Kimball and Gill has the woman mocking her suitor.',
      'Helen Merrill’s 1954 version with Clifford Brown set the medium-swing tempo that most later versions follow.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/youdbesonicetocomehometo.htm' },
      wiki('You%27d_Be_So_Nice_to_Come_Home_To'),
      { label: 'UCSB DAHR: Victor matrix PBS-072561 (Dinah Shore)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200054478' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 189. Liza (All the Clouds'll Roll Away) ─────────────────────────────
  {
    id: 'liza-all-the-cloudsll-roll-away',
    rank: 189,
    title: 'Liza (All the Clouds’ll Roll Away)',
    year: 1929,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin', 'Gus Kahn'],
    origin: 'Florenz Ziegfeld’s musical Show Girl (1929), where Ruby Keeler sang it as Dixie Dugan; Duke Ellington’s orchestra played in the show.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/liza.htm',
    firstRecording: {
      performer: 'Al Jolson',
      recorded: '1929-07',
      certainty: 'earliest-known',
      note: 'Wikipedia dates Jolson’s Brunswick recording to July 6, 1929, a few days after he stood up in the audience and sang it to Keeler; DAHR lists Jolson’s “Liza” as matrix E30098, while discography listings of the Brunswick 4402 issue point to matrices dated July 25, 1929, so only the month is certain here. The Ipana Troubadours and Leo Reisman followed on July 9, 1929.',
    },
    facts: [
      'Ziegfeld gave Gershwin about two weeks to write the Show Girl score and told him to pull a couple of hits out of his trunk.',
      'At a Boston tryout, Keeler’s new husband Al Jolson jumped up from the third row and sang a chorus to her, a stunt some historians suspect Ziegfeld set up; The Jolson Story (1946) restaged it.',
      'Ira Gershwin shared the lyric with Gus Kahn because Ziegfeld owed Kahn a job; the show itself closed after 111 performances.',
      'It was one of Gershwin’s own favourites, which he liked to play for friends with improvised variations.',
      'Chick Webb kept it in reserve for cutting contests at the Savoy, and his recording is a rare showcase for his drumming.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/liza.htm' },
      wiki('Liza_(All_the_Clouds%27ll_Roll_Away)'),
      { label: 'UCSB DAHR: Brunswick matrix E30098 (Al Jolson)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000229653' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 190. Wrap Your Troubles in Dreams ─────────────────────────────
  {
    id: 'wrap-your-troubles-in-dreams',
    rank: 190,
    title: 'Wrap Your Troubles in Dreams',
    year: 1931,
    music: ['Harry Barris'],
    lyrics: ['Ted Koehler', 'Billy Moll'],
    origin: 'Popular song introduced on record by Bing Crosby with members of Gus Arnheim’s Los Angeles orchestra in 1931.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/wrapyourtroublesindreams.htm',
    firstRecording: {
      performer: 'Bing Crosby with the Gus Arnheim Orchestra',
      recorded: '1931-03-02',
      certainty: 'earliest-known',
      note: 'Victor matrix PBVE-61077, take 2 (DAHR); Wikipedia calls it the original 1931 hit recording and gives the same date. JazzStandards.com says Crosby introduced the song on this record, but no source states it was the first recording.',
    },
    facts: [
      'It was Crosby’s first solo record to reach the charts, peaking at No. 4, as he launched his solo career in 1931.',
      'Composer Harry Barris was Crosby’s partner in the Rhythm Boys, and several of Bing’s early hits, including “I Surrender, Dear”, were Barris songs.',
      'Ted Koehler took a break from his partnership with Harold Arlen to write the lyric with Billy Moll.',
      'Crosby used it briefly as his radio theme before switching to “Where the Blue of the Night Meets the Gold of the Day”.',
      'Louis Armstrong recorded it in Chicago on the same day as his famous “Stardust”, and Erskine Hawkins had a hit with it in 1942.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-1/wrapyourtroublesindreams.htm' },
      wiki('Wrap_Your_Troubles_in_Dreams_(song)'),
      { label: 'UCSB DAHR: Victor matrix PBVE-61077 (Bing Crosby)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800031522' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
