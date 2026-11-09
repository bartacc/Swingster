// Swingster catalog, tunes #281–#290 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page, plus Wikipedia where cited.
// - Recording dates are ORIGINAL session dates, never reissue dates. None of these ten tunes has a
//   ClassicJazzStandards.com page, so dates come from the UCSB Discography of American Historical Recordings
//   (DAHR) and Wikipedia song/album articles.
// - Spotify matching has not been done (no Spotify calls were made for this batch), so every song's
//   recordings list is empty. The researched candidate versions, with session dates, sources, likely Spotify
//   albums and expected track lengths, are listed under "Pending Spotify match" in
//   research/first-recordings-281-290.md.

import type { Song } from '../catalog.ts';
import { wiki } from './helpers.ts';

const JSU = 'https://www.jazzstandards.com/compositions-2/';
const jsSrc = (page: string) => ({ label: 'JazzStandards.com', url: `${JSU}${page}.htm` });
const dahr = (id: string, label: string) => ({
  label: `UCSB DAHR: ${label}`,
  url: `https://adp.library.ucsb.edu/index.php/matrix/refer/${id}`,
});

export const songs: Song[] = [
  // ───────────────────────────── 281. Sunday ─────────────────────────────
  {
    id: 'sunday',
    rank: 281,
    title: 'Sunday',
    year: 1926,
    music: ['Chester Conn', 'Jule Styne', 'Bennie Krueger'],
    lyrics: ['Ned Miller'],
    origin: 'Tin Pan Alley popular song of 1926, a parlor-song favourite promoted by Al Jolson; later the theme of the Phil Harris–Alice Faye radio show.',
    jazzStandardsUrl: `${JSU}sunday.htm`,
    firstRecording: {
      performer: 'Ben Pollack’s Californians',
      recorded: '1926-09-14',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: a Victor session at the Webster Hotel, Chicago (matrix BVE-36238), per UCSB DAHR. No source says it was the first, and the DAHR also lists approximate-date sides from around October 1926 (Sam Lanin). Writer credits vary between sources.',
    },
    facts: [
      'Four writers share the credit: two Feist Records office managers (Ned Miller in Chicago, Chester Cohn or Conn in New York), a Chicago saxophonist-bandleader (Benny Krueger) and a teenage Jules Stein, who later became the Broadway composer Jule Styne.',
      'It became a classic “parlor song” for family singalongs around the piano, and Al Jolson liked it enough to help push it.',
      'Three versions charted in 1927: Cliff Edwards (the “Ukulele Ike” of the day) reached No. 3, while Gene Austin and the Keller Sisters and Lynch with the Jean Goldkette orchestra each reached No. 11.',
      'The Goldkette band behind the Keller Sisters and Lynch included Bix Beiderbecke, Joe Venuti, Frank Trumbauer and Eddie Lang.',
      'The lyric counts off a week of misery, blue on Monday, sighing on Tuesday, crying on Wednesday, all for the one day the singer sees a loved one.',
    ],
    sources: [
      jsSrc('sunday'),
      wiki('Sunday_(Chester_Conn_song)'),
      dahr('800010483', 'Victor matrix BVE-36238, Sunday / Ben Pollack’s Californians'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 282. When the Saints Go Marching In ─────────────────────────────
  {
    id: 'when-the-saints-go-marching-in',
    rank: 282,
    title: 'When the Saints Go Marching In',
    year: 1896,
    music: ['Traditional'],
    lyrics: [],
    origin: 'Traditional gospel spiritual from the early 1900s, played by New Orleans brass bands at jazz funerals; often confused with a different 1896 hymn by James M. Black and Katherine Purvis.',
    jazzStandardsUrl: `${JSU}whenthesaintsgomarchingin.htm`,
    firstRecording: {
      performer: 'Paramount Jubilee Singers (as “When All the Saints Come Marching In”)',
      recorded: '1923-11',
      certainty: 'earliest-known',
      note: 'Wikipedia gives mid-November 1923 (Paramount 12073) as the earliest known recording, filed under a slightly different title. No source says explicitly that it was the first ever. Louis Armstrong’s Decca record of 13 May 1938 is the one that made it a jazz standard.',
    },
    facts: [
      'The tune is a folk spiritual of uncertain authorship; the 1896 song often credited to James M. Black and Katherine Purvis is a different piece with a similar title.',
      'Louis Armstrong grew up hearing it from New Orleans funeral bands (solemn on the way to the cemetery, joyful on the way back); his lively 1938 Decca record, with Armstrong playing preacher, turned it into a jazz standard and reached No. 10 in 1939.',
      'It is so overplayed that bands reportedly charged extra for it; a sign at Preservation Hall priced ordinary requests at $1 and “The Saints” at $5.',
      'The New Orleans Saints football team, awarded its franchise on All Saints Day 1966, was named in part for the song, which is played at every home game.',
      'The Weavers (with Leo Diamond’s orchestra) and the Percy Faith orchestra both charted with it in 1951.',
    ],
    sources: [
      jsSrc('whenthesaintsgomarchingin'),
      wiki('When_the_Saints_Go_Marching_In'),
      { label: 'Dippermouth blog: 75 Years of “When the Saints Go Marching In”', url: 'https://dippermouth.blogspot.com/2013/05/75-years-of-when-saints-go-marching-in.html' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 283. A Time for Love ─────────────────────────────
  {
    id: 'a-time-for-love',
    rank: 283,
    title: 'A Time for Love',
    year: 1966,
    music: ['Johnny Mandel'],
    lyrics: ['Paul Francis Webster'],
    origin: 'Film An American Dream (1966), based on Norman Mailer’s novel; nominated for the Best Song Oscar.',
    jazzStandardsUrl: `${JSU}atimeforlove.htm`,
    firstRecording: {
      performer: 'Tony Bennett (arranged and conducted by Johnny Mandel)',
      recorded: '1966',
      certainty: 'earliest-known',
      note: 'Bennett’s Columbia single and album A Time for Love (1966) are the earliest dated recording I found; the exact session date was not found. No source says it was the first.',
    },
    facts: [
      'Johnny Mandel and Paul Francis Webster had just won an Oscar for “The Shadow of Your Smile” (1965) when this song, from the film An American Dream, earned them another Best Song nomination.',
      'It lost the Oscar but won a Golden Laurel Award in 1967, even though the film was panned by critics.',
      'The song never charted, yet it was taken up by jazz players: Tony Bennett, Bill Watrous and Renee Rosnes each named an album after it.',
      'Shirley Horn recorded it on her 1991 album Here’s to Life with Mandel himself directing the arrangement.',
    ],
    sources: [jsSrc('atimeforlove'), wiki('A_Time_for_Love_(Tony_Bennett_album)')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 284. There's a Small Hotel ─────────────────────────────
  {
    id: 'theres-a-small-hotel',
    rank: 284,
    title: 'There’s a Small Hotel',
    year: 1936,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Written for Billy Rose’s Jumbo but dropped; introduced in the Broadway musical On Your Toes (1936) by Doris Carson and Ray Bolger.',
    jazzStandardsUrl: `${JSU}theresasmallhotel.htm`,
    firstRecording: {
      performer: 'Hal Kemp and His Orchestra (Skinnay Ennis, vocal)',
      recorded: '1936',
      certainty: 'earliest-known',
      note: 'Wikipedia lists Hal Kemp’s Brunswick 7634 (1936) as the earliest recording; I could not find its session date. Benny Goodman with Helen Ward recorded it on 1936-06-16 (DAHR), which may be close in time. No source calls either the first.',
    },
    facts: [
      'Rodgers and Hart wrote it for Jumbo, cut it, and reused it in On Your Toes, which ran 315 performances and was the first Broadway show to build a ballet (“Slaughter on Tenth Avenue”) into its story.',
      'The Hal Kemp orchestra with Skinnay Ennis took it to No. 1 for two weeks and kept it on the charts for 15 weeks; Paul Whiteman’s version peaked at No. 19.',
      'Hart’s lyric imagines an idealised country inn with a wishing well and bridal suite; Wikipedia notes the Stockton Inn in New Jersey is often cited as its inspiration.',
      'Claude Thornhill’s orchestra recorded an admired Gil Evans arrangement featuring a vocal group, though it did not chart.',
      'Frank Sinatra sang it in the film version of Pal Joey, and Betty Garrett sang it in the Rodgers and Hart biopic Words and Music.',
    ],
    sources: [
      jsSrc('theresasmallhotel'),
      wiki('There%27s_a_Small_Hotel'),
      dahr('200023924', 'Victor matrix BS-102066, There’s a small hotel / Benny Goodman Orchestra; Helen Ward'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 285. I Know That You Know ─────────────────────────────
  {
    id: 'i-know-that-you-know',
    rank: 285,
    title: 'I Know That You Know',
    year: 1926,
    music: ['Vincent Youmans'],
    lyrics: ['Anne Caldwell'],
    origin: 'Broadway musical Oh, Please! (1926), introduced by Beatrice Lillie.',
    jazzStandardsUrl: `${JSU}iknowthatyouknow.htm`,
    firstRecording: {
      performer: 'The Revelers',
      recorded: '1926-12-08',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: Victor matrix BVE-37113 per UCSB DAHR (issued on Victor 20380). No source says it was the first; Nat Shilkret’s No. 5 hit followed on 1927-01-12.',
    },
    facts: [
      'The show Oh, Please! lasted only 75 performances, but the song climbed to No. 5 in 1927 in a Nat Shilkret and Victor Orchestra recording.',
      'Benny Goodman’s orchestra revived it in 1936 and took it to No. 14.',
      'Songwriting commentators single out Youmans’s habit of repeating a note and of using a narrow melodic range; the tune spans little more than an octave.',
      'It is mostly played rather than sung because of its wide leaps; Nat King Cole sang it on his 1956 After Midnight sessions, trading licks with violinist Stuff Smith.',
      'Doris Day sang it in Tea for Two (1950), and Woody Allen used Gene Krupa’s version in Crimes and Misdemeanors (1989).',
    ],
    sources: [
      jsSrc('iknowthatyouknow'),
      dahr('800011366', 'Victor matrix BVE-37113, I know, that you know / The Revelers'),
      dahr('800011796', 'Victor matrix BVE-37539, I know, that you know / Victor Orchestra'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 286. I Hadn't Anyone Till You ─────────────────────────────
  {
    id: 'i-hadnt-anyone-till-you',
    rank: 286,
    title: 'I Hadn’t Anyone Till You',
    year: 1938,
    music: ['Ray Noble'],
    lyrics: ['Ray Noble'],
    origin: 'Popular song written by English bandleader Ray Noble in 1938.',
    jazzStandardsUrl: `${JSU}ihadntanyonetillyou.htm`,
    firstRecording: {
      performer: 'Ray Noble and His Orchestra (Tony Martin, vocal)',
      recorded: '1938',
      certainty: 'earliest-known',
      note: 'Noble’s record was the No. 4 hit of 1938. One CD track listing (not a primary source) dates it to Los Angeles, 3 February 1938; I could not confirm that, so only the year is given. Connee Boswell recorded it 1938-06-15 and Tommy Dorsey on 1938-04-27, both later if the February date is right. No source calls any of them the first.',
    },
    facts: [
      'Ray Noble also wrote “The Very Thought of You”, “The Touch of Your Lips” and “Cherokee”; Alec Wilder judged this his best song.',
      'Wilder described it as a smooth, slightly rhythmic ballad, with a bridge that slips briefly from F major into A major for a touch of colour.',
      'Noble’s own version with Tony Martin reached No. 4, and Tommy Dorsey’s record (with Jack Leonard) reached No. 10, both in 1938.',
      'Ella Fitzgerald recorded it in 1949 and 1960, Billie Holiday cut an intimate version with pianist Jimmy Rowles in 1955, and Frank Sinatra sang a Don Costa arrangement in 1961.',
    ],
    sources: [
      jsSrc('ihadntanyonetillyou'),
      wiki('I_Hadn%27t_Anyone_Till_You'),
      dahr('200032223', 'Victor matrix BS-022921, I hadn’t anyone ’til you / Tommy Dorsey Orchestra'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 287. Milestones ─────────────────────────────
  {
    id: 'milestones',
    rank: 287,
    title: 'Milestones',
    year: 1958,
    music: ['Miles Davis'],
    lyrics: [],
    origin: 'Title track of Miles Davis’s 1958 Columbia album; an early modal-jazz composition. (Not the same tune as John Lewis’s 1947 bebop line also called “Milestones”.)',
    jazzStandardsUrl: `${JSU}milestones.htm`,
    firstRecording: {
      performer: 'Miles Davis (sextet with John Coltrane and Cannonball Adderley)',
      recorded: '1958-02-04',
      certainty: 'earliest-known',
      note: 'Wikipedia’s album article dates the Milestones sessions to 1958-02-04 and 1958-03-04 and its track split places the title track (first issued as “Miles”) on February 4. No source says explicitly that this was the first recording, but it is Davis’s own composition and the title track of the album. JazzStandards.com’s text says April 1957, which conflicts with the album article.',
    },
    facts: [
      'The title belongs to two tunes: John Lewis wrote a bebop “Milestones” for Davis’s first session as leader in 1947, and Davis’s own, quite different, 1958 composition.',
      'Davis called the 1958 album the first on which he really wrote in modal form, building improvisation on scales rather than chord changes; critic Alyn Shipton says it was not the first modal record but had a big influence, paving the way for Kind of Blue.',
      'Davis revived the tune in the early 1960s because drummer Tony Williams inspired him to; the 1963 Antibes recording on Miles Davis in Europe has a very fast “Milestones”.',
      'Vocalist Mark Murphy recorded it with a Jim Britt lyric on his 1961 album Rah.',
    ],
    sources: [
      jsSrc('milestones'),
      wiki('Milestones_(Miles_Davis_album)'),
      wiki('Miles_in_Berlin'),
      wiki('Miles_Davis_in_Europe'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 288. China Boy ─────────────────────────────
  {
    id: 'china-boy',
    rank: 288,
    title: 'China Boy',
    year: 1922,
    music: ['Phil Boutelje', 'Richard A. Winfree'],
    lyrics: ['Phil Boutelje', 'Richard A. Winfree'],
    origin: 'Fox trot written in 1922 by Dick Winfree and Phil Boutelje; introduced in vaudeville by Henry E. Murtagh.',
    jazzStandardsUrl: `${JSU}chinaboy.htm`,
    firstRecording: {
      performer: 'McKenzie and Condon’s Chicagoans',
      recorded: '1927-12-08',
      certainty: 'earliest-known',
      note: 'Earliest dated recording I found: OKeh matrix W82031, Chicago, per UCSB DAHR (issued on OKeh 41011). I did not search exhaustively for 1922–1927 recordings, and the vaudeville introduction does not count as a recording. No source says it was the first.',
    },
    facts: [
      'Dick Winfree played in Art Hickman’s West Coast dance band; Phil Boutelje arranged for Paul Whiteman and later became a film studio music director.',
      'It became a Dixieland favourite, and the December 1927 session by Eddie Condon’s Chicago crowd (with Jimmy McPartland, Bud Freeman, Joe Sullivan and Gene Krupa) made it a Chicago-style standard.',
      'Paul Whiteman’s 1929 record, arranged by Lennie Hayton with a Bix Beiderbecke solo, popularised it and reached No. 13.',
      'It faded, then returned when the Benny Goodman Trio recorded it in 1936 (No. 9) and Goodman’s big band played it at the 1938 Carnegie Hall concert.',
      'Although it bounces, the lyric is a lullaby telling the “China boy” to go to sleep.',
    ],
    sources: [
      jsSrc('chinaboy'),
      wiki('China_Boy'),
      dahr('2000208690', 'OKeh matrix W82031, China boy / McKenzie and Condon’s Chicagoans'),
      dahr('2000037970', 'Columbia matrix W148409, China boy / Paul Whiteman Orchestra'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 289. Falling in Love with Love ─────────────────────────────
  {
    id: 'falling-in-love-with-love',
    rank: 289,
    title: 'Falling in Love with Love',
    year: 1938,
    music: ['Richard Rodgers'],
    lyrics: ['Lorenz Hart'],
    origin: 'Broadway musical The Boys from Syracuse (opened November 23, 1938), introduced by Muriel Angelus; also in the 1940 film, sung by Allan Jones.',
    jazzStandardsUrl: `${JSU}fallinginlovewithlove.htm`,
    firstRecording: {
      performer: 'Frances Langford (Harry Sosnik and His Orchestra)',
      recorded: '1938-12-13',
      certainty: 'earliest-known',
      note: 'Earliest dated recording I found: Decca matrix DLA 1655, Los Angeles, per UCSB DAHR, a few weeks after the show opened. It was part of a Decca souvenir album for the show. No source says it was the first; a cast recording may exist that I did not find.',
    },
    facts: [
      'The Boys from Syracuse was the first American musical based on Shakespeare (The Comedy of Errors), and was Richard Rodgers’s idea.',
      'Muriel Angelus sang it while weaving at a loom, and Rodgers set the verse to a repeating, spinning-wheel-like pattern.',
      'Frances Langford’s Decca record with Harry Sosnik’s orchestra charted in 1939 at No. 18.',
      'It is one of the most lyrical waltzes in the American songbook; Hart’s lyric has the singer scolding herself for believing in make-believe love.',
      'Helen Merrill recorded it with Clifford Brown, and Brown also played it on a Swedish all-star session arranged by Quincy Jones.',
    ],
    sources: [
      jsSrc('fallinginlovewithlove'),
      wiki('Falling_in_Love_with_Love'),
      dahr('2000268078', 'Decca matrix DLA 1655, Falling in love with love / Frances Langford'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 290. I Concentrate on You ─────────────────────────────
  {
    id: 'i-concentrate-on-you',
    rank: 290,
    title: 'I Concentrate on You',
    year: 1939,
    music: ['Cole Porter'],
    lyrics: ['Cole Porter'],
    origin: 'Film Broadway Melody of 1940, introduced by Douglas McPhail and used as a Fred Astaire–Eleanor Powell dance number.',
    jazzStandardsUrl: `${JSU}iconcentrateonyou.htm`,
    firstRecording: {
      performer: 'Tommy Dorsey and His Orchestra (Anita Boyer, vocal)',
      recorded: '1939-12-28',
      certainty: 'earliest-known',
      note: 'Earliest dated recording found: Victor matrix BS-044527, per UCSB DAHR (one secondary source says 29 December; the DAHR date is used). Recorded before the film’s 1940 release. No source states explicitly that it was the first.',
    },
    facts: [
      'In the film, Eleanor Powell danced to it on a darkened stage while a masked harlequin sang; Astaire joined her partway through, but he did not sing it on screen.',
      'It charted twice in 1940: Tommy Dorsey with Anita Boyer (No. 20) and Eddy Duchin with Stanley Worth (No. 25).',
      'Porter’s lyric is admired for its intricate internal rhyme and vowel play, and its melody uses chromatic steps with very few different notes.',
      'Astaire recorded it for Norman Granz in 1952 with a jazz group including Charlie Shavers, and Frank Sinatra later cut it with Antonio Carlos Jobim.',
    ],
    sources: [
      jsSrc('iconcentrateonyou'),
      wiki('I_Concentrate_on_You'),
      dahr('200041091', 'Victor matrix BS-044527, I concentrate on you / Anita Boyer; Tommy Dorsey Orchestra'),
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
