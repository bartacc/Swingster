// Swingster catalog, tunes #301–#320 of https://www.jazzstandards.com/compositions/index.htm (LIGHT tier)
//
// How this data was put together:
// - JazzStandards.com has only a stub page for these tunes, so credits come from the stub and facts are
//   paraphrased from Wikipedia (ClassicJazzStandards.com has no page for any tune in this batch).
// - Recording dates are ORIGINAL session dates, never reissue dates, from Wikipedia and from the UCSB
//   Discography of American Historical Recordings (DAHR) as seen in search results. Where a source was only a
//   search snippet, the research notes say so.
// - No Spotify matching has been done (the account is banned), so every song's recordings list is empty. The
//   candidate versions are listed under "Pending Spotify match" in research/first-recordings-301-320.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

export const songs: Song[] = [
  // ───────────────────────────── 301. Con Alma ─────────────────────────────
  {
    id: 'con-alma',
    rank: 301,
    title: 'Con Alma',
    year: 1956,
    music: ['Dizzy Gillespie'],
    lyrics: [],
    origin: 'Instrumental by Dizzy Gillespie; first recorded for the 1954 album Afro (Norgran), with a Latin-flavoured rhythm section.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/conalma.htm',
    firstRecording: {
      performer: 'Dizzy Gillespie and His Orchestra',
      recorded: '1954',
      certainty: 'earliest-known',
      note: 'Wikipedia dates the Afro album sessions to May 24 and June 3, 1954 (New York) but does not say which session produced “Con Alma”; one discography search result places it on June 3, so only the year is given. JazzStandards.com dates the tune 1956, but the Afro recording is from 1954, so the first recording predates that year; no source calls it the first recording in so many words.',
    },
    facts: [
      'Gillespie wrote it as an instrumental, and it first appeared on his 1954 Afro album.',
      'The melody is known for changing key centre roughly every two bars while staying singable, and it mixes bebop with Latin rhythm.',
      'Wikipedia notes that the tune really took off through other musicians’ versions, including Sonny Stitt, Wes Montgomery and Oscar Peterson.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/conalma.htm' },
      wiki('Con_Alma'),
      wiki('Afro_(album)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 302. Always ─────────────────────────────
  {
    id: 'always',
    rank: 302,
    title: 'Always',
    year: 1925,
    music: ['Irving Berlin'],
    lyrics: ['Irving Berlin'],
    origin: 'Written by Irving Berlin in 1925 as a wedding gift for his wife, Ellin Mackay; not written for the Marx Brothers’ The Cocoanuts, despite the legend.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/always.htm',
    firstRecording: {
      performer: 'Paul Ash Orchestra (Milton Watson, vocal)',
      recorded: '1926-02-09',
      certainty: 'earliest-known',
      note: 'Earliest dated issued side found (Columbia, Chicago, DAHR search snippet); Henry Burr’s Victor version is dated February 10, 1926 on a Wikipedia-derived page. A Victor trial of Berlin singing with piano (1925-12-21) appears to be an unissued test, not counted. Other 1926 sides (e.g. Brunswick, Frivolity Club Orchestra) were undated in what I read, so an earlier one cannot be ruled out.',
    },
    facts: [
      'Berlin gave the song, and the substantial royalties, to his wife Ellin Mackay as a wedding present; they married in 1926.',
      'Although legend (and Groucho Marx) tied it to the musical The Cocoanuts, Berlin never intended it for that show.',
      'Thematically it works as a sequel to Berlin’s earlier song “When I Lost You”, written after the death of his first wife.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/always.htm' },
      wiki('Always_(Irving_Berlin_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 303. I Never Knew ─────────────────────────────
  {
    id: 'i-never-knew',
    rank: 303,
    title: 'I Never Knew',
    year: 1925,
    music: ['Ted Fio Rito'],
    lyrics: ['Gus Kahn'],
    origin: 'Tin Pan Alley dance-band tune; the full title is “I Never Knew (I Could Love Anybody Like I’m Loving You)”, with a variant “I Never Knew (That Roses Grew)”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/ineverknew.htm',
    firstRecording: {
      performer: 'Radio Franks',
      recorded: '1925-11-02',
      certainty: 'earliest-known',
      note: 'Earliest dated side found: Columbia 500-D, New York, per a DAHR search snippet. A Peerless Quartet Victor take (1925-10-23) was marked for destruction; Roger Wolfe Kahn’s Victor 19845 is dated 1925-11-13; one secondary page claims Lou Gold’s orchestra cut it first in October 1925, which I could not confirm.',
    },
    facts: [
      'Ted Fio Rito wrote the music and Gus Kahn the lyric in 1925, while Fio Rito was leading bands in Detroit and Chicago.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/ineverknew.htm' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 304. I’ve Grown Accustomed to Her Face ─────────────────────────────
  {
    id: 'ive-grown-accustomed-to-her-face',
    rank: 304,
    title: 'I’ve Grown Accustomed to Her Face',
    year: 1956,
    music: ['Frederick Loewe'],
    lyrics: ['Alan Jay Lerner'],
    origin: 'Broadway musical My Fair Lady (1956); sung by Rex Harrison as Professor Henry Higgins.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/ivegrownaccustomedtoherface.htm',
    firstRecording: {
      performer: 'Shelly Manne & His Friends (André Previn, piano)',
      recorded: '1956-08-17',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found, from a MusicBrainz entry for the Contemporary album My Fair Lady, Los Angeles. The original Broadway cast recording (Rex Harrison) was probably made earlier in 1956 but no source I read dates it, so this may not be the first.',
    },
    facts: [
      'The song is Professor Higgins’s wistful realisation of how much he will miss Eliza Doolittle after she walks out.',
      'Rex Harrison performed it on stage and again in the 1964 film.',
      'Rosemary Clooney released a pop version, titled “…Your Face”, as the B-side of “I Could Have Danced All Night”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/ivegrownaccustomedtoherface.htm' },
      wiki('I%27ve_Grown_Accustomed_to_Her_Face'),
      wiki('My_Fair_Lady_(Shelly_Manne_album)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 305. The Christmas Song ─────────────────────────────
  {
    id: 'the-christmas-song',
    rank: 305,
    title: 'The Christmas Song',
    year: 1946,
    music: ['Mel Tormé', 'Robert Wells'],
    lyrics: ['Mel Tormé', 'Robert Wells'],
    origin: 'Christmas song written in July 1945 by Mel Tormé and Robert Wells (Bob Wells); popularised by the Nat King Cole Trio. Also known as “Chestnuts Roasting on an Open Fire” or “Merry Christmas to You”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/thechristmassong.htm',
    firstRecording: {
      performer: 'The King Cole Trio',
      recorded: '1946-06-14',
      certainty: 'documented',
      note: 'Wikipedia: the Nat King Cole Trio first recorded the song on June 14, 1946, at WMCA Radio Studios, New York (Cole, Oscar Moore, Johnny Miller). Cole then pushed for a second version with strings on August 19, 1946, which became the hit.',
    },
    facts: [
      'Tormé said the song came together in about forty minutes on a scorching July day in 1945, when Wells jotted wintry images in the hope of cooling off.',
      'Cole’s trio first recorded it plain in June 1946; at his urging, and over Capitol’s objections, he recorded again in August with a small string section, and that version was the hit.',
      'Cole remade it in 1953 and 1961; the 1961 stereo version is generally regarded as definitive.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/thechristmassong.htm' },
      wiki('The_Christmas_Song'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 306. King Porter Stomp ─────────────────────────────
  {
    id: 'king-porter-stomp',
    rank: 306,
    title: 'King Porter Stomp',
    year: 1910,
    music: ['Jelly Roll Morton'],
    lyrics: ['Sonny Burke', 'Sid Robin'],
    origin: 'Piano composition by Jelly Roll Morton (also “King Porter’s Stomp”), later a Fletcher Henderson / Benny Goodman big-band staple.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/kingporterstomp.htm',
    firstRecording: {
      performer: 'Jelly Roll Morton (piano solo)',
      recorded: '1923-07',
      certainty: 'documented',
      note: 'Wikipedia says Morton first recorded the tune in 1923 as a piano solo (Gennett, Richmond, Indiana). Search results mostly give July 17, 1923 (Gennett 5289), but one Wikipedia article places the session on July 18, so only the month is given.',
    },
    facts: [
      'Morton claimed he wrote it around 1906 and called it the first “stomp” in jazz; he said it was named for his friend and fellow pianist Porter King.',
      'Fletcher Henderson recorded his own arrangement several times in the 1920s and early 1930s; Benny Goodman’s 1935 recording of Henderson’s chart (with Bunny Berigan) was a hit that helped launch the swing era.',
      'JazzStandards.com notes the tune charted three times: Fletcher Henderson in 1928 (#11) and 1933 (#20), and Goodman in 1935 (#10).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/kingporterstomp.htm' },
      wiki('King_Porter_Stomp'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 307. My Shining Hour ─────────────────────────────
  {
    id: 'my-shining-hour',
    rank: 307,
    title: 'My Shining Hour',
    year: 1943,
    music: ['Harold Arlen'],
    lyrics: ['Johnny Mercer'],
    origin: 'Film The Sky’s the Limit (RKO, 1943); sung by Fred Astaire and Sally Sweetland (dubbing Joan Leslie).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/myshininghour.htm',
    firstRecording: {
      performer: 'Glen Gray and the Casa Loma Orchestra (Eugenie Baird, vocal)',
      recorded: '1943-10-01',
      certainty: 'earliest-known',
      note: 'Sweep: Decca matrix 71440-A, New York, October 1, 1943 (DAHR, from Ruppli’s Decca discography), issued on Decca 18567. This is the hit version; no earlier dated recording was found (the AFM recording ban kept most labels out of the studio until autumn 1943), and no source calls it the first.',
    },
    facts: [
      'Arlen and Mercer wrote it for the 1943 Fred Astaire film The Sky’s the Limit, and it earned an Oscar nomination for Best Song, losing to “You’ll Never Know”.',
      'Glen Gray’s Casa Loma Orchestra with Eugenie Baird took it to No. 4 in 1944.',
      'The title may echo Churchill’s “finest hour” speech.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/myshininghour.htm' },
      wiki('My_Shining_Hour'),
      { label: 'DAHR: Decca matrix 71440 (Glen Gray)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000299657' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 308. Jeepers Creepers ─────────────────────────────
  {
    id: 'jeepers-creepers',
    rank: 308,
    title: 'Jeepers Creepers',
    year: 1938,
    music: ['Harry Warren'],
    lyrics: ['Johnny Mercer'],
    origin: 'Film Going Places (1938); sung in the film by Louis Armstrong to a racehorse named Jeepers Creepers.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/jeeperscreepers.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Swing Wing',
      recorded: '1938-12-08',
      certainty: 'earliest-known',
      note: 'DAHR (Decca matrix 64793, via search snippet) dates Whiteman’s Decca 2222 to December 8, 1938, with Jack Teagarden. Louis Armstrong’s Decca studio version is 1939-01-18, and he sang the song in the film (shot 1938). No source names a first recording.',
    },
    facts: [
      'Mercer said the title came from a line spoken by Henry Fonda in an earlier film.',
      'Armstrong, who premiered the song on screen, sang it to a racehorse in Going Places; it was nominated for an Oscar and lost to “Thanks for the Memory”.',
      'Three versions were popular in 1939: Armstrong’s, Larry Clinton’s and Al Donahue’s.',
      'It is the basis of a contrafact, Tadd Dameron’s “Flossie Lou”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/jeeperscreepers.htm' },
      wiki('Jeepers_Creepers_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 309. Love Letters ─────────────────────────────
  {
    id: 'love-letters',
    rank: 309,
    title: 'Love Letters',
    year: 1945,
    music: ['Victor Young'],
    lyrics: ['Edward Heyman'],
    origin: 'Theme of the Paramount film Love Letters (1945).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/loveletters.htm',
    firstRecording: {
      performer: 'Dick Haymes (Victor Young and His Orchestra)',
      recorded: '1945-03-02',
      certainty: 'earliest-known',
      note: 'DAHR (Decca L 3743, Los Angeles; Decca 18699) dates the Haymes vocal to March 2, 1945. A commenter mentions a Dick Brown version (Guild 140, about Feb 1945) which I could not confirm. Young’s own instrumental for Decca is dated 1945-08-30.',
    },
    facts: [
      'Young wrote the melody as the central love theme for the 1945 Paramount film Love Letters, with a lyric by Edward Heyman.',
      'Dick Haymes’s vocal, arranged by Young, was recorded in March 1945 and peaked in September, reaching No. 11.',
      'Ketty Lester had a hit with it in 1962.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/loveletters.htm' },
      wiki('Love_Letters_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 310. You Took Advantage of Me ─────────────────────────────
  {
    id: 'you-took-advantage-of-me',
    rank: 310,
    title: 'You Took Advantage of Me',
    year: 1928,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Rodgers and Hart musical Present Arms (opened April 26, 1928); introduced by Joyce Barbour and Busby Berkeley; later in the 1930 film Leathernecking.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/youtookadvantageofme.htm',
    firstRecording: {
      performer: 'Paul Whiteman and His Orchestra (Bing Crosby, vocal)',
      recorded: '1928-04-25',
      certainty: 'earliest-known',
      note: 'Date from Wikipedia’s recording history only (one source); it is one day before the show opened. No source calls it the first recording; Selvin’s and other 1928 sides were undated in what I read.',
    },
    facts: [
      'The song came from Present Arms (1928), where Joyce Barbour and Busby Berkeley introduced it.',
      'Paul Whiteman’s dance-band arrangement, with Bing Crosby, was recorded the day before the show opened.',
      'It was reused in the 1930 film adaptation Leathernecking.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/youtookadvantageofme.htm' },
      wiki('You_Took_Advantage_of_Me'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 311. Secret Love ─────────────────────────────
  {
    id: 'secret-love',
    rank: 311,
    title: 'Secret Love',
    year: 1953,
    music: ['Sammy Fain'],
    lyrics: ['Paul Francis Webster'],
    origin: 'Warner Bros. film Calamity Jane (1953), sung by Doris Day; won the Academy Award for Best Song.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/secretlove.htm',
    firstRecording: {
      performer: 'Doris Day (Ray Heindorf, conductor)',
      recorded: '1953-08-05',
      certainty: 'earliest-known',
      note: 'Search results dating the soundtrack-era Columbia recording to August 5, 1953 at Warner Bros., Burbank. The single came out October 9, 1953, three weeks before the film premiere. No source calls it the first recording.',
    },
    facts: [
      'Fain and Webster wrote it for Doris Day’s Calamity Jane, and it won the 1953 Oscar for Best Song.',
      'The Columbia single appeared three weeks before the film, and the recording entered the Grammy Hall of Fame in 1999.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/secretlove.htm' },
      wiki('Secret_Love_(Doris_Day_song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 312. I Wish I Knew ─────────────────────────────
  {
    id: 'i-wish-i-knew',
    rank: 312,
    title: 'I Wish I Knew',
    year: 1945,
    music: ['Harry Warren'],
    lyrics: ['Mack Gordon'],
    origin: 'Twentieth Century-Fox film Billy Rose’s Diamond Horseshoe (1945).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/iwishiknew.htm',
    firstRecording: {
      performer: 'Dick Haymes (Victor Young Orchestra)',
      recorded: '1945-01-21',
      certainty: 'earliest-known',
      note: 'Sweep: Decca matrix L 3721, Los Angeles, January 21, 1945 (DAHR), issued on Decca 18662 with “The More I See You”. Harry James (Kitty Kallen, vocal) tried Columbia matrix HCO1200 on January 3, 1945 (take status unknown), but the issued master is take 2 from January 22, 1945 (DAHR), a day after Haymes. No source calls either the first.',
    },
    facts: [
      'Warren and Gordon wrote it for the 1945 Fox film Billy Rose’s Diamond Horseshoe, the same score that produced “The More I See You”.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/iwishiknew.htm' },
      wiki('Diamond_Horseshoe'),
      { label: 'DAHR: Decca matrix L 3721 (Dick Haymes)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270144' },
      { label: 'DAHR: Columbia matrix HCO1200 (Harry James)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000617733' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 313. Well You Needn’t ─────────────────────────────
  {
    id: 'well-you-neednt',
    rank: 313,
    title: 'Well You Needn’t',
    year: 1944,
    music: ['Thelonious Monk'],
    lyrics: ['Mike Ferro'],
    origin: 'Thelonious Monk composition (also “Well, You Needn’t”), written in 1944.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/wellyouneednt.htm',
    firstRecording: {
      performer: 'Thelonious Monk Trio',
      recorded: '1947-10-24',
      certainty: 'earliest-known',
      note: 'A Blue Note trio session with Gene Ramey and Art Blakey, per a search result citing a Blue Note history page; Monk’s first-ever recording was with Coleman Hawkins in 1944, but not this tune as far as I found. No source says it was the first.',
    },
    facts: [
      'Monk wrote it in 1944; it rests on only two chords a half step apart in the A sections, yet stays lively at a brisk tempo.',
      'It follows an AABA form in F, with a bridge built on the dominant.',
      'Riverside’s Monk’s Music (1957) is one of the best-known versions.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/wellyouneednt.htm' },
      wiki('List_of_compositions_by_Thelonious_Monk'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 314. Soft Winds ─────────────────────────────
  {
    id: 'soft-winds',
    rank: 314,
    title: 'Soft Winds',
    year: 1940,
    music: ['Benny Goodman'],
    lyrics: ['Fred Royal'],
    origin: 'Small-group swing tune credited to Benny Goodman (some sources also credit Fletcher Henderson); lyrics credited to Fred Royal by JazzStandards.com, to Roy Alfred by Wikipedia.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/softwinds.htm',
    firstRecording: {
      performer: 'Benny Goodman Sextet (Charlie Christian)',
      recorded: '1939-11-22',
      certainty: 'earliest-known',
      note: 'Search results cite a discography dating the first studio recording to November 22, 1939 (Columbia 35320). Wikipedia calls the tune a 1940 standard, which seems to reflect publication or UK reissue. No source calls it the first recording.',
    },
    facts: [
      'Wikipedia dates the tune to 1940, but the Benny Goodman Sextet seems to have recorded it in 1939 for Columbia.',
      'Charlie Parker played it regularly in the 1940s.',
      'Dorothy Ashby named a 1961 album after it, and Oscar Peterson played it often in the 1970s and 80s.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/softwinds.htm' },
      wiki('Soft_Winds'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 315. This Is Always ─────────────────────────────
  {
    id: 'this-is-always',
    rank: 315,
    title: 'This Is Always',
    year: 1946,
    music: ['Harry Warren'],
    lyrics: ['Mack Gordon'],
    origin: 'Written for the Fox film Three Little Girls in Blue (1946), though it was cut from the final film.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/thisisalways.htm',
    firstRecording: {
      performer: 'Bobby Byrne and His Orchestra',
      recorded: '1946-05',
      certainty: 'earliest-known',
      note: 'Changed in review to earliest-known because sources conflict. Wikipedia: the song was first recorded in May 1946 by Bobby Byrne and His Orchestra, and first released in June by George Paxton. (A different Wikipedia passage and a web page credit Dick Haymes / Jo Stafford, so sources conflict; the exact day was not confirmed.)',
    },
    facts: [
      'The song was nominated for an Oscar, but the nomination was revoked because it had been cut from the final film.',
      'Despite that, many recordings made it hugely popular, ranking 14th among radio plays in November 1946.',
      'Charlie Parker recorded it with Earl Coleman in 1947.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/thisisalways.htm' },
      wiki('This_Is_Always_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 316. Good Morning Heartache ─────────────────────────────
  {
    id: 'good-morning-heartache',
    rank: 316,
    title: 'Good Morning Heartache',
    year: 1945,
    music: ['Irene Higginbotham', 'Ervin Drake', 'Dan Fisher'],
    lyrics: ['Ervin Drake', 'Dan Fisher', 'Irene Higginbotham'],
    origin: 'Torch song recorded by Billie Holiday for Decca in 1946; JazzStandards.com lists the writers as Ervin Drake, Dan Fisher and Irene Higginbotham.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/goodmorningheartache.htm',
    firstRecording: {
      performer: 'Billie Holiday (Bill Stegmeyer and His Orchestra)',
      recorded: '1946-01-22',
      certainty: 'earliest-known',
      note: 'Wikipedia and other sources date Holiday’s Decca recording to January 22, 1946, New York. None says it was the first recording of the song.',
    },
    facts: [
      'Higginbotham, a young pianist, brought the melody to lyricist Ervin Drake; Dan Fisher, a publisher, also got a credit.',
      'Holiday’s Decca recording, with strings, came in January 1946, with Higginbotham’s “No Good Man” on the other side.',
      'Diana Ross sang it in the 1972 Holiday biopic Lady Sings the Blues.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/goodmorningheartache.htm' },
      wiki('Good_Morning_Heartache'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 317. Until the Real Thing Comes Along ─────────────────────────────
  {
    id: 'until-the-real-thing-comes-along',
    rank: 317,
    title: 'Until the Real Thing Comes Along',
    year: 1936,
    music: ['Mann Holiner', 'Alberta Nichols', 'Saul Chaplin'],
    lyrics: ['Sammy Cahn'],
    origin: 'Swing-era pop song; the 1936 Andy Kirk Decca record credited Sammy Cahn, Saul Chaplin and L. E. Freeman.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/untiltherealthingcomesalong.htm',
    firstRecording: {
      performer: 'Andy Kirk and His Twelve Clouds of Joy (Pha Terrell, vocal)',
      recorded: '1936-04-02',
      certainty: 'earliest-known',
      note: 'Decca ledger via DAHR search results: matrix 60972 on April 2, 1936 (Decca 809). An earlier matrix, 60887, is dated March 11, 1936; I did not confirm whether it was issued or is the same title. Some sources say the tune dates from a 1931 revue number, so earlier recordings may exist.',
    },
    facts: [
      'Andy Kirk’s 1936 Decca record, sung by Pha Terrell, was a major hit.',
      'The lyrics on that record were credited to Cahn and Chaplin; one source suggests earlier lyrics were cleaned up.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/untiltherealthingcomesalong.htm' },
      wiki('Until_the_Real_Thing_Comes_Along'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 318. The More I See You ─────────────────────────────
  {
    id: 'the-more-i-see-you',
    rank: 318,
    title: 'The More I See You',
    year: 1945,
    music: ['Harry Warren'],
    lyrics: ['Mack Gordon'],
    origin: 'Twentieth Century-Fox film Billy Rose’s Diamond Horseshoe (1945); introduced by Dick Haymes.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/themoreiseeyou.htm',
    firstRecording: {
      performer: 'Harry James and His Orchestra (Buddy Di Vito, vocal)',
      recorded: '1945-01',
      certainty: 'earliest-known',
      note: 'Sweep: allsolos.com dates Harry James’s Columbia recording to January 3, 1945. Only the month is kept: no discography page for this side was found, and the same January 3 session’s “I Wish I Knew” was issued from a January 22 remake (DAHR), so the issued take of this side may also be later. Dick Haymes’s Decca matrix L 3720 is firmly dated January 21, 1945 (DAHR). No source calls either the first recording.',
    },
    facts: [
      'Dick Haymes introduced it in the 1945 film Diamond Horseshoe, where it also serves as overture and incidental music.',
      'Chris Montez had the best-known pop hit in 1966 (No. 16 US, No. 3 UK).',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/themoreiseeyou.htm' },
      wiki('The_More_I_See_You'),
      { label: 'allsolos: The More I See You', url: 'https://www.allsolos.com/tune/124/the-more-i-see-you' },
      { label: 'DAHR: Decca matrix L 3720 (Dick Haymes)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000270143' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 319. I’m a Fool to Want You ─────────────────────────────
  {
    id: 'im-a-fool-to-want-you',
    rank: 319,
    title: 'I’m a Fool to Want You',
    year: 1951,
    music: ['Joel Herron', 'Frank Sinatra', 'Jack Wolf'],
    lyrics: ['Joel Herron', 'Frank Sinatra', 'Jack Wolf'],
    origin: 'Ballad co-written by Frank Sinatra, Jack Wolf and Joel Herron; released by Sinatra on Columbia in 1951.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/imafooltowantyou.htm',
    firstRecording: {
      performer: 'Frank Sinatra (Axel Stordahl, arranger; Ray Charles Singers)',
      recorded: '1951-03-27',
      certainty: 'documented',
      note: 'Wikipedia’s “Original recording” section: Sinatra first recorded it with the Ray Charles Singers on March 27, 1951 in New York (Columbia 39425).',
    },
    facts: [
      'Sinatra recorded it in one take, according to a story told by someone present.',
      'Listeners often link it to his stormy relationship with Ava Gardner, though they did not marry until November 1951.',
      'He re-recorded it in 1957 for Where Are You?, his first stereo album.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/imafooltowantyou.htm' },
      wiki('I%27m_a_Fool_to_Want_You'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 320. Strike Up the Band ─────────────────────────────
  {
    id: 'strike-up-the-band',
    rank: 320,
    title: 'Strike Up the Band',
    year: 1929,
    music: ['George Gershwin'],
    lyrics: ['Ira Gershwin'],
    origin: 'Gershwin musical Strike Up the Band (1927; revised version 1930), a satire on war.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-3/strikeuptheband.htm',
    firstRecording: {
      performer: 'Frank Crumit',
      recorded: '1927-10-25',
      certainty: 'earliest-known',
      note: 'From a SecondHandSongs listing in a search snippet (site not fetched; unconfirmed, though the date matches Crumit’s “’S Wonderful” session in batch 91–100). The same page lists a Gertrude Lawrence date of 1926-10-29, which cannot be right for a 1927 show. Red Nichols’s Brunswick version is dated 1930-01-17 (Wikipedia). JazzStandards.com dates the tune 1929 (revised version), but the original 1927 show predates it, so a 1927 recording is plausible.',
    },
    facts: [
      'It comes from a satirical Gershwin show about war and militaristic music, which was not a success in 1927 but whose title song became widely known.',
      'In 1936 the Gershwins gave a revised version, “Strike Up the Band for UCLA”, to UCLA as a rally song.',
      'Its instrumental form, the “March from Strike Up the Band”, is also well known.',
    ],
    sources: [
      { label: 'JazzStandards.com', url: 'https://www.jazzstandards.com/compositions-3/strikeuptheband.htm' },
      wiki('Strike_Up_the_Band_(song)'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

];
