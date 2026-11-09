// Swingster catalog, tunes #191–#200 of https://www.jazzstandards.com/compositions/index.htm
//
// How this data was put together:
// - Song background ("facts") is paraphrased from each tune's JazzStandards.com page.
// - Recording dates are ORIGINAL session dates, never reissue dates. They come mainly from the dated
//   recording lists on ClassicJazzStandards.com (CJS), cross-checked against Wikipedia song/album articles
//   and the UCSB Discography of American Historical Recordings (DAHR). CJS has no page for seven of these
//   ten tunes, so DAHR and Wikipedia carry more of the weight here.
// - Spotify access is banned for this account, so no track has been matched yet and every song's
//   recordings list is empty. The researched candidate versions, with session dates, sources, likely
//   Spotify albums and expected track lengths, are listed under "Pending Spotify match" in
//   research/first-recordings-191-200.md.

import type { Song } from '../catalog.ts';
import { cjs, wiki } from './helpers.ts';

const JSC = (slug: string) => ({ label: 'JazzStandards.com', url: `https://www.jazzstandards.com/compositions-1/${slug}.htm` });

export const songs: Song[] = [
  // ───────────────────────────── 191. I Only Have Eyes for You ─────────────────────────────
  {
    id: 'i-only-have-eyes-for-you',
    rank: 191,
    title: 'I Only Have Eyes for You',
    year: 1934,
    music: ['Harry Warren'],
    lyrics: ['Al Dubin'],
    origin: 'Warner Bros. film musical Dames (released September 1934); introduced by Dick Powell, singing to Ruby Keeler.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/ionlyhaveeyesforyou.htm',
    firstRecording: {
      performer: 'Totem Lodge Orchestra',
      recorded: '1934-06-01',
      certainty: 'earliest-known',
      note: 'Victor matrix BS-82579, dated June 1, 1934 in DAHR, three months before Dames reached cinemas. CJS’s earliest entry is Eddy Duchin’s hit (June 15, 1934), followed by Ben Selvin’s (June 28, 1934). No source calls any of them the first recording.',
    },
    facts: [
      'In Dames the song is heard twice: Powell first sings it to Keeler on the Staten Island ferry, then imagines her face everywhere on a subway ride, leading into a Busby Berkeley dream number in which every dancer wears a Ruby Keeler mask.',
      'Like most Warren–Dubin film songs it was written as a showpiece production number and has little to do with the plot.',
      'It charted three times in 1934, for Ben Selvin, Eddy Duchin and Jane Froman; the Flamingos made it a doo-wop hit in 1959, and Art Garfunkel took it to No. 1 in Britain in 1975.',
      'Coleman Hawkins, then living in Europe, recorded it with the Dutch dance band the Ramblers in 1935, and again in 1944 with Roy Eldridge and Teddy Wilson.',
      'JazzStandards.com’s musicologist urges players to go back to Warren’s original harmony, whose rising chromatic line in the A section is often flattened into a repetitive two-chord vamp.',
    ],
    sources: [
      JSC('ionlyhaveeyesforyou'),
      cjs('i-only-have-eyes-for-you'),
      wiki('I_Only_Have_Eyes_for_You'),
      { label: 'UCSB DAHR: Victor matrix BS-82579 (Totem Lodge Orchestra)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200016652' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 192. She's Funny That Way ─────────────────────────────
  {
    id: 'shes-funny-that-way',
    rank: 192,
    title: 'She’s Funny That Way',
    year: 1928,
    music: ['Charles N. Daniels (Neil Moret)'],
    lyrics: ['Richard A. Whiting'],
    origin: 'Tin Pan Alley song, also known as “I Got a Woman Crazy for Me” and, when sung by women, “He’s Funny That Way”; introduced on record by crooner Gene Austin.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/shesfunnythatway.htm',
    firstRecording: {
      performer: 'Gene Austin (Nathaniel Shilkret, orchestra)',
      recorded: '1928-11-07',
      certainty: 'earliest-known',
      note: 'Victor 21779 (matrix BVE-48135), released around the turn of 1929. JazzStandards.com says Austin introduced the song; DAHR gives the session date. The Dorsey Brothers followed on November 21, 1928 (OKeh). Wikipedia’s claim that the song was written for a 1929 MGM short does not fit these 1928 sessions.',
    },
    facts: [
      'Composer Charles Daniels usually wrote as Neil Moret; this is the only time Richard Whiting, normally a composer, wrote lyrics to another songwriter’s music.',
      'Whiting’s daughter Margaret said a line about her following him “West” was really a plea to his wife, whom he wanted to persuade to move from Detroit to Hollywood. It worked: the family moved to California in 1929.',
      'Gene Austin’s record reached No. 3 in 1929 and Ted Lewis’s No. 15.',
      'The tune is closely tied to Billie Holiday and Lester Young: their 1937 “He’s Funny That Way” is the classic version, and both later recorded slower readings of it.',
      'In the Dorsey Brothers’ 1928 record, Tommy Dorsey opens on trumpet rather than his usual trombone.',
    ],
    sources: [
      JSC('shesfunnythatway'),
      wiki('She%27s_Funny_That_Way'),
      { label: 'UCSB DAHR: Victor matrix BVE-48135 (Gene Austin)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/800021937' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 193. Sweet Sue, Just You ─────────────────────────────
  {
    id: 'sweet-sue-just-you',
    rank: 193,
    title: 'Sweet Sue, Just You',
    year: 1928,
    music: ['Victor Young'],
    lyrics: ['Will J. Harris'],
    origin: 'Popular song by two writers then working in Chicago, not tied to a show or film; the sheet music cover pictured silent-film actress Sue Carol.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/sweetsuejustyou.htm',
    firstRecording: {
      performer: 'Charlie Straight and His Orchestra (Frank Sylvano, vocal)',
      recorded: '1928-03-17',
      certainty: 'earliest-known',
      note: 'Brunswick 3900. CJS calls it the earliest recording its author knows of, and JazzStandards.com says the Chicago band “may have been the first”; neither states it outright. Earl Burtnett (March 30, 1928) and Ben Pollack (April 26, 1928) had the hit records.',
    },
    facts: [
      'Because the song came from no show or film, nobody is sure who premiered it; Earl Burtnett’s Los Angeles band had the first hit with it, in June 1928.',
      'Victor Young was playing in Ted Fio Rito’s Chicago orchestra and arranging for other local bands when it was published, and probably arranged Ben Pollack’s April 1928 recording.',
      'The repeated two-quarters-and-a-half-note figure on a single pitch was a common early-jazz motif, much used by Louis Armstrong.',
      'Paul Whiteman’s 1928 record is mostly syrupy, but Bix Beiderbecke plays a chorus into a derby hat, an unusual muted sound for him.',
      'Sue Carol, the actress on the cover, later married Alan Ladd and became his manager.',
    ],
    sources: [JSC('sweetsuejustyou'), cjs('sweet-sue-just-you'), wiki('Sweet_Sue,_Just_You')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 194. Donna Lee ─────────────────────────────
  {
    id: 'donna-lee',
    rank: 194,
    title: 'Donna Lee',
    year: 1947,
    music: ['Miles Davis'],
    lyrics: [],
    origin: 'Bebop contrafact on the chord changes of “(Back Home Again in) Indiana”; long credited to Charlie Parker.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/donnalee.htm',
    firstRecording: {
      performer: 'Charlie Parker All Stars (Miles Davis, Bud Powell, Tommy Potter, Max Roach)',
      recorded: '1947-05-08',
      certainty: 'documented',
      note: 'Savoy, New York. JazzStandards.com says the tune was first recorded in May 1947 by Parker’s group; Wikipedia gives May 8, 1947, with the master from take 4.',
    },
    facts: [
      'Though issued and copyrighted under Charlie Parker’s name, the tune was written by Miles Davis; it came to light when Parker sent Gil Evans to Davis for permission to arrange it.',
      'Parker’s record contracts usually gave the label rights to every original he recorded, so a sideman’s tune could easily end up credited to the leader.',
      'It is probably named after Donna Lee Russell, daughter of bassist Curly Russell.',
      'Gil Evans’s 1947 big-band arrangement for Claude Thornhill helped give Davis the idea for the Birth of the Cool nonet.',
      'Jaco Pastorius opened his 1976 debut album with it on fretless electric bass, accompanied only by Don Alias on congas; Pat Metheny praised its horn-like phrasing.',
    ],
    sources: [JSC('donnalee'), wiki('Donna_Lee')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 195. I'm in the Mood for Love ─────────────────────────────
  {
    id: 'im-in-the-mood-for-love',
    rank: 195,
    title: 'I’m in the Mood for Love',
    year: 1935,
    music: ['Jimmy McHugh'],
    lyrics: ['Dorothy Fields'],
    origin: 'Paramount film Every Night at Eight (released August 1935); introduced by Frances Langford.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/iminthemoodforlove.htm',
    firstRecording: {
      performer: 'Leo Reisman and His Orchestra (Frank Luther, vocal)',
      recorded: '1935-06-15',
      certainty: 'earliest-known',
      note: 'The earliest dated recording in CJS, made before the film opened. Little Jack Little’s No. 1 hit followed on June 28, 1935, Frances Langford’s own record on July 31 and Louis Armstrong’s on October 3. No source names a first recording.',
    },
    facts: [
      'Every Night at Eight all but ended the McHugh–Fields partnership; Fields went on to work with Jerome Kern.',
      'Little Jack Little’s record went to No. 1, Louis Armstrong’s reached No. 3, and Frances Langford, who sang it in the film, managed only No. 15 even though it became her signature song.',
      'James Moody’s 1949 alto solo on it, recorded in Sweden, became so famous that Eddie Jefferson set it to words as “Moody’s Mood for Love”, a landmark of vocalese.',
      'Charlie Parker recorded it twice in 1950, once with a quartet and once with strings.',
    ],
    sources: [JSC('iminthemoodforlove'), cjs('i-m-in-the-mood-for-love'), wiki('I%27m_in_the_Mood_for_Love')],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 196. Poor Butterfly ─────────────────────────────
  {
    id: 'poor-butterfly',
    rank: 196,
    title: 'Poor Butterfly',
    year: 1916,
    music: ['Raymond Hubbell'],
    lyrics: ['John L. Golden'],
    origin: 'The Big Show, a revue at New York’s Hippodrome (opened August 1916); introduced by Haru Onuki, soon replaced by Sophie Bernard.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/poorbutterfly.htm',
    firstRecording: {
      performer: 'Victor Military Band (Edward T. King, conductor)',
      recorded: '1916-11-29',
      certainty: 'earliest-known',
      note: 'Victor 35605 (12-inch, matrix C-18763, recorded in Camden), a fox-trot medley that became the biggest hit of 1917. Wikipedia says Grace Kerns’s Columbia version was recorded in November 1916 without giving a day, so it may be as early; Edna Brown (Elsie Baker) followed on December 15, 1916.',
    },
    facts: [
      'The song is about the heroine of Puccini’s Madama Butterfly, and its verse briefly quotes a duet from the opera.',
      'Golden later recalled that he and Hubbell wrote it in the summer of 1916 in a cleaned-out elephant pen in the Hippodrome’s basement, the coolest place in the building.',
      'It sold more than two million copies of sheet music and charted for six artists in 1917.',
      'A 1954 Hilltoppers hit revived it, prompting new versions by Sarah Vaughan, Frank Sinatra and many jazz groups.',
      'Benny Goodman recorded it about a dozen times, first with his 1935 big band and then with his 1940 sextet featuring Charlie Christian.',
    ],
    sources: [
      JSC('poorbutterfly'),
      wiki('Poor_Butterfly'),
      { label: 'UCSB DAHR: Victor matrix C-18763 (Victor Military Band)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700003818' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 197. Since I Fell for You ─────────────────────────────
  {
    id: 'since-i-fell-for-you',
    rank: 197,
    title: 'Since I Fell for You',
    year: 1945,
    music: ['Buddy Johnson'],
    lyrics: ['Buddy Johnson'],
    origin: 'Blues ballad written by pianist-bandleader Woodrow “Buddy” Johnson and introduced by his band with his sister Ella Johnson singing.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/sinceifellforyou.htm',
    firstRecording: {
      performer: 'Buddy Johnson and His Orchestra (Ella Johnson, vocal)',
      recorded: '1945-11-07',
      certainty: 'documented',
      note: 'Decca matrix 73105, New York; issued on Decca 48016 around the turn of 1947. JazzStandards.com says Johnson was the first to record it; DAHR gives the session date.',
    },
    facts: [
      'Johnson’s jump-blues band was a fixture at Harlem’s Savoy Ballroom through the 1940s.',
      'Its first chart hit was by Annie Laurie with Paul Gayten’s trio in 1947; Lenny Welch’s 1963 version reached No. 4, and Charlie Rich had a country hit with it in 1976.',
      'Ira Gitler called it a model “blues ballad”, blending the warmth of the blues with the romance of a popular song.',
      'JazzStandards.com names Lee Morgan’s 1957–58 recording for Blue Note as the first by a jazz instrumentalist.',
    ],
    sources: [
      JSC('sinceifellforyou'),
      wiki('Since_I_Fell_for_You'),
      { label: 'UCSB DAHR: Decca matrix 73105 (Buddy Johnson)', url: 'https://adp.library.ucsb.edu/index.php/matrix/detail/2000301322/73105-Since_I_fell_for_you' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 198. Blue Lou ─────────────────────────────
  {
    id: 'blue-lou',
    rank: 198,
    title: 'Blue Lou',
    year: 1935,
    music: ['Edgar Sampson', 'Irving Mills'],
    lyrics: ['Edgar Sampson', 'Irving Mills'],
    origin: 'Swing instrumental by saxophonist-arranger Edgar Sampson, first recorded in 1933 and copyrighted in 1935 through Irving Mills’s publishing company.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/bluelou.htm',
    firstRecording: {
      performer: 'Benny Carter and His Orchestra',
      recorded: '1933-10-16',
      certainty: 'documented',
      note: 'Recorded two years before the 1935 copyright year that JazzStandards.com lists as the tune’s date. Columbia session, New York, with Teddy Wilson on piano and Sid Catlett on drums. Wikipedia names it the first recording and JazzStandards.com calls it the original. Chick Webb’s version, in Sampson’s own arrangement, followed on November 19, 1934 (DAHR).',
    },
    facts: [
      'Sampson’s 1934 output for Chick Webb included “Don’t Be That Way”, “Stompin’ at the Savoy”, “If Dreams Come True” and “Blue Lou”.',
      'Webb hired him partly because Ellington and Henderson, his earlier bosses, did most of their own arranging and left him little to write.',
      'Carter’s record is closer to a sweet dance-band treatment, while Sampson’s chart for Webb takes it faster and harder, driven by Webb’s drums.',
      'It is rarely sung; Ella Fitzgerald’s scatting version with Sy Oliver’s orchestra is the best-known vocal.',
      'The tune makes heavy use of the half-diminished chord, which some writers call the signature chord of bebop.',
    ],
    sources: [
      JSC('bluelou'),
      wiki('Blue_Lou'),
      { label: 'UCSB DAHR: Decca matrix 39142 (Chick Webb)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000287255' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 199. Rose Room ─────────────────────────────
  {
    id: 'rose-room',
    rank: 199,
    title: 'Rose Room',
    year: 1917,
    music: ['Art Hickman'],
    lyrics: ['Harry Williams'],
    origin: 'Instrumental introduced by Art Hickman’s orchestra in the Rose Room of San Francisco’s St. Francis Hotel; also published as “In Sunny Roseland”.',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/roseroom.htm',
    firstRecording: {
      performer: 'Joseph C. Smith’s Orchestra',
      recorded: '1918-06-03',
      certainty: 'documented',
      note: 'JazzStandards.com names Smith’s Victor recording of June 1918 as the first; DAHR dates matrix B-21882 to June 3, 1918, New York (Victor 18473). Hickman’s own best-seller was made for Columbia on September 19, 1919.',
    },
    facts: [
      'Columbia brought Hickman’s band, described as the first dance band known to use saxophones, to New York in 1919, and its “Rose Room” became a best-seller in 1920.',
      'The first vocal recording came only in 1928, by a band labelled the Garden Dancing Palace Orchestra and thought to be Jackie Souders’ Seattle group.',
      'The lyric, probably added by the publisher to sell sheet music, never mentions the title.',
      'Duke Ellington’s 1932 record, a showcase for Barney Bigard’s clarinet, brought it back, and Ellington later reused its chord changes for “In a Mellotone”.',
      'Charlie Christian won his job with Benny Goodman by playing it on the bandstand in 1939; the sextet’s recording of October 2, 1939, joined the National Recording Registry in 2024.',
    ],
    sources: [
      JSC('roseroom'),
      wiki('Rose_Room'),
      { label: 'UCSB DAHR: Victor matrix B-21882 (Joseph C. Smith)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/700007004' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },

  // ───────────────────────────── 200. Jitterbug Waltz ─────────────────────────────
  {
    id: 'jitterbug-waltz',
    rank: 200,
    title: 'Jitterbug Waltz',
    year: 1942,
    music: ['Fats Waller'],
    lyrics: [],
    origin: 'Instrumental jazz waltz written during Waller’s early-1942 engagement at Chicago’s Panther Room; lyrics were added later by Charles Grean and Maxine Manners, and by Richard Maltby Jr. for Ain’t Misbehavin’ (1978).',
    jazzStandardsUrl: 'https://www.jazzstandards.com/compositions-1/jitterbugwaltz.htm',
    firstRecording: {
      performer: 'Fats Waller and His Rhythm',
      recorded: '1942-03-16',
      certainty: 'documented',
      note: 'Victor matrix BS-073443, New York, issued on Bluebird B-11518 in April 1942, with Waller on Hammond organ. JazzStandards.com says Waller introduced it at this session and Wikipedia says it was first recorded by this group.',
    },
    facts: [
      'The melody grew out of piano exercises Waller’s son Maurice was practicing; Waller’s manager Ed Kirkeby came up with the title.',
      'Waller plays it on a Hammond organ, the instrument he loved since his days at Harlem’s Abyssinian Baptist Church.',
      'Jazz waltzes were rare before the 1950s, which made the piece a novelty; Maurice Waller even claimed it was the first jazz waltz.',
      'Dinah Washington sang it with a Grean–Manners lyric on her 1957 Fats Waller album, but it is nearly always played as an instrumental.',
    ],
    sources: [
      JSC('jitterbugwaltz'),
      wiki('Jitterbug_Waltz'),
      { label: 'UCSB DAHR: Victor matrix BS-073443 (Fats Waller)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200054732' },
    ],
    // TODO pending Spotify match
    recordings: [],
  },
];
