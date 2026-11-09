// Swingster catalog, tunes #291–#300 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come from Wikipedia song/album
//   articles and the UCSB Discography of American Historical Recordings (DAHR); none of these ten tunes has
//   a ClassicJazzStandards.com page.
// - Spotify access is unavailable for this account, so every song's recordings list is still empty. The
//   researched candidate versions, with session dates, sources, likely Spotify albums and expected track
//   lengths, are listed under "Pending Spotify match" in research/first-recordings-291-300.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 291. Li’l Darlin’ ─────────────────────────────
  {
    id: 'lil-darlin',
    rank: 291,
    title: 'Li’l Darlin’',
    year: 1957,
    music: ['Neal Hefti'],
    lyrics: [],
    origin: 'Instrumental written and arranged by Neal Hefti for the Count Basie orchestra, which introduced it on the 1957 album The Atomic Mr. Basie.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/lildarlin.htm',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1957-10',
      certainty: 'earliest-known',
      note: 'Recorded at Capitol Studios in New York for The Atomic Mr. Basie (Roulette); the album article gives October 21–22, 1957 (a Wikipedia song article lists October 21 but misprints the year as 1958), so only the month is used. JazzStandards.com says the Basie band introduced the tune; no source calls this the first recording in so many words.',
    },
    facts: [
      'Neal Hefti, a trumpeter and arranger who had worked for Woody Herman, wrote and arranged it for Count Basie’s band; it sits on the same album as his “Splanky”.',
      'Gary Giddins praised how the slow, simple theme collapses unless it is played at exactly the right tempo, and Basie never wavered.',
      'It has two lyrics: Jon Hendricks’s “My li’l darlin’ only loves me”, a confident love song, and Bart Howard’s 1959 “Don’t Dream of Anybody But Me”, an anxious plea sung by Mel Tormé, Bobby Darin and Mabel Mercer.',
      'It never charted, yet it became a favorite of guitarists such as Charlie Byrd, Barney Kessel, Kenny Burrell and Joe Pass.',
      'Hefti also wrote “Girl Talk” with Bobby Troup and the theme to the television series The Odd Couple.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/lildarlin.htm' },
      wiki('Li%27l_Darlin%27'),
      wiki('The_Atomic_Mr._Basie', 'Wikipedia: The Atomic Mr. Basie'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 292. My Ship ─────────────────────────────
  {
    id: 'my-ship',
    rank: 292,
    title: 'My Ship',
    year: 1941,
    music: ['Kurt Weill'],
    lyrics: ['Ira Gershwin'],
    origin: 'Broadway musical Lady in the Dark (opened January 23, 1941, at the Alvin Theatre); introduced by Gertrude Lawrence.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/myship.htm',
    firstRecording: {
      performer: 'Gertrude Lawrence (Victor, from Lady in the Dark)',
      recorded: '1941',
      certainty: 'earliest-known',
      note: 'The stage star recorded “My Ship” for Victor in 1941 (DAHR matrix BS-060682). One cast-album listing gives February 23, 1941, but I could not confirm that with a second source, so only the year is used. No source calls it the first recording.',
    },
    facts: [
      'Lady in the Dark opened in New York on January 23, 1941, ran 467 performances and was a hit, with Gertrude Lawrence as a magazine editor in psychoanalysis.',
      'The song is central to the plot: Liza must recall a childhood tune and what happened when she last sang it, and singing it brings the ship of her new self-awareness into port.',
      'Because it was a song from Liza’s past, Weill gave the melody a deliberately turn-of-the-century flavor.',
      'There is no verse, only a chorus; during rehearsals Lawrence queried “for years”, so Ira Gershwin changed the line to “the years”.',
      'The 1943 film version used only the melody and cut the lyric, to Gershwin’s dismay; Miles Davis’s 1957 recording with Gil Evans did most to make it a jazz standard.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/myship.htm' },
      { label: 'UCSB DAHR: Victor matrix BS-060682 (Gertrude Lawrence)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200048756' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 293. Airegin ─────────────────────────────
  {
    id: 'airegin',
    rank: 293,
    title: 'Airegin',
    year: 1954,
    music: ['Sonny Rollins'],
    lyrics: [],
    origin: 'Hard-bop composition by Sonny Rollins, first recorded at a Miles Davis Prestige session.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/airegin.htm',
    firstRecording: {
      performer: 'Miles Davis Quintet (Sonny Rollins, Horace Silver, Percy Heath, Kenny Clarke)',
      recorded: '1954-06-29',
      certainty: 'documented',
      note: 'Wikipedia says the tune was first recorded in 1954 by the Miles Davis Quintet; the June 29, 1954, Rudy Van Gelder session date (Hackensack) comes from the album and session listings. Rollins himself played tenor on it.',
    },
    facts: [
      'Rollins brought three new pieces, “Oleo”, “Doxy” and “Airegin”, to Miles Davis’s June 1954 Prestige date, and all three became standards.',
      'According to Davis, Rollins was still finishing the tunes in the studio, tearing off paper to write down bars and chords.',
      'The title is Nigeria spelled backwards; Rollins wrote it after a magazine photograph of Nigerian dancers.',
      'Jon Hendricks wrote a lyric tracing Nigeria’s history, recorded by Lambert, Hendricks & Ross and later by the Manhattan Transfer on Vocalese (1985).',
      'Davis recorded it again in 1956 with John Coltrane on the album Cookin’; it is a favorite of saxophonists but has been played by guitarists, vibraphonists and Latin bands too.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/airegin.htm' },
      wiki('Airegin'),
      wiki('Miles_Davis_with_Sonny_Rollins', 'Wikipedia: Miles Davis with Sonny Rollins'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 294. Besame Mucho ─────────────────────────────
  {
    id: 'besame-mucho',
    rank: 294,
    title: 'Besame Mucho',
    year: 1941,
    music: ['Consuelo Velazquez'],
    lyrics: ['Sunny Skylar'],
    origin: 'Mexican bolero, also known as “Kiss Me Much”; Velázquez wrote the music and original Spanish words, and Sunny Skylar added English lyrics in the 1940s.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/besamemucho.htm',
    firstRecording: {
      performer: 'Emilio Tuero',
      recorded: '1941',
      certainty: 'earliest-known',
      note: 'JazzStandards.com says it was first recorded in 1941 by Mexican singers Emilio Tuero and Chela Campos, and a Tuero record is also cited as the first. No exact session date was found (DAHR has Tuero Victor sessions in 1941 but no entry for this title), so only the year is given.',
    },
    facts: [
      'Consuelo Velázquez wrote it as a teenager in Mexico, inspired by an aria from Enrique Granados’s Goyescas, and said the “kiss me a lot” of the title was imaginary because she had never been kissed.',
      'It was recorded in 1941 by Mexican singers Emilio Tuero and Chela Campos and became an international hit; Sunny Skylar wrote the English lyric during the war.',
      'It is said to be the only Mexican song to top the US charts: Jimmy Dorsey’s 1944 record (with Bob Eberly and Kitty Kallen) reached No. 1.',
      'Andy Russell’s Capitol record, backed by Johnny Mercer’s label, sold half a million copies and made him a star in the Spanish-speaking world.',
      'It has been called the most recorded Spanish-language song of all time, and even the Beatles sang it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/besamemucho.htm' },
      wiki('Besame_Mucho'),
      { label: 'UCSB DAHR: Decca matrix L 3214 (Jimmy Dorsey)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000269637' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 295. Deep Purple ─────────────────────────────
  {
    id: 'deep-purple',
    rank: 295,
    title: 'Deep Purple',
    year: 1934,
    music: ['Peter De Rose'],
    lyrics: ['Mitchell Parish'],
    origin: 'Piano solo by De Rose, arranged for orchestra by Domenico Savino and introduced by Paul Whiteman on radio; Parish’s lyric came later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/deeppurple.htm',
    firstRecording: {
      performer: 'Paul Whiteman Concert Orchestra (instrumental)',
      recorded: '1934-09-11',
      certainty: 'earliest-known',
      note: 'Victor 36131, matrix CS-84259, recorded September 11, 1934, in New York per DAHR (released September 26, 1934). Wikipedia calls it the first recorded version, but I found no source that rules out an earlier one, so it stays earliest-known. This is the lyric-less version; the vocal song dates from Parish’s lyric (1938–39).',
    },
    facts: [
      'Peter De Rose wrote it as a piano solo; Paul Whiteman’s orchestra introduced Domenico Savino’s arrangement on radio.',
      'Sheet-music sales were brisk, but it became a mass hit only after Mitchell Parish added a lyric in the late 1930s.',
      'Larry Clinton’s 1939 record with Bea Wain spent 13 weeks on the charts, 9 of them at No. 1; it was Parish’s first song to top Your Hit Parade.',
      'Parish’s lyric continued the astral imagery of his earlier “Stardust” and “Stars Fell on Alabama”.',
      'Babe Ruth loved it and invited De Rose to play and sing it at his birthday parties; the British rock band Deep Purple took its name from it, and Nino Tempo and April Stevens won a Grammy for it in 1963.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/deeppurple.htm' },
      wiki('Deep_Purple_(song)'),
      { label: 'UCSB DAHR: Victor matrix CS-84259 (Paul Whiteman Concert Orchestra)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200017759' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 296. All God’s Chillun Got Rhythm ─────────────────────────────
  {
    id: 'all-gods-chillun-got-rhythm',
    rank: 296,
    title: 'All God’s Chillun Got Rhythm',
    year: 1937,
    music: ['Walter Jurmann', 'Bronislau Kaper'],
    lyrics: ['Gus Kahn'],
    origin: 'Film A Day at the Races (Marx Brothers, 1937); written for Ivie Anderson, who sang it with the Crinoline Choir.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/allgodschillungotrhythm.htm',
    firstRecording: {
      performer: 'Ivie Anderson and Her Boys from Dixie (Ellington band members)',
      recorded: '1937-06-08',
      certainty: 'earliest-known',
      note: 'Recorded in New York for Variety (DAHR master matrix M520). The Duke Ellington orchestra recorded vocal and instrumental versions on the same day, June 8, 1937, so which came first that day is unknown. The film premiere does not count as a recording; Judy Garland’s 1937 Decca date was not found.',
    },
    facts: [
      'The three writers were all born outside the US: lyricist Gus Kahn in Germany, Walter Jurmann in Austria and Bronislau Kaper in Poland.',
      'It was written for Ellington singer Ivie Anderson, who performed it in the Marx Brothers film A Day at the Races (1937).',
      'The writers surely knew the spiritual “All God’s Chillun Got Wings”, which promised rewards in heaven to enslaved workers and their children.',
      'Two versions charted in 1937: Duke Ellington’s (No. 14) and Artie Shaw’s (No. 15).',
      'Its chord changes became the basis of the bebop tunes “Little Willie Leaps” and “Reets and I”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/allgodschillungotrhythm.htm' },
      wiki('All_God%27s_Chillun_Got_Rhythm'),
      { label: 'UCSB DAHR: Master matrix M520 (Ivie Anderson)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000668042' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 297. Whisper Not ─────────────────────────────
  {
    id: 'whisper-not',
    rank: 297,
    title: 'Whisper Not',
    year: 1956,
    music: ['Benny Golson'],
    lyrics: ['Leonard Feather'],
    origin: 'Hard-bop composition written by Benny Golson while he was in Dizzy Gillespie’s big band; Leonard Feather added words later.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/whispernot.htm',
    firstRecording: {
      performer: 'Lee Morgan Sextet (Hank Mobley, tenor)',
      recorded: '1956-12-02',
      certainty: 'earliest-known',
      note: 'Lee Morgan, Volume 2 (Blue Note BLP 1541), recorded December 2, 1956, per Wikipedia. Sources disagree about the first recording: JazzStandards.com says Dizzy Gillespie’s big band recorded it first in November 1956, but the Gillespie “Birks’ Works” album is dated April 7–8, 1957, and Wikipedia’s song article says some credit Gillespie and others Lee Morgan. Thad Jones’s Mad Thad version is from December 1956/January 1957. The Morgan date is the earliest I could document.',
    },
    facts: [
      'Golson wrote it in 1956 while a member of Dizzy Gillespie’s big band.',
      'JazzStandards.com credits Gillespie’s orchestra with the first recording and Golson with his own in 1957; other sources credit Lee Morgan’s December 1956 session.',
      'Leonard Feather’s lyric is about lovers reunited after a quarrel, promising to leave past arguments unspoken.',
      'Ella Fitzgerald named a 1966 album after it, and Wynton Kelly, George Cables and Keith Jarrett also made it an album title.',
      'Golson also wrote “I Remember Clifford”, “Stablemates”, “Killer Joe” and “Along Came Betty”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/whispernot.htm' },
      wiki('Whisper_Not_(song)'),
      wiki('Lee_Morgan,_Volume_2', 'Wikipedia: Lee Morgan, Volume 2'),
      wiki('Birks%27_Works', 'Wikipedia: Birks’ Works'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 298. Close Your Eyes ─────────────────────────────
  {
    id: 'close-your-eyes',
    rank: 298,
    title: 'Close Your Eyes',
    year: 1933,
    music: ['Bernice Petkere'],
    lyrics: ['Bernice Petkere'],
    origin: 'Tin Pan Alley song by Bernice Petkere, not from a show.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/closeyoureyes.htm',
    firstRecording: {
      performer: 'Freddy Martin and His Orchestra (Elmer Feldkamp, vocal)',
      recorded: '1933',
      certainty: 'earliest-known',
      note: 'Wikipedia says Freddy Martin first recorded it in 1933 (Brunswick); JazzStandards.com says Ray Noble first recorded it in 1933. No exact session dates were found for either, so the year is all that is given and the order is unknown.',
    },
    facts: [
      'Bernice Petkere, known as “The Queen of Tin Pan Alley”, wrote both words and music; her only other big hit was “Lullaby of the Leaves”.',
      'The melody mixes major and minor harmonies; Alec Wilder found it essentially dark, oddly matched with a lullaby-like lyric.',
      'It took about twenty years to enter the jazz repertoire; Lee Konitz’s 1956 version on tenor is credited with popularizing it among jazz players.',
      'Cal Tjader brought it into the repertoire of Latin bands.',
      'Kurt Elling’s 1995 album Close Your Eyes earned a Grammy nomination, and Stacey Kent named a 2000 album after it.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/closeyoureyes.htm' },
      wiki('Close_Your_Eyes_(Bernice_Petkere_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 299. Long Ago (and Far Away) ─────────────────────────────
  {
    id: 'long-ago-and-far-away',
    rank: 299,
    title: 'Long Ago (and Far Away)',
    year: 1944,
    music: ['Jerome Kern'],
    lyrics: ['Ira Gershwin'],
    origin: 'Film Cover Girl (Columbia, 1944); sung by Rita Hayworth (dubbed by Martha Mears) and Gene Kelly.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/longago.htm',
    firstRecording: {
      performer: 'Helen Forrest and Dick Haymes (Camarata’s Orchestra)',
      recorded: '1944-01-27',
      certainty: 'earliest-known',
      note: 'Decca 23317, matrix 71714, recorded January 27, 1944, per DAHR; it reached No. 2 on the charts that spring. This is the earliest dated commercial recording found; Wikipedia gives no single first recording, and the film soundtrack version (Martha Mears and Gene Kelly) was not dated.',
    },
    facts: [
      'It was introduced in the 1944 film Cover Girl with Rita Hayworth and Gene Kelly, and was nominated for the Best Song Oscar, losing to “Swinging on a Star”.',
      'Gershwin struggled with the lyric, leaving 17 pages of drafts in the Library of Congress; he phoned the final version in to producer Arthur Schwartz when the recording was imminent.',
      'Impatient with the slow lyric, Kern reportedly began writing words of his own, with a crude joke for a first line, which shamed Ira into finishing.',
      'Alec Wilder noted that Kern restates his two-measure opening idea every eight measures, a minor third higher the first time.',
      'Sheet-music sales topped 600,000 and six versions charted in 1944, including Bing Crosby, Jo Stafford and Perry Como.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/longago.htm' },
      wiki('Long_Ago_(and_Far_Away)'),
      { label: 'UCSB DAHR: Decca matrix 71714 (Helen Forrest and Dick Haymes)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299931' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 300. I Fall in Love Too Easily ─────────────────────────────
  {
    id: 'i-fall-in-love-too-easily',
    rank: 300,
    title: 'I Fall in Love Too Easily',
    year: 1944,
    music: ['Jule Styne'],
    lyrics: ['Sammy Cahn'],
    origin: 'MGM film Anchors Aweigh (1945); introduced by Frank Sinatra.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-2/ifallinlovetooeasily.htm',
    firstRecording: {
      performer: 'Frank Sinatra (Axel Stordahl, orchestra)',
      recorded: '1944-12-01',
      certainty: 'earliest-known',
      note: 'Wikipedia and SecondHandSongs give Sinatra’s Columbia recording as December 1, 1944, in New York. MusicBrainz and one other database also list a Stordahl session for the song on September 4–5, 1944 (probably the film soundtrack), which I could not confirm, so that earlier date is not used. Neither source calls it the first recording outright.',
    },
    facts: [
      'Styne and Cahn wrote it for Anchors Aweigh, whose songs Sinatra asked them to write; it was nominated for an Oscar.',
      'In the film Sinatra, as a lovelorn sailor, sings it while playing piano on the empty stage of the Hollywood Bowl.',
      'The lyric is a self-aware confession of someone who falls for love too fast and too hard.',
      'Eugenie Baird, with Mel Tormé’s Mel-Tones and Tony Pastor’s orchestra, took it to No. 17 on the charts for a week.',
      'Chet Baker, Bill Evans and Miles Davis are among the jazz players who made it a ballad staple.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-2/ifallinlovetooeasily.htm' },
      wiki('I_Fall_in_Love_Too_Easily'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
